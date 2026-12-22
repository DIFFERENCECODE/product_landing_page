// ─────────────────────────────────────────────────────────────────────
// Meo Pro grants.
//
// When someone buys the kit they get Meo Pro free for six months. The
// awkward part is that they almost never have an account at the moment
// of purchase — they buy first and sign up later, sometimes days later.
// So a grant cannot be written straight onto a user; there is no user.
//
// Hence two stages:
//
//   1. GRANT  — `meo_pro_grants` row, keyed by EMAIL. Written by the
//               Stripe webhook. This is the source of truth and it
//               survives regardless of whether an account exists.
//   2. APPLY  — the grant is pushed onto the Cognito user as
//               `custom:user_tier = paid`, which is what the apps
//               actually read. Retried until a matching user appears,
//               so signing up later still works.
//
// Expiry is handled by the same sweep: once a grant lapses the user is
// put back to `free`, but ONLY if we were the ones who promoted them
// (`custom:tier_upgraded_by` starts with `auto:`). We must never
// downgrade someone an admin upgraded by hand or who pays separately.
// ─────────────────────────────────────────────────────────────────────

import {
  CognitoIdentityProviderClient,
  ListUsersCommand,
  AdminUpdateUserAttributesCommand,
} from "@aws-sdk/client-cognito-identity-provider";
import { query } from "@/lib/db";

/** Months of Meo Pro included with a kit purchase. */
export const KIT_PRO_MONTHS = 6;

/** Marks a tier change as ours, so the expiry sweep knows what it may revoke. */
const AUTO_MARKER = "auto:kit_purchase";

let _cognito: CognitoIdentityProviderClient | null = null;
function cognito(): CognitoIdentityProviderClient {
  if (_cognito) return _cognito;
  const region = process.env.COGNITO_REGION || process.env.AWS_REGION;
  if (!region) throw new Error("COGNITO_REGION is not set");
  _cognito = new CognitoIdentityProviderClient({ region });
  return _cognito;
}

function poolId(): string {
  const id = process.env.COGNITO_USER_POOL_ID;
  if (!id) throw new Error("COGNITO_USER_POOL_ID is not set");
  return id;
}

export interface Grant {
  id: number;
  email: string;
  source: string;
  reference: string | null;
  granted_at: Date;
  expires_at: Date;
  applied_at: Date | null;
  cognito_username: string | null;
}

/**
 * Record (or extend) a Pro grant for an email address.
 *
 * Idempotent on purpose: Stripe retries webhooks, and a retry must not
 * hand out a second six months. The partial unique index means a repeat
 * lands on the same row; we extend only if the new expiry is later, so
 * a retry of the SAME purchase is a no-op while a genuine second
 * purchase does add time.
 */
export async function grantPro(opts: {
  email: string;
  months?: number;
  source?: string;
  reference?: string | null;
}): Promise<Grant> {
  const email = opts.email.trim().toLowerCase();
  const months = opts.months ?? KIT_PRO_MONTHS;
  const source = opts.source ?? "kit_purchase";

  const res = await query<Grant>(
    `insert into meo_pro_grants (email, source, reference, expires_at)
     values ($1, $2, $3, now() + ($4 || ' months')::interval)
     on conflict (lower(email), source) where revoked_at is null
     do update set
       expires_at = greatest(meo_pro_grants.expires_at, excluded.expires_at),
       reference  = coalesce(excluded.reference, meo_pro_grants.reference)
     returning *`,
    [email, source, opts.reference ?? null, String(months)],
  );
  return res.rows[0];
}

/** Look up the live grant for an email, if any. */
export async function activeGrant(email: string): Promise<Grant | null> {
  const res = await query<Grant>(
    `select * from meo_pro_grants
      where lower(email) = lower($1)
        and revoked_at is null
        and expires_at > now()
      order by expires_at desc
      limit 1`,
    [email.trim()],
  );
  return res.rows[0] ?? null;
}

/** Find a Cognito user by email. Returns the username, or null if not signed up yet. */
async function findCognitoUser(email: string): Promise<string | null> {
  const out = await cognito().send(
    new ListUsersCommand({
      UserPoolId: poolId(),
      // Cognito's filter syntax: quoted value, `=` is exact-match.
      Filter: `email = "${email.replace(/"/g, '')}"`,
      Limit: 1,
    }),
  );
  return out.Users?.[0]?.Username ?? null;
}

