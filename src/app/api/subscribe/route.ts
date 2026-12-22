import { NextRequest, NextResponse } from 'next/server';
import { sendEmail } from '@/lib/ses';
import {
  subscribeWelcomeHtml,
  subscribeWelcomeText,
  subscribeNotificationHtml,
  subscribeNotificationText,
} from '@/lib/emails/subscribe-welcome';
import { query } from '@/lib/db';
import { pushToGhl } from '@/lib/ghl';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function getClientIp(req: NextRequest): string | null {
  const fwd = req.headers.get('x-forwarded-for');
  if (fwd) return fwd.split(',')[0].trim();
  return req.headers.get('x-real-ip');
}

// Last-resort name recovery: derive from the email local-part, but ONLY when
// it splits unambiguously into two alphabetic tokens (e.g. "carla.crowshaw",
// "kin_hung"). Deliberately conservative — a wrong name is worse than a blank
// one because it ends up in mail-merge greetings ("Hi Cocoa,").
const ROLE_LOCALS = new Set([
  'admin','info','support','hello','contact','sales','team','noreply','no-reply',
  'newsletter','enquiries','enquiry','office','help','billing','accounts','mail',
  'press','marketing','careers','jobs','hr','legal','privacy','webmaster','postmaster',
]);

function deriveNameFromEmail(email: string): { first: string | null; last: string | null } {
  const local = (email.split('@')[0] || '').toLowerCase();
  const base = local.replace(/\d+$/, '');
  if (!base || ROLE_LOCALS.has(base)) return { first: null, last: null };
  if (/^\d/.test(local)) return { first: null, last: null };          // e.g. 091uj@
  const parts = base.split(/[._-]+/).filter(Boolean);
  if (parts.length !== 2) return { first: null, last: null };
  const [a, b] = parts;
  if (!/^[a-z]+$/.test(a) || !/^[a-z]+$/.test(b)) return { first: null, last: null };
  if (a.length < 2 || b.length < 2) return { first: null, last: null };
  const tc = (s: string) =>
    s.length === 2 ? s.toUpperCase() : s.charAt(0).toUpperCase() + s.slice(1);
  return { first: tc(a), last: tc(b) };
}

function splitName(raw: string | undefined): { first: string | null; last: string | null } {
  if (!raw) return { first: null, last: null };
  const trimmed = raw.trim();
  if (!trimmed) return { first: null, last: null };
  const parts = trimmed.split(/\s+/);
  return {
    first: parts[0] || null,
    last: parts.length > 1 ? parts.slice(1).join(' ') : null,
  };
}

