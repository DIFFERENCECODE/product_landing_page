// ═══════════════════════════════════════════════════════════════
//  /api/webhooks/stripe/route.ts  — NEW (not copied from old repo)
//  ─────────────────────────────────────────────────────────────
//  Handles Stripe webhook events.
//
//  Currently handles:
//    - checkout.session.completed
//        → auto-enrolls customer email in waitlist
//
//  Resilience:
//    - Waitlist failure does NOT cause the webhook to fail.
//      Stripe will not retry for a transient waitlist issue.
//    - Waitlist enrolment here backs up the success-page enrolment,
//      ensuring it runs even if the customer never returns.
//
//  Setup:
//    1. Dashboard: Stripe > Developers > Webhooks > Add endpoint
//       URL: https://yourdomain.com/api/webhooks/stripe
//       Events: checkout.session.completed
//    2. Copy the signing secret → STRIPE_WEBHOOK_SECRET in .env.local
//    3. Local dev: stripe listen --forward-to localhost:3000/api/webhooks/stripe
// ═══════════════════════════════════════════════════════════════

import { NextRequest, NextResponse } from "next/server";
import { getStripe } from "@/lib/stripe";
import { sendEmail } from "@/lib/ses";
import { purchaseConfirmationHtml, purchaseConfirmationText } from "@/lib/emails/purchase-confirmation";
import type Stripe from "stripe";
import { sendTelegram, formatOrder, esc } from "@/lib/telegram";
import { grantPro, applyGrant, KIT_PRO_MONTHS } from "@/lib/proGrants";

// Required on Vercel: lets us read the raw body for signature verification
export const runtime = "nodejs";

export async function POST(req: NextRequest) {
  const sig = req.headers.get("stripe-signature");
  const webhookSecret = process.env.STRIPE_WEBHOOK_SECRET;

  if (!sig) {
    return NextResponse.json(
      { error: "Missing stripe-signature header." },
      { status: 400 }
    );
  }

  if (!webhookSecret) {
    console.error("[stripe-webhook] STRIPE_WEBHOOK_SECRET is not set.");
    return NextResponse.json(
      { error: "Webhook secret not configured." },
      { status: 500 }
    );
  }

  // Read raw body as buffer for signature verification
  const rawBody = await req.arrayBuffer();
  const bodyBuffer = Buffer.from(rawBody);

  let event: Stripe.Event;

  try {
    const stripe = getStripe();
    event = stripe.webhooks.constructEvent(bodyBuffer, sig, webhookSecret);
  } catch (err) {
    const message = err instanceof Error ? err.message : "Invalid signature.";
    console.error("[stripe-webhook] Signature verification failed:", message);
    // A failure here is indistinguishable from a random internet scanner —
    // except that if STRIPE_WEBHOOK_SECRET is wrong, EVERY real order lands
    // here instead: the customer is charged, and we send no alert, no
    // confirmation email and no Meo Pro grant, with nothing to notice.
    // Shout about it, throttled so a scanner cannot flood the channel.
    alertSignatureFailure(message);
    return NextResponse.json({ error: message }, { status: 400 });
  }

  // ── Route events ─────────────────────────────────────────────

  switch (event.type) {
    case "checkout.session.completed": {
      const session = event.data.object as Stripe.Checkout.Session;
      await handleCheckoutComplete(session);
      break;
    }

    default:
      // Ignore unhandled event types — return 200 to acknowledge receipt
      break;
  }

  return NextResponse.json({ received: true });
}


// Signature failures are alerted at most once every 15 minutes. A genuine
// misconfiguration keeps firing, so one alert per quarter-hour is plenty to
// notice, while a port scanner cannot turn the channel into noise.
let lastSigAlert = 0;
function alertSignatureFailure(message: string) {
  const now = Date.now();
  if (now - lastSigAlert < 15 * 60_000) return;
  lastSigAlert = now;
  void sendTelegram(
    "\u26a0\ufe0f <b>Stripe webhook signature REJECTED</b>\n\n" +
      "If this fires around the time of a real order, that order was charged but " +
      "produced no alert, no confirmation email and no Meo Pro grant.\n\n" +
      "Check STRIPE_WEBHOOK_SECRET matches the meterbolic.com endpoint.\n\n" +
      `<code>${esc(message.slice(0, 300))}</code>`
  );
}

// ── Event handlers ────────────────────────────────────────────

