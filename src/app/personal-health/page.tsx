// ─────────────────────────────────────────────────────────────────────
// /personal-health — the consumer (Meo) landing page. This was the site
// homepage until the Dec 2026 repositioning; / is now the parent-brand page.
//
// Layout in order:
//   • Skip-to-content link (a11y, hidden until focused)
//   • Hero — full-bleed liquid-metal video, headline, CTAs, four
//     regulatory trust chips, Eos / Dr Arup Sen credibility line.
//   • Why — three sourced stats with [1][2][3] markers.
//   • The Loop — Test / Interpret / Track three-step pattern.
//   • BAS + Six markers — score and the markers it derives from,
//     in a single merged section.
//   • Meo AI conversation mock — chat-style card showing plain-English
//     interpretation of a real lipid panel reading.
//   • What ships in the box — product imagery for the lipid meter
//     and the Thin Book of Fat ebook.
//   • Tiers — Lite / Starter / Coached. Lite and Starter are card
//     sales; Coached is the Eos entry coaching programme and is sold by
//     enquiry. Every Coached figure comes from lib/programmes.ts.
//   • MeO Care — B2B partnership block for clinics & practitioners.
//   • Anonymised data callout — beta participant data; not a clinical
//     claim.
//   • FAQ — three questions.
//   • Closing CTA — single primary action with risk-reversal microcopy.
//   • Sources — linked to BHF + PubMed.
//   • Sticky mobile CTA — persistent buy-path on mobile scroll.
// ─────────────────────────────────────────────────────────────────────
import type { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import {
  ArrowRight,
  Activity,
  Brain,
  BarChart2,
  Shield,
  Clock,
  Lock,
  Check,
  Quote,
  RefreshCw,
  Stethoscope,
  Users,
  ClipboardList,
  Mail,
  Briefcase,
  CalendarClock,
} from 'lucide-react';
import { C, FONT_SERIF } from '@/lib/design-tokens';
import { Navbar, Footer } from '@/components/MarketingLandingPage';
import { NewsletterSection } from '@/components/NewsletterForm';
import { KraftCurve } from '@/components/Visuals';
import { MeoEnterpriseBonus } from '@/components/MeoEnterpriseBonus';
import { AFFILIATES } from '@/lib/affiliates';
import {
  KRAFT_AVAILABILITY_NOTE,
  KRAFT_TEST,
  KRAFT_TEST_COACHED,
  KRAFT_TEST_MAILTO,
} from '@/lib/kitProducts';
import { SHOP_URL, MEO_APP_URL, PORTAL_URL, APP_STORE_URL, PLAY_STORE_URL } from '@/lib/siteLinks';
import { JsonLd } from '@/components/JsonLd';
import { faqLd } from '@/lib/seo';

// The launch partner quoted in the MeO Care block. Read from the
// affiliate registry — the name, quote and credential are defined once,
// so this page cannot drift from /a/Eos or /checkout.
const LAUNCH_PARTNER = AFFILIATES.Eos.practitioner;

const PAGE_TITLE = 'Meo by Meterbolic: at-home metabolic testing, read by AI';
const PAGE_DESCRIPTION =
  'At-home metabolic testing: insulin response, glucose, lipids and body composition, read by Meo AI in plain English, with a Biological Age Score that tracks the trend.';

export const metadata: Metadata = {
  title: { absolute: PAGE_TITLE },
  description: PAGE_DESCRIPTION,
  alternates: { canonical: '/personal-health' },
  openGraph: { type: 'website', url: '/personal-health', siteName: 'Meterbolic', locale: 'en_GB', title: PAGE_TITLE, description: PAGE_DESCRIPTION },
  twitter: { card: 'summary_large_image', title: PAGE_TITLE, description: PAGE_DESCRIPTION },
};

const TRUST_CHIPS = [
  { icon: Shield, label: 'UK & EU IVDR registered' },
  { icon: Check, label: '30-day money-back' },
  { icon: Clock, label: 'Ships in 72 hours' },
  { icon: Briefcase, label: 'Trusted by the underwriting industry' },
];

type Stat = { readonly value: string; readonly label: string; readonly sourceLabel?: string; readonly href?: string };
const STATS: readonly Stat[] = [
  {
    value: '1 in 3',
    label: 'UK adults with raised cholesterol',
    sourceLabel: 'BHF UK Factsheet, 2023',
    href: 'https://www.bhf.org.uk/what-we-do/our-research/heart-statistics',
  },
  {
    value: '88%',
    label: 'are metabolically unhealthy without knowing',
    sourceLabel: 'Araújo, Cai & Stevens, 2019',
    href: 'https://pubmed.ncbi.nlm.nih.gov/30484738/',
  },
  {
    value: '364',
    label: 'days of metabolic drift between annual blood draws',
  },
];

const LOOP = [
  {
    icon: Activity,
    title: 'Test',
    body:
      'Test at home with the tool that fits the question: the KRAFT Test for your insulin response, a continuous sensor for glucose, a finger-prick meter for lipids and ketones, a tape and a scale for waist and weight.',
  },
  {
    icon: Brain,
    title: 'Interpret',
    body:
      'Meo AI translates each reading into plain English against your own baseline — no population averages, no clinical jargon.',
  },
  {
    icon: BarChart2,
    title: 'Track',
    body:
      'A Biological Age Score updates with every reading. The trend is visible early, not after a diagnosis.',
  },
];

const MARKERS = [
  { abbr: 'Insulin', label: 'The KRAFT curve — how hard your insulin is working' },
  { abbr: 'Glucose', label: 'Finger-prick or continuous sensor readings' },
  { abbr: 'Lipids', label: 'Total, HDL and LDL cholesterol, and Triglycerides' },
  { abbr: 'TG:HDL', label: 'Insulin-resistance marker from the lipid panel' },
  { abbr: 'Body', label: 'Waist, weight and a visceral fat estimate' },
  { abbr: 'BAS', label: 'Biological Age Score — composite metric' },
];

const IN_THE_BOX = [
  {
    src: '/lipid-meter.png',
    alt: 'Digital Lipid Meter (BF-102, CE-marked)',
    title: 'Digital Lipid Meter',
    sub: 'Lab-grade BF-102 · 10 strips · lancets · carry case',
  },
  {
    src: '/ebook-cover.jpg',
    alt: 'The Thin Book of Fat by Marina Young',
    title: 'The Thin Book of Fat',
    sub: 'Marina Young’s action manual — yours to keep',
  },
];

// What Meterbolic is building, and where each part lives. Rendered by the
// ECOSYSTEM section; purchasing itself happens on the Shopify store.
const ECOSYSTEM = [
  {
    kicker: 'SHOP',
    title: 'Meters, sensors and strips',
    body:
      'The 5-in-1 cholesterol meter, Syai Ultra continuous glucose sensors, ketone meters and smart scales, with current prices, offers and fast UK delivery.',
    href: SHOP_URL,
    cta: 'Visit the shop',
    host: 'shop.meterbolic.com',
    extra: null,
  },
  {
    kicker: 'MEO AI APP',
    title: 'Your personal metabolic AI',
    body:
      'Meo reads every result in plain English: your KRAFT curve, Biological Age Score and visceral fat, with evidence-based guidance on nutrition, movement and sleep. On the web, iPhone and Android.',
    href: MEO_APP_URL,
    cta: 'Open the web app',
    host: 'meo.meterbolic.com',
    extra: 'stores',
  },
  {
    kicker: 'PRACTITIONER PORTAL',
    title: 'Your patients, between consultations',
    body:
      'Meo checks in, reminds and summarises under your rules. Anything that needs your judgement waits for you. Built for clinics, coaches and longevity practices.',
    href: PORTAL_URL,
    cta: 'Open the portal',
    host: 'clinician.meterbolic.com',
    extra: 'demo',
  },
] as const;

const FAQ = [
  {
    q: 'How accurate is the meter?',
    a: 'CE-marked BF-102, registered for Home Use in the UK & EU. The real value compounds across readings — small per-reading variance washes out in the trend.',
  },
  {
    q: 'Is this a medical device?',
    a: 'The lipid meter is a CE-marked clinical-grade instrument. Meo as a whole is a wellness and monitoring system — it does not diagnose, treat, cure, or prevent any disease. Always consult a qualified healthcare professional for medical advice.',
  },
  {
    q: 'What if it doesn’t work for me?',
    a: '30-day money-back guarantee on the device — full refund, no questions asked. Your statutory right to a 14-day refund under UK Consumer Contracts Regulations 2013 is unaffected by this voluntary guarantee.',
  },
] as const;

// BAS gauge — visualises the actual product output.
function BasGauge({ value = 38 }: { value?: number }) {
  const radius = 90;
  const circumference = Math.PI * radius;
  const progress = Math.max(0, Math.min(60, value));
  const offset = circumference - (progress / 60) * circumference;
  return (
    <svg viewBox="0 0 220 130" className="w-full max-w-md" aria-label={`Biological Age Score: ${value}`}>
      <path
        d="M 20 110 A 90 90 0 0 1 200 110"
        fill="none"
        stroke="rgba(255,255,255,0.08)"
        strokeWidth={14}
        strokeLinecap="round"
      />
      <path
        d="M 20 110 A 90 90 0 0 1 200 110"
        fill="none"
        stroke={C.primary}
        strokeWidth={14}
        strokeLinecap="round"
        strokeDasharray={circumference}
        strokeDashoffset={offset}
      />
      <text
        x="110"
        y="92"
        textAnchor="middle"
        fontSize="44"
        fontWeight={800}
        fill={C.fg}
        fontFamily={FONT_SERIF}
      >
        {value}
      </text>
      <text x="110" y="115" textAnchor="middle" fontSize="11" fill={C.muted} letterSpacing={1.5}>
        BIOLOGICAL AGE
      </text>
    </svg>
  );
}

// Meo AI conversation mock — the missing product visual the audit
// flagged. Plain-English interpretation of an actual lipid panel,
// rendered as a chat-style card. Honest mock UI; not a fake quote.
function MeoAIConversation() {
  return (
    <div
      className="rounded-2xl p-6 sm:p-7 w-full max-w-lg mx-auto"
      style={{ background: 'rgba(30,70,60,0.85)', border: `1px solid ${C.border}` }}
    >
      <div className="flex items-center gap-2.5 mb-5">
        <div
          className="w-8 h-8 rounded-full flex items-center justify-center shrink-0"
          style={{ background: C.primary }}
        >
          <Brain className="h-4 w-4" style={{ color: C.primaryFg }} />
        </div>
        <div>
          <p className="text-sm font-semibold leading-none" style={{ color: C.fg }}>Meo AI</p>
          <p className="text-[11px] mt-0.5" style={{ color: C.muted }}>plain-English interpretation</p>
        </div>
      </div>

      {/* Reading */}
      <div className="rounded-xl p-4 mb-3" style={{ background: 'rgba(255,255,255,0.04)' }}>
        <p className="text-[10px] uppercase tracking-wide mb-2 font-semibold" style={{ color: C.muted }}>
          Your reading · Tue 09:14
        </p>
        <div className="grid grid-cols-2 gap-x-6 gap-y-1.5 text-sm tabular-nums">
          {[
            ['TC', '5.2'],
            ['HDL', '1.8'],
            ['LDL', '2.9'],
            ['TG', '1.1'],
          ].map(([k, v]) => (
            <div key={k} className="flex items-center justify-between">
              <span style={{ color: C.muted }}>{k}</span>
              <span style={{ color: C.fg }}>{v} mmol/L</span>
            </div>
          ))}
        </div>
      </div>

      {/* AI response */}
      <div
        className="rounded-xl p-4 text-sm leading-relaxed space-y-2.5"
        style={{ background: 'rgba(164,214,94,0.10)', border: `1px solid rgba(164,214,94,0.30)`, color: C.fg }}
      >
        <p>
          Your <strong>TC/HDL ratio is 2.9</strong> — comfortably in the cardio-protective range.
          LDL sits inside optimal.
        </p>
        <p>
          <strong>TG dropped from 1.4 to 1.1</strong> since your last reading two weeks ago. The
          lower-carb week you logged is the most likely driver.
        </p>
      </div>
    </div>
  );
}

// Sticky mobile CTA — keeps the buy-path persistent on mobile scroll.
// Routes to the Shopify shop, where every price lives.
function StickyMobileCTA() {
  return (
    <div
      className="md:hidden fixed bottom-0 left-0 right-0 z-40 px-4 py-3 flex items-center gap-3"
      style={{
        background: 'rgba(20,55,48,0.96)',
        backdropFilter: 'blur(12px)',
        WebkitBackdropFilter: 'blur(12px)',
        borderTop: `1px solid ${C.border}`,
      }}
    >
      <div className="flex-1 min-w-0">
        <p className="text-[10px] uppercase tracking-wide leading-none mb-0.5" style={{ color: C.muted }}>
          Official shop
        </p>
        <p className="text-base font-bold leading-none tabular-nums" style={{ color: C.fg }}>shop.meterbolic.com</p>
      </div>
      <a
        href={SHOP_URL}
        className="flex-1 inline-flex items-center justify-center gap-2 rounded-xl font-semibold py-3 text-sm"
        style={{ background: C.primary, color: C.primaryFg }}
      >
        Shop now <ArrowRight className="h-4 w-4" />
      </a>
    </div>
  );
}

export default function PersonalHealthPage() {
  return (
    <main className="min-h-screen flex flex-col" style={{ background: C.bg, color: C.fg }}>
      {/* Skip-to-content link — keyboard / screen-reader users land
          on this first; it's visually hidden until focused. */}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100] focus:px-4 focus:py-2 focus:rounded-lg focus:font-semibold focus:text-sm focus:outline-none focus:ring-2 focus:ring-offset-2"
        style={{ background: C.primary, color: C.primaryFg }}
      >
        Skip to main content
      </a>

      <Navbar />


      <div id="main-content" tabIndex={-1} className="outline-none">
        {/* HERO — green emphasis kept here (1 of 2 allowed per page).
            Eos partner credibility folded in as a single line under
            the trust chips. */}
        <section className="relative min-h-screen flex flex-col justify-center px-5 sm:px-6 py-24 overflow-hidden">
          <video
            aria-hidden
            autoPlay
            loop
            muted
            playsInline
            className="pointer-events-none absolute inset-0 w-full h-full object-cover"
            src="/liquid-metal.mp4"
          />
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0"
            style={{ background: 'rgba(0,0,0,0.55)' }}
          />

          <div className="relative max-w-6xl mx-auto w-full text-center">
            <h1
              className="font-bold leading-[1.05] mb-6 sm:mb-8"
              style={{
                color: C.fg,
                fontSize: 'clamp(36px, 6.5vw, 76px)',
                letterSpacing: '-0.02em',
              }}
            >
              Metabolic intelligence,{' '}
              <span style={{ color: C.primary }}>at home</span>.
            </h1>
            <p
              className="text-base sm:text-lg mx-auto mb-8 sm:mb-10 max-w-2xl"
              style={{ color: C.muted }}
            >
              Insulin response, glucose, lipids and body composition, tested at home. Meo AI
              reads each result in plain English, and one score shows the direction of travel.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-3 mb-7">
              <Link
                href="/how-it-works"
                className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-xl font-semibold transition-opacity hover:opacity-90 px-10 py-4 text-base"
                style={{ background: C.primary, color: C.primaryFg }}
              >
                See how it works <ArrowRight className="h-4 w-4" />
              </Link>
              <a href={SHOP_URL} className="hover:underline" style={{ color: C.muted, fontSize: 13 }}>
                or visit the shop →
              </a>
            </div>

            {/* The Meo app is on both stores; say so above the fold, not only in the footer. */}
            <div className="flex flex-wrap items-center justify-center gap-2 mb-7 text-xs" style={{ color: C.muted }}>
              <span>Meo AI app:</span>
              <a
                href={APP_STORE_URL}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Download Meo AI on the App Store"
                className="px-2.5 py-1.5 rounded-lg hover:underline"
                style={{ color: C.fg, border: `1px solid ${C.border}` }}
              >
                App Store
              </a>
              <a
                href={PLAY_STORE_URL}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Download Meo AI on Google Play"
                className="px-2.5 py-1.5 rounded-lg hover:underline"
                style={{ color: C.fg, border: `1px solid ${C.border}` }}
              >
                Google Play
              </a>
              <a
                href={MEO_APP_URL}
                className="px-2.5 py-1.5 rounded-lg hover:underline"
                style={{ color: C.fg, border: `1px solid ${C.border}` }}
              >
                Web app
              </a>
            </div>

            <div className="flex flex-wrap justify-center gap-x-5 gap-y-2 text-lg mb-3" style={{ color: C.muted }}>
              {TRUST_CHIPS.map((chip) => {
                const Icon = chip.icon;
                return (
                  <div key={chip.label} className="flex items-center gap-1.5">
                    <Icon className="h-3.5 w-3.5" style={{ color: C.primary }} aria-hidden />
                    <span>{chip.label}</span>
                  </div>
                );
              })}
            </div>

            {/* Credibility line — collapsed from full section to one
                line so it carries trust without dominating the page. */}
            <p className="text-lg" style={{ color: C.muted }}>
              In clinical alignment with{' '}
              <Link href="/partners" className="underline" style={{ color: C.pillFg }}>
                world-leading scientists and physicians
              </Link>
            </p>
          </div>
        </section>

        {/* WHY — sourced stats. Plain H2; no green emphasis. */}
        <section className="py-16 sm:py-24 px-5 sm:px-6">
          <div className="max-w-6xl mx-auto">
            <div className="text-center max-w-3xl mx-auto mb-12">
              <h2
                className="font-bold mb-5 leading-tight"
                style={{ color: C.fg, fontFamily: FONT_SERIF, fontSize: 'clamp(28px, 4vw, 40px)', textWrap: 'balance' }}
              >
                Metabolic dysfunction is common — and quietly progressive.
              </h2>
              <p className="text-base sm:text-lg" style={{ color: C.muted }}>
                By the time most metabolic problems show up on a standard panel, they’ve been
                quietly drifting for years. We want to shorten that gap.
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {STATS.map((s, i) => (
                <div
                  key={i}
                  className="rounded-2xl p-7 text-center"
                  style={{ background: 'rgba(30,70,60,0.85)', border: `1px solid ${C.border}` }}
                >
                  <div
                    className="font-extrabold mb-2 tabular-nums leading-none"
                    style={{ color: C.primary, fontFamily: FONT_SERIF, fontSize: 'clamp(36px, 5vw, 56px)' }}
                  >
                    {s.value}
                  </div>
                  <p className="text-sm leading-relaxed mb-2" style={{ color: C.fg }}>{s.label}</p>
                  {s.sourceLabel && (
                    <p className="text-xs" style={{ color: C.muted }}>
                      {s.href ? (
                        <a
                          href={s.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="hover:underline"
                          style={{ color: C.muted }}
                        >
                          {s.sourceLabel}
                        </a>
                      ) : (
                        s.sourceLabel
                      )}{' '}
                      <Link href="#sources" className="underline" style={{ color: C.muted }}>
                        [{i + 1}]
                      </Link>
                    </p>
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* THE KRAFT TEST — moved up (2026-12-05): the insulin response is
            the lead story; the lipid meter is one of several ways in. */}
        <section className="py-16 sm:py-24 px-5 sm:px-6" style={{ background: C.bgDeep }}>
          <div className="max-w-6xl mx-auto">
            <p className="text-xs font-semibold tracking-wide mb-3" style={{ color: C.pillFg }}>
              Where it starts: insulin
            </p>
            <h2
              className="font-extrabold mb-4 leading-tight"
              style={{ color: C.fg, fontFamily: FONT_SERIF, fontSize: 'clamp(28px, 4vw, 42px)' }}
            >
              The pattern behind the number — the KRAFT Test
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-[1fr_1.1fr] gap-10 items-center">
              <div className="space-y-4 text-base" style={{ color: C.muted }}>
                <p>
                  Decades ago, cardiologist Dr Joseph Kraft surveyed the insulin response of more
                  than 14,000 people and showed that much of what we now call
                  &ldquo;pre-diabetes&rdquo; is visible in the insulin curve years before a
                  standard fasting glucose test picks anything up.
                </p>
                <p>
                  The <strong style={{ color: C.fg }}>KRAFT Test</strong> is our original
                  diagnostic, built on that method — a measured glucose challenge with serial
                  insulin readings, run outside the lab. It is a separate one-off test rather than
                  part of the Meo Starter bundle, available through certified clinics and as a home
                  kit.
                </p>
                <p className="text-sm">
                  Not a diagnosis. The clearest look available at how hard your insulin is working.
                </p>

                <div className="flex flex-wrap items-center gap-3 pt-1">
                  <span
                    className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-semibold"
                    style={{ background: C.pill, color: C.pillFg, border: `1px solid ${C.primary}40` }}
                  >
                    <CalendarClock className="h-3.5 w-3.5 shrink-0" aria-hidden />
                    By appointment
                  </span>
                  <span className="text-sm" style={{ color: C.muted }}>
                    {KRAFT_TEST.price} · with coaching {KRAFT_TEST_COACHED.price}
                  </span>
                </div>
                <p className="text-sm" style={{ color: C.muted }}>
                  {KRAFT_AVAILABILITY_NOTE}
                </p>

                <div>
                  <MeoEnterpriseBonus variant="inline" />
                </div>

                <div className="flex flex-wrap items-center gap-x-5 gap-y-3 pt-1">
                  <a
                    href={KRAFT_TEST_MAILTO}
                    className="inline-flex items-center justify-center rounded-xl px-6 py-3 text-sm font-semibold transition-opacity hover:opacity-90"
                    style={{ background: 'transparent', color: C.primary, border: `1px solid ${C.primary}` }}
                  >
                    Enquire about the KRAFT Test
                  </a>
                  <Link
                    href="/kraft-test"
                    className="inline-flex items-center gap-2 text-sm hover:underline"
                    style={{ color: C.muted }}
                  >
                    Read more <ArrowRight className="h-4 w-4" aria-hidden />
                  </Link>
                </div>
              </div>

              <div
                className="rounded-2xl p-5 sm:p-6"
                style={{ background: C.bgCard, border: `1px solid ${C.border}` }}
              >
                <div className="flex items-baseline justify-between mb-3">
                  <p className="text-xs tracking-wide" style={{ color: C.muted }}>
                    Insulin response · 3 hours
                  </p>
                  <p className="text-xs" style={{ color: C.muted }}>
                    Illustrative
                  </p>
                </div>
                <div className="overflow-x-auto">
                  <KraftCurve width={520} height={220} />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* THE LOOP — plain H2, no green emphasis. */}
        <section className="py-16 sm:py-24 px-5 sm:px-6">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-12">
              <h2
                className="font-bold leading-tight"
                style={{ color: C.fg, fontFamily: FONT_SERIF, fontSize: 'clamp(28px, 4vw, 38px)', textWrap: 'balance' }}
              >
                Test. Interpret. Track.
              </h2>
              <p className="mt-3 text-base sm:text-lg max-w-2xl mx-auto" style={{ color: C.muted }}>
                Three steps, run as often as you want. The picture of your metabolism is current,
                not annual.
              </p>
            </div>
            <div className="space-y-5">
              {LOOP.map((step, i) => {
                const Icon = step.icon;
                return (
                  <div
                    key={step.title}
                    className="rounded-2xl p-7"
                    style={{ background: 'rgba(30,70,60,0.85)', border: `1px solid ${C.border}` }}
                  >
                    <div className="flex items-center gap-4 mb-4">
                      <div
                        className="w-12 h-12 rounded-xl flex items-center justify-center font-bold text-xl shrink-0"
                        style={{ background: C.primary, color: C.primaryFg }}
                      >
                        {i + 1}
                      </div>
                      <h3 className="font-bold text-xl" style={{ color: C.fg, fontFamily: FONT_SERIF }}>
                        {step.title}
                      </h3>
                      <Icon className="h-5 w-5 ml-auto shrink-0" style={{ color: C.primary }} aria-hidden />
                    </div>
                    <p className="text-sm sm:text-base leading-relaxed" style={{ color: C.muted }}>
                      {step.body}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* BAS + SIX MARKERS — merged. The relationship between the
            score and the markers it's calculated from is now clear in
            one section instead of split across two. Plain H2. */}
        <section className="py-16 sm:py-24 px-5 sm:px-6" style={{ background: C.bgDeep }}>
          <div className="max-w-6xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-[1fr_1.1fr] gap-10 lg:gap-16 items-center mb-12">
              <div>
                <h2
                  className="font-bold mb-5 leading-tight"
                  style={{ color: C.fg, fontFamily: FONT_SERIF, fontSize: 'clamp(28px, 4vw, 40px)', textWrap: 'balance' }}
                >
                  Every reading. One score.
                </h2>
                <p className="text-base sm:text-lg mb-4" style={{ color: C.muted }}>
                  Meo keeps every reading in one place. The Biological Age Score is calculated
                  from your fasting lipid panel plus five body measurements — tested to match the
                  amount of fat around your internal organs.
                </p>
                <p className="text-sm" style={{ color: C.muted }}>
                  A Target Score is set alongside, so the direction of travel is always visible.
                </p>
              </div>
              <div
                className="rounded-2xl p-7 sm:p-9 flex flex-col items-center justify-center"
                style={{ background: 'rgba(30,70,60,0.85)', border: `1px solid ${C.border}` }}
              >
                <BasGauge value={38} />
                <p className="text-xs mt-4" style={{ color: C.muted }}>
                  Sample BAS · updates with every reading
                </p>
              </div>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {MARKERS.map((m) => (
                <div
                  key={m.abbr}
                  className="rounded-xl p-4 flex items-start gap-3"
                  style={{ background: 'rgba(30,70,60,0.85)', border: `1px solid ${C.border}` }}
                >
                  <div
                    className="px-2.5 py-1 rounded-md text-xs font-bold tracking-wide shrink-0"
                    style={{ background: 'rgba(164,214,94,0.18)', color: C.pillFg }}
                  >
                    {m.abbr}
                  </div>
                  <p className="text-sm leading-relaxed" style={{ color: C.muted }}>{m.label}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* MEO AI CONVERSATION — replaces the freed Eos full section
            with the actual missing product visual: a chat-style mock
            of Meo AI interpreting a reading in plain English. */}
        <section className="py-16 sm:py-24 px-5 sm:px-6">
          <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-[1fr_1fr] gap-10 lg:gap-14 items-center">
            <div>
              <h2
                className="font-bold mb-5 leading-tight"
                style={{ color: C.fg, fontFamily: FONT_SERIF, fontSize: 'clamp(28px, 4vw, 40px)', textWrap: 'balance' }}
              >
                Plain English, not a printout.
              </h2>
              <p className="text-base sm:text-lg mb-4" style={{ color: C.muted }}>
                Meo AI doesn’t hand you a row of numbers. It tells you what changed since your
                last reading, what your own baseline looks like, and what in your logged context
                most likely drove the move.
              </p>
              <p className="text-sm" style={{ color: C.muted }}>
                It does not diagnose, prescribe, or replace your doctor. When something is unusual,
                it tells you to see one.
              </p>
            </div>
            <div>
              <MeoAIConversation />
            </div>
          </div>
        </section>

        {/* WHAT'S IN THE BOX — product imagery section. */}
        <section className="py-16 sm:py-24 px-5 sm:px-6" style={{ background: C.bgDeep }}>
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-12">
              <h2
                className="font-bold mb-3 leading-tight"
                style={{ color: C.fg, fontFamily: FONT_SERIF, fontSize: 'clamp(28px, 4vw, 38px)', textWrap: 'balance' }}
              >
                Meo Starter: what ships in the box.
              </h2>
              <p className="text-base sm:text-lg max-w-2xl mx-auto" style={{ color: C.muted }}>
                The lipid meter and the action manual — one way to start, yours from day one.
              </p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              {IN_THE_BOX.map((item) => (
                <div
                  key={item.title}
                  className="rounded-2xl p-6 sm:p-8 flex flex-col items-center text-center"
                  style={{ background: 'rgba(30,70,60,0.85)', border: `1px solid ${C.border}` }}
                >
                  <div className="relative w-full h-56 mb-5 flex items-center justify-center">
                    <Image
                      src={item.src}
                      alt={item.alt}
                      width={400}
                      height={400}
                      className="max-h-56 w-auto object-contain"
                    />
                  </div>
                  <h3 className="font-bold text-lg mb-1.5" style={{ color: C.fg, fontFamily: FONT_SERIF }}>
                    {item.title}
                  </h3>
                  <p className="text-sm" style={{ color: C.muted }}>{item.sub}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ECOSYSTEM — what Meterbolic is building and where each part lives.
            Replaced the tier cards + feature matrix (2026-12-02): purchasing
            happens on the Shopify store, the app and the portal have their
            own homes, and the home page points at all of them. */}
        <section id="ecosystem" className="py-16 sm:py-24 px-5 sm:px-6">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-12">
              <p className="text-xs font-semibold tracking-wide mb-3" style={{ color: C.pillFg }}>
                WHAT WE ARE BUILDING
              </p>
              <h2
                className="font-bold mb-3 leading-tight"
                style={{ color: C.fg, fontFamily: FONT_SERIF, fontSize: 'clamp(28px, 4vw, 40px)', textWrap: 'balance' }}
              >
                One metabolic intelligence system. Three doors in.
              </h2>
              <p className="text-base sm:text-lg max-w-2xl mx-auto" style={{ color: C.muted }}>
                Meterbolic puts lab-grade metabolic testing at home, reads every result with Meo AI,
                and keeps clinicians in the loop. The devices, the app and the practitioner portal
                each have their own home.
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {ECOSYSTEM.map((item) => (
                <div
                  key={item.kicker}
                  className="rounded-2xl p-7 flex flex-col"
                  style={{ background: C.bgCard, border: `1px solid ${C.border}` }}
                >
                  <p className="text-xs font-semibold tracking-wide mb-2" style={{ color: C.pillFg }}>
                    {item.kicker}
                  </p>
                  <h3 className="font-bold text-xl mb-2" style={{ color: C.fg, fontFamily: FONT_SERIF }}>
                    {item.title}
                  </h3>
                  <p className="text-sm leading-relaxed mb-5 flex-1" style={{ color: C.muted }}>
                    {item.body}
                  </p>
                  <a
                    href={item.href}
                    className="inline-flex items-center justify-center gap-2 rounded-xl font-semibold px-5 py-3 text-sm transition-opacity hover:opacity-90"
                    style={{ background: C.primary, color: C.primaryFg }}
                  >
                    {item.cta} <ArrowRight className="h-4 w-4" />
                  </a>
                  {item.extra === 'stores' && (
                    <div className="mt-3 flex flex-wrap gap-2">
                      <a
                        href={APP_STORE_URL}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label="Download Meo AI on the App Store"
                        className="text-xs px-2.5 py-1.5 rounded-lg hover:underline"
                        style={{ color: C.fg, border: `1px solid ${C.border}` }}
                      >
                        App Store
                      </a>
                      <a
                        href={PLAY_STORE_URL}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label="Download Meo AI on Google Play"
                        className="text-xs px-2.5 py-1.5 rounded-lg hover:underline"
                        style={{ color: C.fg, border: `1px solid ${C.border}` }}
                      >
                        Google Play
                      </a>
                      <Link
                        href="/app"
                        className="text-xs px-2.5 py-1.5 rounded-lg hover:underline font-semibold"
                        style={{ color: C.primary, border: `1px solid ${C.border}` }}
                      >
                        See every feature
                      </Link>
                    </div>
                  )}
                  {item.extra === 'demo' && (
                    <p className="mt-3 text-xs" style={{ color: C.muted }}>
                      Want to see it with a demo clinic first?{' '}
                      <a
                        href="mailto:partner@meterbolic.com?subject=Practitioner%20Portal%20demo"
                        className="font-semibold hover:underline"
                        style={{ color: C.primary }}
                      >
                        Request a demo login →
                      </a>
                    </p>
                  )}
                  <p className="mt-3 text-xs" style={{ color: C.muted }}>{item.host}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* MEO CLINIC — B2B / clinician partnership block, distinct
            from the consumer tier ladder above. Surfaces the Meo
            system as an offering practices can run with their own
            patients. References the Eos relationship as real-world
            social proof. CTA is "talk to us", not "buy now". Copy
            below is draft positioning — verify with partnerships
            before shipping. */}
        <section id="meo-care" className="scroll-mt-24 py-16 sm:py-24 px-5 sm:px-6" style={{ background: C.bgDeep }}>
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-10">
              <p className="text-xs font-semibold tracking-wide mb-3" style={{ color: C.pillFg }}>
                FOR CLINICS &amp; PRACTITIONERS
              </p>
              <h2
                className="font-bold mb-3 leading-tight"
                style={{ color: C.fg, fontFamily: FONT_SERIF, fontSize: 'clamp(28px, 4vw, 40px)', textWrap: 'balance' }}
              >
                Meo Care.
              </h2>
              <p className="text-base sm:text-lg max-w-2xl mx-auto" style={{ color: C.muted }}>
                Run Meo inside your practice. Same at-home testing, same AI interpretation,
                same Biological Age Score — delivered to your patients with your branding,
                your clinical context, and your follow-up.
              </p>
            </div>

            <div
              className="rounded-2xl overflow-hidden grid grid-cols-1 lg:grid-cols-[1.1fr_1fr]"
              style={{ background: 'rgba(30,70,60,0.85)', border: `1px solid ${C.primary}` }}
            >
              {/* Left — what's included for the clinic */}
              <div className="p-7 sm:p-9">
                <p className="text-xs font-semibold tracking-wide mb-3" style={{ color: C.pillFg }}>
                  WHAT YOU GET
                </p>
                <ul className="space-y-3.5">
                  {[
                    {
                      icon: Stethoscope,
                      title: 'Clinic-grade procurement',
                      body:
                        'Meters, strips and consumables at clinic pricing. Full IVDR / CE-mark documentation pack on request.',
                    },
                    {
                      icon: Users,
                      title: 'Patient onboarding flows',
                      body:
                        'Branded sign-up and consent flows so your patients enter the Meo system from your practice, not ours.',
                    },
                    {
                      icon: BarChart2,
                      title: 'Practitioner dashboard',
                      body:
                        'See every patient’s readings, trend lines, BAS scores, and Meo AI interpretations in one cohort view.',
                    },
                    {
                      icon: ClipboardList,
                      title: 'Branded reports',
                      body:
                        'Six-month progress reports issued to patients under your clinic name, with your logo and clinical sign-off.',
                    },
                  ].map((it) => {
                    const Icon = it.icon;
                    return (
                      <li key={it.title} className="flex items-start gap-3">
                        <div
                          className="w-9 h-9 rounded-lg flex items-center justify-center shrink-0"
                          style={{ background: 'rgba(164,214,94,0.12)', color: C.primary }}
                          aria-hidden
                        >
                          <Icon className="h-4 w-4" />
                        </div>
                        <div className="min-w-0">
                          <p className="font-semibold text-sm sm:text-base mb-0.5" style={{ color: C.fg }}>
                            {it.title}
                          </p>
                          <p className="text-xs sm:text-sm leading-relaxed" style={{ color: C.muted }}>
                            {it.body}
                          </p>
                        </div>
                      </li>
                    );
                  })}
                </ul>
              </div>

              {/* Right — Eos as the existing partnership signal + CTA */}
              <div
                className="p-7 sm:p-9 flex flex-col justify-between gap-6"
                style={{ background: `linear-gradient(140deg, rgba(20,55,48,0.6), rgba(164,214,94,0.10))` }}
              >
                {/* The whole practitioner card is one link to the
                    canonical programme page. Deliberately NOT a
                    stretched-link overlay: the partnerships CTA below
                    lives in the same flex column, and an absolute
                    overlay would swallow its clicks. Wrapping just the
                    profile keeps both targets real and keeps the DOM
                    free of nested anchors. */}
                <Link
                  href="/coaching"
                  aria-label={`${LAUNCH_PARTNER?.name ?? 'Our launch partner'} — see the metabolic coaching programmes`}
                  className="group block -m-3 p-3 rounded-2xl border border-transparent transition-all duration-200 hover:-translate-y-0.5 hover:bg-white/[0.04] hover:border-[#a4d65e]/40 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#a4d65e] focus-visible:ring-offset-2 focus-visible:ring-offset-transparent"
                >
                  <Quote className="h-5 w-5 mb-3" style={{ color: C.primary }} aria-hidden />
                  <p
                    className="text-base sm:text-lg italic leading-snug mb-4"
                    style={{ color: C.fg, fontFamily: FONT_SERIF }}
                  >
                    &ldquo;{LAUNCH_PARTNER?.quote}&rdquo;
                  </p>
                  <p
                    className="text-xs font-semibold underline decoration-transparent underline-offset-2 transition-colors duration-200 group-hover:decoration-[#a4d65e]"
                    style={{ color: C.fg }}
                  >
                    {LAUNCH_PARTNER?.name}
                  </p>
                  <p className="text-xs mt-0.5" style={{ color: C.muted }}>
                    {LAUNCH_PARTNER?.role}
                  </p>
                  <span
                    className="mt-3 inline-flex items-center gap-1.5 text-xs font-semibold"
                    style={{ color: C.primary }}
                  >
                    See the coaching programmes
                    <ArrowRight
                      className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5"
                      aria-hidden
                    />
                  </span>
                </Link>

                <div>
                  <p className="text-sm font-semibold mb-3" style={{ color: C.fg }}>
                    Talk to partnerships.
                  </p>
                  <a
                    href="mailto:partner@meterbolic.com?subject=MeO%20Care%20enquiry"
                    className="inline-flex items-center gap-2 rounded-xl font-semibold px-5 py-3 text-sm transition-opacity hover:opacity-90"
                    style={{ background: C.primary, color: C.primaryFg }}
                  >
                    <Mail className="h-4 w-4" />
                    partner@meterbolic.com
                    <ArrowRight className="h-4 w-4" />
                  </a>
                  <p className="text-xs mt-3" style={{ color: C.muted }}>
                    Or read the{' '}
                    <Link href="/partners" className="underline" style={{ color: C.muted }}>
                      partners page
                    </Link>{' '}
                    for the full offering.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* DATA CALLOUT — anonymised. Inline data emphasis (4.8 → 3.2)
            allowed since it's a number, not a headline pattern. */}
        <section className="py-16 sm:py-24 px-5 sm:px-6">
          <div className="max-w-3xl mx-auto text-center">
            <Quote className="h-6 w-6 mx-auto mb-5" style={{ color: C.primary }} aria-hidden />
            <p
              className="text-lg sm:text-2xl italic mb-4 leading-relaxed"
              style={{ color: C.fg, fontFamily: FONT_SERIF }}
            >
              &ldquo;TC/HDL ratio dropped from <span style={{ color: C.primary, fontStyle: 'normal' }}>4.8 to 3.2</span> across 14 fortnightly readings.&rdquo;
            </p>
            <p className="text-sm font-semibold mb-1" style={{ color: C.pillFg }}>
              From the beta — anonymised participant data
            </p>
            <p className="text-xs max-w-xl mx-auto" style={{ color: C.muted }}>
              One participant, 11 weeks of fasting tests with Meo. Individual results vary;
              this is not a clinical claim.
            </p>
          </div>
        </section>

        {/* FAQ — the visible answers below are also published as FAQPage JSON-LD. */}
        <JsonLd data={faqLd(FAQ)} />
        <section className="py-16 sm:py-24 px-5 sm:px-6" style={{ background: C.bgDeep }}>
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-10">
              <h2
                className="font-bold leading-tight"
                style={{ color: C.fg, fontFamily: FONT_SERIF, fontSize: 'clamp(28px, 4vw, 38px)' }}
              >
                Three things people ask first.
              </h2>
            </div>
            <div className="space-y-3">
              {FAQ.map((item) => (
                <details
                  key={item.q}
                  className="group rounded-2xl px-5 py-4 transition-colors"
                  style={{ background: 'rgba(30,70,60,0.85)', border: `1px solid ${C.border}` }}
                >
                  <summary className="cursor-pointer list-none flex items-center justify-between gap-4">
                    <span className="font-semibold text-base" style={{ color: C.fg }}>{item.q}</span>
                    <span
                      className="shrink-0 transition-transform group-open:rotate-45 text-xl leading-none"
                      style={{ color: C.primary }}
                      aria-hidden
                    >
                      +
                    </span>
                  </summary>
                  <p className="mt-3 text-sm leading-relaxed" style={{ color: C.muted }}>
                    {item.a}
                  </p>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* CLOSING CTA — green emphasis kept here (2 of 2 allowed). */}
        <section className="py-20 px-5 sm:px-6 text-center">
          <div className="max-w-6xl mx-auto">
            <h2
              className="font-bold mb-4 leading-tight"
              style={{ color: C.fg, fontFamily: FONT_SERIF, fontSize: 'clamp(28px, 4vw, 44px)', textWrap: 'balance' }}
            >
              See the trend, <span style={{ color: C.primary }}>not just the number</span>.
            </h2>
            <p className="text-base mb-8" style={{ color: C.muted }}>
              Meters, sensors and strips ship from the Meterbolic shop.
            </p>
            <a
              href={SHOP_URL}
              className="inline-flex items-center justify-center gap-2 rounded-xl font-semibold px-10 py-4 text-base transition-opacity hover:opacity-90"
              style={{ background: C.primary, color: C.primaryFg }}
            >
              Shop Meo <ArrowRight className="h-4 w-4" />
            </a>
            <div className="mt-4 flex flex-wrap items-center justify-center gap-x-4 gap-y-2 text-xs" style={{ color: C.muted }}>
              <span className="flex items-center gap-1.5">
                <Lock className="h-3 w-3" /> Secure checkout
              </span>
              <span className="flex items-center gap-1.5">
                <Shield className="h-3 w-3" /> 30-day money-back
              </span>
              <span className="flex items-center gap-1.5">
                <Clock className="h-3 w-3" /> Ships in 72h
              </span>
              <span className="flex items-center gap-1.5">
                <RefreshCw className="h-3 w-3" /> Free retest at 6 months
              </span>
            </div>
          </div>
        </section>

        {/* SOURCES — citations now linked to verifiable sources. */}
        <NewsletterSection />

        <section id="sources" className="py-12 px-5 sm:px-6" style={{ background: C.bgDeep, borderTop: `1px solid ${C.border}` }}>
          <div className="max-w-6xl mx-auto text-xs" style={{ color: C.muted }}>
            <p className="font-semibold mb-3" style={{ color: C.fg }}>Sources</p>
            <ol className="space-y-2 list-decimal list-inside">
              <li>
                <a
                  href="https://www.bhf.org.uk/what-we-do/our-research/heart-statistics"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline hover:text-white"
                  style={{ color: C.muted }}
                >
                  British Heart Foundation, UK Heart Statistics
                </a>{' '}
                — raised cholesterol prevalence in UK adults.
              </li>
              <li>
                <a
                  href="https://pubmed.ncbi.nlm.nih.gov/30484738/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline hover:text-white"
                  style={{ color: C.muted }}
                >
                  Araújo, Cai &amp; Stevens (2019), <em>Metabolic Syndrome and Related Disorders</em>
                </a>{' '}
                — prevalence of optimal metabolic health in US adults (NHANES 2009-2016).
              </li>
              <li>
                BF-102 device specification — CE-marked clinical-grade lipid meter.
              </li>
            </ol>
          </div>
        </section>
      </div>

      <Footer />

      <StickyMobileCTA />
    </main>
  );
}