export async function POST(req: NextRequest) {
  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ success: false, error: 'Invalid request.' }, { status: 400 });
  }

  const { email, name, first_name, last_name, _hp } = (body ?? {}) as Record<string, string>;

  // Honeypot — bots fill this, humans don't
  if (_hp) {
    return NextResponse.json({ success: true }); // silently accept
  }

  if (!email || !EMAIL_RE.test(email)) {
    return NextResponse.json({ success: false, error: 'A valid email is required.' }, { status: 422 });
  }

  const cleanEmail = email.toLowerCase().trim();
  const ip = getClientIp(req);

  // Resolve name: explicit first/last wins; else split a single name field
  let firstName: string | null = first_name?.trim() || null;
  let lastName: string | null = last_name?.trim() || null;
  if (!firstName && !lastName && name) {
    const split = splitName(name);
    firstName = split.first;
    lastName = split.last;
  }
  if (!firstName && !lastName) {
    const derived = deriveNameFromEmail(cleanEmail);
    firstName = derived.first;
    lastName = derived.last;
  }

  // Persist to RDS — non-blocking on failure so welcome email still ships
  try {
    await query(
      // `contacts` was renamed from `newsletter_subscribers` on 2026-08-19 — it is
      // now the default Meterbolic contact record, not just a mailing list.
      `INSERT INTO contacts
         (email, first_name, last_name, ip_address, source, subscription_date, sources_seen)
       VALUES ($1, $2, $3, $4, 'newsletter', now(), 'meterbolic.com')
       ON CONFLICT (email) DO UPDATE SET
         first_name = COALESCE(NULLIF(EXCLUDED.first_name, ''), contacts.first_name),
         last_name = COALESCE(NULLIF(EXCLUDED.last_name, ''), contacts.last_name),
         ip_address = COALESCE(EXCLUDED.ip_address, contacts.ip_address),
         source = COALESCE(contacts.source, EXCLUDED.source),
         subscription_date = COALESCE(contacts.subscription_date, EXCLUDED.subscription_date),
         sources_seen = CASE
           WHEN contacts.sources_seen IS NULL OR contacts.sources_seen = ''
             THEN EXCLUDED.sources_seen
           WHEN position(EXCLUDED.sources_seen in contacts.sources_seen) > 0
             THEN contacts.sources_seen
           ELSE contacts.sources_seen || '|' || EXCLUDED.sources_seen
         END`,
      [cleanEmail, firstName, lastName, ip],
    );
  } catch (err) {
    console.error('[subscribe] DB insert failed:', err);
  }

  // Push to GoHighLevel — GHL is the newsletter tool, so a contact that never
  // arrives is a subscriber who never receives anything.
  //
  // Deliberately AWAITED. This was fire-and-forget until Aug 2026, when the
  // private-integration token was revoked and every push began returning 401.
  // Nothing surfaced that: the route still returned {success:true}, SES still
  // sent the welcome email, and the failure was only noticed a week and 12
  // subscribers later. Awaiting is what makes the failure reportable.
  //
  // It must never break the signup, though -- the Postgres insert above is the
  // source of truth, and any contact can be replayed from it by diffing
  // against the GHL location. So this swallows its own errors.
  try {
    const ghl = await pushToGhl(cleanEmail, { firstName, lastName, source: 'meterbolic.com newsletter' });
    if (!ghl.ok) {
      console.error('[subscribe] GHL push failed:', ghl.status, ghl.error);
      // An alert, not just a log line. A log nobody reads is what silence
      // looked like last time.
      void sendEmail({
        to: 'operations@meterbolic.com',
        subject: `[ALERT] GHL newsletter sync failed (${ghl.status ?? 'no status'})`,
        html:
          `<p>Subscriber <strong>${cleanEmail}</strong> was saved to Postgres but did NOT reach GoHighLevel.</p>` +
          `<p>Status: ${ghl.status ?? 'n/a'}<br/>Error: ${ghl.error ?? 'n/a'}</p>` +
          `<p>A 401 means the private-integration token has been revoked. No data is lost — ` +
          `contacts are recoverable by diffing the Postgres <code>contacts</code> table against the GHL location.</p>`,
        text:
          `Subscriber ${cleanEmail} was saved to Postgres but did NOT reach GoHighLevel.\n` +
          `Status: ${ghl.status ?? 'n/a'}\nError: ${ghl.error ?? 'n/a'}`,
      }).catch((e) => console.error('[subscribe] GHL alert email failed:', e));
    }
  } catch (err) {
    console.error('[subscribe] GHL push threw:', err);
  }

  // Subscriber-facing welcome email with the eBook link + credentials
  await sendEmail({
    to: cleanEmail,
    subject: "You're in — your free extract of The Thin Guide to Fat",
    html: subscribeWelcomeHtml({ email: cleanEmail, firstName }),
    text: subscribeWelcomeText({ email: cleanEmail, firstName }),
  });

  // Internal notification — fire & forget so a slow SES call doesn't
  // block the user response or break the form.
  sendEmail({
    to: 'info@meterbolic.com',
    subject: `New signup: ${cleanEmail}`,
    html: subscribeNotificationHtml({
      email: cleanEmail,
      firstName,
      lastName,
      ip,
      source: 'newsletter',
    }),
    text: subscribeNotificationText({
      email: cleanEmail,
      firstName,
      lastName,
      ip,
      source: 'newsletter',
    }),
  }).catch((err) => console.error('[subscribe] internal notification failed:', err));

  // Forward to waitlist webhook if configured
  const webhookUrl = process.env.WAITLIST_WEBHOOK_URL;
  if (webhookUrl) {
    fetch(webhookUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        email: cleanEmail,
        first_name: firstName,
        last_name: lastName,
        ip,
        source: 'newsletter',
        joinedAt: new Date().toISOString(),
      }),
      signal: AbortSignal.timeout(8_000),
    }).catch((err) => console.error('[subscribe] webhook error:', err));
  }

  console.log('[subscribe] New subscriber:', cleanEmail, firstName ? `(${firstName})` : '');
  return NextResponse.json({ success: true });
}
