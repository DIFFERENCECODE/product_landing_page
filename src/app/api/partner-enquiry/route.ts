// Business enquiry form → the partnerships inbox. Lead data only: the
// form tells people not to send patient data, and nothing here is stored
// in the patient/contact database.
import { NextRequest, NextResponse } from 'next/server';
import { sendEmail } from '@/lib/ses';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

const TO = process.env.PARTNER_ENQUIRY_TO || 'partner@meterbolic.com';
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const INTERESTS: Record<string, string> = {
  development: 'Custom development',
  automation: 'Clinical automation',
  cgm: 'White label: CGM',
  clm: 'White label: CLM',
  'metabolic-platform': 'White label: metabolic platform',
  'white-label': 'White label (general)',
  enterprise: 'Enterprise',
  partnership: 'Partnership',
  research: 'Research',
  other: 'Other',
};

// Small in-memory limiter: 5 enquiries per IP per 10 minutes.
const hits = new Map<string, number[]>();
function limited(ip: string): boolean {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < 600_000);
  recent.push(now);
  hits.set(ip, recent);
  return recent.length > 5;
}

const esc = (s: string) => s.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]!);
const clean = (v: unknown, max: number) => (typeof v === 'string' ? v.trim().slice(0, max) : '');

export async function POST(req: NextRequest) {
  let body: Record<string, unknown>;
  try {
    body = (await req.json()) as Record<string, unknown>;
  } catch {
    return NextResponse.json({ success: false, error: 'Invalid request.' }, { status: 400 });
  }
  if (body?._hp) return NextResponse.json({ success: true }); // honeypot

  const name = clean(body.name, 120);
  const email = clean(body.email, 200).toLowerCase();
  const organisation = clean(body.organisation, 160);
  const interest = clean(body.interest, 40);
  const role = clean(body.role, 120);
  const country = clean(body.country, 80);
  const website = clean(body.website, 200);
  const timeline = clean(body.timeline, 80);
  const summary = clean(body.summary, 3000);

  const errors: Record<string, string> = {};
  if (!name) errors.name = 'Please enter your name.';
  if (!EMAIL_RE.test(email)) errors.email = 'Please enter a valid work email.';
  if (!organisation) errors.organisation = 'Please enter your organisation.';
  if (!INTERESTS[interest]) errors.interest = 'Please choose what you are interested in.';
  if (Object.keys(errors).length) {
    return NextResponse.json({ success: false, error: 'Please check the highlighted fields.', errors }, { status: 422 });
  }

  const ip = req.headers.get('x-forwarded-for')?.split(',')[0].trim() || req.headers.get('x-real-ip') || 'unknown';
  if (limited(ip)) {
    return NextResponse.json({ success: false, error: 'Too many enquiries from this connection. Please email us instead.' }, { status: 429 });
  }

  const rows: [string, string][] = [
    ['Interest', INTERESTS[interest]],
    ['Name', name],
    ['Work email', email],
    ['Organisation', organisation],
    ['Role', role],
    ['Country / region', country],
    ['Website', website],
    ['Timeline', timeline],
    ['Project summary', summary],
  ];
  const filled = rows.filter(([, v]) => v);
  const html = `<h2>Business enquiry from meterbolic.com</h2><table cellpadding="6" style="border-collapse:collapse">${filled
    .map(([k, v]) => `<tr><td style="vertical-align:top;font-weight:600">${esc(k)}</td><td style="white-space:pre-wrap">${esc(v)}</td></tr>`)
    .join('')}</table>`;
  const text = filled.map(([k, v]) => `${k}: ${v}`).join('\n');

  const ok = await sendEmail({ to: TO, subject: `Enquiry: ${INTERESTS[interest]} — ${organisation}`, html, text });
  if (!ok) {
    return NextResponse.json(
      { success: false, error: 'We could not send your enquiry. Please email partner@meterbolic.com.' },
      { status: 502 },
    );
  }
  return NextResponse.json({ success: true });
}