async function handleCheckoutComplete(session: Stripe.Checkout.Session) {
  const email = session.customer_details?.email;
  const name = session.customer_details?.name;

  console.log(
    `[stripe-webhook] checkout.session.completed — id=${session.id} email=${email ?? "unknown"}`
  );

  // Telegram order alert, sent before the email guard below so an order that
  // captured no email still reaches us — that is exactly the case worth
  // hearing about quickly. Fire & forget: a Telegram failure must never fail
  // the webhook, or Stripe retries it and the customer is emailed twice.
  void (async () => {
    // Line items are not on the webhook payload, so fetch them: whoever packs
    // the box needs to know what is in it, including any add-ons.
    let items: string[] = [];
    let shipping = null as null | Record<string, string | null>;
    try {
      const stripe = getStripe();
      const li = await stripe.checkout.sessions.listLineItems(session.id, { limit: 20 });
      items = li.data.map((l) => `${l.quantity ?? 1} × ${l.description ?? "item"}`);
      const full = await stripe.checkout.sessions.retrieve(session.id);
      const sd = full.collected_information?.shipping_details;
      if (sd) {
        shipping = {
          name: sd.name ?? null,
          line1: sd.address?.line1 ?? null,
          line2: sd.address?.line2 ?? null,
          city: sd.address?.city ?? null,
          state: sd.address?.state ?? null,
          postalCode: sd.address?.postal_code ?? null,
          country: sd.address?.country ?? null,
        };
      }
    } catch (err) {
      // Still send the alert — a missing item list is far better than silence.
      console.error("[stripe-webhook] Could not enrich order for Telegram:", err);
    }
    await sendTelegram(
      formatOrder({
        amountTotal: session.amount_total ?? null,
        currency: session.currency ?? null,
        email: email ?? null,
        name: name ?? null,
        sessionId: session.id,
        items,
        phone: session.customer_details?.phone ?? null,
        shipping,
      })
    );
  })();

  if (!email) {
    console.warn(
      "[stripe-webhook] No customer email in session, skipping waitlist enrolment."
    );
    return;
  }

  // Purchase confirmation email — fire & forget.
  sendEmail({
    to: email,
    subject: "Your Meo Starter System is confirmed",
    html: purchaseConfirmationHtml({ name: name ?? "", email, orderId: session.id }),
    text: purchaseConfirmationText({ name: name ?? "", email, orderId: session.id }),
  }).catch((err) => {
    console.error("[stripe-webhook] Purchase confirmation email failed:", err);
  });

  // Six months of Meo Pro, included with the kit.
  //
  // Recorded against the EMAIL, not a user — buyers rarely have an account
  // yet. We try to apply it immediately in case they do; if not, the row
  // stays pending and the sweep picks it up once they sign up, so a buyer
  // who registers weeks later still gets the full remaining term.
  //
  // Fire & forget: Stripe must not retry a paid order because Cognito
  // was briefly unavailable.
  void (async () => {
    try {
      const grant = await grantPro({
        email,
        months: KIT_PRO_MONTHS,
        source: "kit_purchase",
        reference: session.id,
      });
      const applied = await applyGrant(grant);
      console.log(
        `[stripe-webhook] Meo Pro granted to ${email} until ${grant.expires_at.toISOString()} ` +
          `(${applied ? "applied now" : "pending — no account yet"})`
      );
    } catch (err) {
      console.error("[stripe-webhook] Meo Pro grant failed:", err);
    }
  })();

  // Enrol in waitlist — fire & forget. Failure is logged but does not
  // surface to Stripe (which would cause a retry and potential duplicate).
  enrollInWaitlist(email, name ?? undefined).catch((err) => {
    console.error("[stripe-webhook] Waitlist enrolment failed:", err);
  });
}

async function enrollInWaitlist(email: string, _name?: string): Promise<void> {
  // Build the internal waitlist URL.  On Vercel the NEXT_PUBLIC_BASE_URL env
  // var is present at runtime; in the webhook handler we're server-side so
  // using absolute URL is required.
  const baseUrl =
    process.env.NEXT_PUBLIC_BASE_URL ?? "http://localhost:3000";

  const res = await fetch(`${baseUrl}/api/waitlist`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      email,
      source: "stripe-webhook",
    }),
  });

  if (!res.ok) {
    const text = await res.text().catch(() => "");
    throw new Error(`Waitlist API returned ${res.status}: ${text}`);
  }
}
