// ─────────────────────────────────────────────────────────────────────
// Telegram notifications.
//
// Used for order alerts from the Stripe webhook. Every call is
// fire-and-forget and swallows its own errors: a Telegram outage must
// never fail a webhook, because Stripe would retry it and the customer
// could be emailed or enrolled twice.
//
// Credentials come from env (TELEGRAM_BOT_TOKEN / TELEGRAM_CHAT_ID).
// With either missing this is a no-op, so a misconfigured environment
// degrades quietly instead of throwing inside a payment handler.
// ─────────────────────────────────────────────────────────────────────

const API = "https://api.telegram.org";

export async function sendTelegram(text: string): Promise<void> {
  const token = process.env.TELEGRAM_BOT_TOKEN;
  // Comma-separated, so a private chat and a team group can both receive the
  // same alert without a second code path. Each is delivered independently —
  // one bad chat id must not silence the others.
  const chatIds = (process.env.TELEGRAM_CHAT_ID || "")
    .split(",")
    .map((c) => c.trim())
    .filter(Boolean);
  if (!token || chatIds.length === 0) return;

  await Promise.all(
    chatIds.map(async (chatId) => {
      try {
        const res = await fetch(`${API}/bot${token}/sendMessage`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            chat_id: chatId,
            parse_mode: "HTML",
            disable_web_page_preview: true,
            text,
          }),
          signal: AbortSignal.timeout(8_000),
        });
        if (!res.ok) {
          console.error(`[telegram] sendMessage to ${chatId} failed:`, res.status, (await res.text()).slice(0, 200));
        }
      } catch (err) {
        console.error(`[telegram] sendMessage to ${chatId} threw:`, err);
      }
    })
  );
}

/** Escape the three characters Telegram's HTML parse mode treats as markup. */
export function esc(s: string): string {
  return s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

export function formatOrder(o: {
  amountTotal: number | null;
  currency: string | null;
  email: string | null;
  name: string | null;
  sessionId: string;
  items?: string[];
  phone?: string | null;
  shipping?: {
    name?: string | null;
    line1?: string | null;
    line2?: string | null;
    city?: string | null;
    state?: string | null;
    postalCode?: string | null;
    country?: string | null;
  } | null;
}): string {
  const amount =
    typeof o.amountTotal === "number"
      ? new Intl.NumberFormat("en-GB", {
          style: "currency",
          currency: (o.currency || "gbp").toUpperCase(),
        }).format(o.amountTotal / 100)
      : "unknown amount";

  const lines = [`🟢 <b>New order — ${esc(amount)}</b>`, ""];

  if (o.items?.length) {
    lines.push("<b>Ship:</b>");
    for (const i of o.items) lines.push(`• ${esc(i)}`);
    lines.push("");
  }

  // Address block written so the whole message can be forwarded straight to
  // whoever packs the box — no copying between fields, no going back to Stripe.
  const sh = o.shipping;
  const addr = [
    sh?.name || o.name,
    sh?.line1,
    sh?.line2,
    [sh?.city, sh?.postalCode].filter(Boolean).join(" "),
    sh?.state,
    sh?.country,
  ].filter(Boolean) as string[];

  if (addr.length) {
    lines.push("<b>Deliver to:</b>");
    lines.push(`<code>${esc(addr.join("\n"))}</code>`);
  } else {
    // Loud, because a paid order we cannot ship needs chasing today.
    lines.push("⚠️ <b>No shipping address captured — check Stripe.</b>");
  }

  lines.push("");
  lines.push(`<b>Contact:</b> ${esc(o.email || "—")}${o.phone ? ` · ${esc(o.phone)}` : ""}`);
  lines.push("");
  lines.push(`<code>${esc(o.sessionId)}</code>`);
  return lines.join("\n");
}