async function setTier(username: string, tier: "paid" | "free"): Promise<void> {
  await cognito().send(
    new AdminUpdateUserAttributesCommand({
      UserPoolId: poolId(),
      Username: username,
      UserAttributes: [
        { Name: "custom:user_tier", Value: tier },
        { Name: "custom:tier_upgraded_at", Value: new Date().toISOString() },
        { Name: "custom:tier_upgraded_by", Value: AUTO_MARKER },
      ],
    }),
  );
}

/** Read the attributes the sweep needs to decide whether it may downgrade. */
async function readTier(email: string): Promise<{ username: string; tier: string; by: string } | null> {
  const out = await cognito().send(
    new ListUsersCommand({
      UserPoolId: poolId(),
      Filter: `email = "${email.replace(/"/g, '')}"`,
      Limit: 1,
    }),
  );
  const u = out.Users?.[0];
  if (!u?.Username) return null;
  const attr = (n: string) => u.Attributes?.find((a) => a.Name === n)?.Value ?? "";
  return { username: u.Username, tier: attr("custom:user_tier"), by: attr("custom:tier_upgraded_by") };
}

/**
 * Try to push one grant onto its Cognito user.
 * Returns true when applied, false when there is still no such user
 * (the normal case right after purchase — we simply try again later).
 */
export async function applyGrant(grant: Grant): Promise<boolean> {
  try {
    const username = await findCognitoUser(grant.email);
    if (!username) {
      await query(
        `update meo_pro_grants
            set attempts = attempts + 1,
                last_attempt_at = now(),
                last_error = 'no cognito user yet'
          where id = $1`,
        [grant.id],
      );
      return false;
    }
    await setTier(username, "paid");
    await query(
      `update meo_pro_grants
          set applied_at = now(),
              cognito_username = $2,
              last_error = null,
              last_attempt_at = now(),
              attempts = attempts + 1
        where id = $1`,
      [grant.id, username],
    );
    console.log(`[pro-grants] applied Pro to ${grant.email} (until ${grant.expires_at.toISOString()})`);
    return true;
  } catch (err) {
    const msg = err instanceof Error ? err.message : String(err);
    await query(
      `update meo_pro_grants
          set attempts = attempts + 1, last_attempt_at = now(), last_error = $2
        where id = $1`,
      [grant.id, msg.slice(0, 500)],
    );
    console.error(`[pro-grants] apply failed for ${grant.email}:`, msg);
    return false;
  }
}

/**
 * Sweep: apply everything outstanding, then expire what has lapsed.
 * Safe to run repeatedly — this is what makes "sign up later and still
 * get Pro" work without any change in the app or mobile codebases.
 */
export async function sweepGrants(): Promise<{ applied: number; pending: number; expired: number }> {
  let applied = 0;
  let pending = 0;
  let expired = 0;

  // 1. Live grants not yet on a Cognito user.
  const todo = await query<Grant>(
    `select * from meo_pro_grants
      where revoked_at is null
        and applied_at is null
        and expires_at > now()
      order by granted_at
      limit 200`,
  );
  for (const g of todo.rows) {
    if (await applyGrant(g)) applied++;
    else pending++;
  }

  // 2. Grants that have run out — put the user back to free, but only if
  //    the promotion was ours to undo.
  const lapsed = await query<Grant>(
    `select * from meo_pro_grants
      where revoked_at is null
        and applied_at is not null
        and expires_at <= now()
      limit 200`,
  );
  for (const g of lapsed.rows) {
    try {
      const cur = await readTier(g.email);
      if (cur && cur.tier === "paid" && cur.by.startsWith("auto:")) {
        await setTier(cur.username, "free");
        console.log(`[pro-grants] expired Pro for ${g.email}`);
      } else if (cur) {
        console.log(`[pro-grants] leaving ${g.email} alone — tier set by ${cur.by || "unknown"}`);
      }
      await query(`update meo_pro_grants set revoked_at = now() where id = $1`, [g.id]);
      expired++;
    } catch (err) {
      console.error(`[pro-grants] expiry failed for ${g.email}:`, err);
    }
  }

  return { applied, pending, expired };
}
