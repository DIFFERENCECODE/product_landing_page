// ─────────────────────────────────────────────────────────────────────
// /shopnow — the paid-traffic funnel page.
//
// Built from the homepage's own sections so the copy, citations and
// visuals stay identical to the brochure: WHY, THE LOOP, BAS + SIX
// MARKERS, MEO AI CONVERSATION, WHAT'S IN THE BOX, plus the sources
// block the stats link to.
//
// What it deliberately leaves out is everything that is an exit from a
// funnel: the navbar, the four pricing tiers, the tier comparison
// matrix, Meo Clinic, the newsletter block and the full footer. One
// offer, one action.
//
// It sells the same SKU down the same proven path — KIT_PRODUCT via
// POST /api/kit-checkout — so there is no second Stripe integration to
// keep in sync. Per kitProducts.ts the offer is framed as a tracker,
// never as a device sale.
// ─────────────────────────────────────────────────────────────────────
'use client';

import { useState, useEffect, useTransition } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Activity, Brain, BarChart2, Check } from 'lucide-react';
import { C, FONT_SERIF, cardSurface } from '@/lib/design-tokens';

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
      'A finger-prick at home reads six markers in three minutes — Total Cholesterol, HDL, LDL, Triglycerides, the TC/HDL ratio, and a Kraft-style insulin response.',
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
  { abbr: 'TC', label: 'Total Cholesterol — overall lipid load' },
  { abbr: 'HDL', label: 'Protective cholesterol' },
  { abbr: 'LDL', label: 'Atherogenic cholesterol' },
  { abbr: 'TG', label: 'Triglycerides — blood fat from diet & liver' },
  { abbr: 'TG:HDL', label: 'Insulin-resistance marker' },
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

type Fbq = (...args: unknown[]) => void;

function useBuy() {
  const [pending, startTransition] = useTransition();
  const [error, setError] = useState<string | null>(null);
  const buy = () => {
    setError(null);
    // InitiateCheckout is the signal a Sales campaign optimises against.
    // Without it the pixel only ever sees PageView.
    const fbq = (window as unknown as { fbq?: Fbq }).fbq;
    if (typeof fbq === 'function') {
      fbq('track', 'InitiateCheckout', {
        value: 99, currency: 'GBP',
        content_name: 'Metabolic Health Cholesterol Tracker',
      });
    }
    startTransition(async () => {
      try {
        const res = await fetch('/api/kit-checkout', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ addons: [] }),
        });
        if (!res.ok) throw new Error('Checkout is unavailable right now. Please try again.');
        const { url } = (await res.json()) as { url?: string };
        if (!url) throw new Error('Checkout did not return a payment link.');
        window.location.href = url;
      } catch (e: unknown) {
        setError(e instanceof Error ? e.message : 'Something went wrong. Please try again.');
      }
    });
  };
  return { buy, pending, error };
}

function BuyButton({ label, onClick, pending }: { label: string; onClick: () => void; pending: boolean }) {
  return (
    <button
      onClick={onClick}
      disabled={pending}
      className="w-full sm:w-auto"
      style={{
        background: C.primary, color: C.primaryFg, border: 'none', borderRadius: 999,
        padding: '18px 38px', fontSize: 17, fontWeight: 800, cursor: pending ? 'wait' : 'pointer',
        fontFamily: 'inherit', opacity: pending ? 0.7 : 1,
      }}
    >
      {pending ? 'Taking you to checkout…' : label}
    </button>
  );
}

// Real captures from the iOS build, framed in a device shell.
const APP_SHOTS = [
  {
    src: '/app-bas.png',
    alt: 'Meo app home screen showing the Biological Age Score assessment',
    title: 'Your Biological Age Score',
    body: 'Four inputs — glucose, HDL, triglycerides and waist — become one number you can actually move.',
  },
  {
    src: '/app-log-food.png',
    alt: 'Meo app food logging screen — photograph a meal',
    title: 'Photograph a meal',
    body: 'Snap the plate and Meo AI does the rest. No weighing, no database hunting, no manual entry.',
  },
  {
    src: '/app-food-entry.png',
    alt: 'Meo app food analysis showing calories, macros and a health score',
    title: 'It reads the plate back',
    body: 'Calories, protein, carbs and fat, with a health score and the confidence behind the estimate.',
  },
];

const OFFER_POINTS = [
  'Six months of Meo AI — £174 on its own',
  'Digital Lipid Meter included free, with strips, lancets and case',
  'The Thin Book of Fat, plus questions answered by the author in chat',
  'Biological Age Score with a target, and a free retest at six months',
];

function OfferBlock({ id }: { id?: string }) {
  const { buy, pending, error } = useBuy();
  return (
    <section id={id} className="py-16 sm:py-24 px-5 sm:px-6" style={{ background: C.bgDeep }}>
      <div className="mx-auto max-w-3xl text-center">
        <div style={{ ...cardSurface, borderRadius: 22, padding: '34px 26px' }}>
          <div style={{ fontSize: 12.5, letterSpacing: '0.08em', textTransform: 'uppercase', fontWeight: 700, color: C.muted }}>
            Metabolic Health Cholesterol Tracker
          </div>
          <div className="flex items-baseline justify-center gap-3" style={{ margin: '14px 0 6px' }}>
            <span style={{ fontSize: 54, fontWeight: 800, letterSpacing: '-0.03em', color: C.fg }}>£99</span>
            <span style={{ fontSize: 15, color: C.muted }}>one payment, shipping included</span>
          </div>
          <ul className="mx-auto" style={{ listStyle: 'none', padding: 0, margin: '18px auto 26px', maxWidth: 480, textAlign: 'left' }}>
            {OFFER_POINTS.map((p) => (
              <li key={p} className="flex gap-3" style={{ marginBottom: 10, color: C.muted, fontSize: 15.5, lineHeight: 1.55 }}>
                <Check className="h-5 w-5 shrink-0" style={{ color: C.primary }} aria-hidden />
                <span>{p}</span>
              </li>
            ))}
          </ul>
          <BuyButton label="Get the tracker — £99" onClick={buy} pending={pending} />
          {error && <p style={{ color: '#ffb4a2', fontSize: 14.5, marginTop: 14 }}>{error}</p>}
          <p style={{ fontSize: 13, color: C.muted, marginTop: 16 }}>
            30-day money-back guarantee · Free UK shipping · Ships in 72 hours · UK &amp; EU IVDR registered
          </p>
        </div>
      </div>
    </section>
  );
}

/**
 * Headline that rises into place a word at a time.
 *
 * Deliberately restrained, because this is the LCP element of a page we
 * pay for traffic to:
 *   • Pure CSS, no JS scheduling — the animation is committed in the
 *     first style pass instead of waiting for hydration, so the words
 *     never sit invisible while a bundle downloads.
 *   • Total run under half a second, and every word starts from 0.35
 *     opacity rather than 0. Text animated up from fully transparent
 *     pushes Largest Contentful Paint out by the length of the
 *     animation; starting part-visible means the headline counts as
 *     painted immediately and merely settles.
 *   • Honours prefers-reduced-motion by rendering completely static.
 *   • Words are real text in the DOM with normal spaces, so selection,
 *     screen readers and Google all see one ordinary sentence.
 */
function AnimatedHeadline({ text }: { text: string }) {
  const words = text.split(' ');
  return (
    <>
      {words.map((w, i) => (
        <span key={i}>
          <span className="shopnow-word" style={{ animationDelay: `${i * 55}ms` }}>{w}</span>
          {i < words.length - 1 ? ' ' : ''}
        </span>
      ))}
    </>
  );
}

/** The headline keyframes, rendered once at page level. Kept out of the <h1>
 *  itself: a <style> element is not valid phrasing content inside a heading. */
function HeadlineStyles() {
  return (
    <style>{`
      @keyframes shopnow-word-in {
        from { opacity: 0.35; transform: translateY(0.32em); }
        to   { opacity: 1;    transform: translateY(0); }
      }
      .shopnow-word {
        display: inline-block;
        will-change: transform, opacity;
        animation: shopnow-word-in 460ms cubic-bezier(0.22, 0.8, 0.3, 1) both;
      }
      @media (prefers-reduced-motion: reduce) {
        .shopnow-word { animation: none; opacity: 1; transform: none; }
      }
    `}</style>
  );
}

/** Where to get the Meo app. MEO AI is live on both stores (App Store
 *  id6762066841, released 2026-10-02; Play Store com.meo.meterbolic) — no
 *  longer a TestFlight-only beta, so these are permanent, hard-coded store
 *  URLs rather than an env-driven invite link. */
const APP_LINKS = {
  android: 'https://play.google.com/store/apps/details?id=com.meo.meterbolic&hl=en_GB',
  ios: 'https://apps.apple.com/gb/app/meo-ai/id6762066841',
  web: 'https://app.meterbolic.com',
} as const;

function Hero() {
  const { buy, pending, error } = useBuy();
  return (
    <section className="px-5 sm:px-6 pt-12 pb-10 sm:pt-16 sm:pb-16">
      <HeadlineStyles />
      {/* Two columns from lg up so the device sits beside the offer rather
          than pushing it below the fold. On phones the single column runs
          headline -> device -> CTA: the promise is read first, the product is
          seen second, and the button lands right under the image that sold it.
          Explicit row/column placement from lg up keeps the desktop layout
          identical while the source order stays mobile-correct. */}
      <div className="mx-auto max-w-6xl grid grid-cols-1 lg:grid-cols-2 gap-y-8 gap-x-10 lg:gap-x-14 lg:items-center">
      <div className="text-center lg:text-left lg:col-start-1 lg:row-start-1">
        <div style={{ fontWeight: 800, letterSpacing: '-0.02em', fontSize: 20, color: C.fg, marginBottom: 26 }}>
          Meterbolic
        </div>
        <span style={{ background: C.pill, color: C.pillFg, borderRadius: 999, padding: '7px 15px', fontSize: 12.5, fontWeight: 700, letterSpacing: '0.04em' }}>
          UK &amp; EU IVDR REGISTERED
        </span>
        <h1 style={{ fontFamily: FONT_SERIF, fontSize: 'clamp(34px,6vw,54px)', lineHeight: 1.08, letterSpacing: '-0.03em', color: C.fg, margin: '22px 0 16px', textWrap: 'balance' }}>
          <AnimatedHeadline text="Know your cholesterol in three minutes, at home." />
        </h1>
        <p style={{ fontSize: 19, lineHeight: 1.6, color: C.muted, maxWidth: 580, margin: '0 auto' }}>
          A finger-prick reading, an AI that explains exactly what it means, and a
          Biological Age Score that moves as you do.
        </p>
      </div>

      {/* The thing they actually receive, showing a real reading. Spans both
          left-column rows on desktop so it stays vertically centred. */}
      <div className="flex justify-center lg:col-start-2 lg:row-start-1 lg:row-span-2 lg:self-center">
        <Image
          src="/lipid-hero.webp"
          alt="Meterbolic digital lipid meter showing Total Cholesterol, HDL, triglycerides, LDL and the TC/HDL ratio"
          width={828}
          height={1218}
          priority
          className="h-auto w-full"
          style={{ maxWidth: 340, filter: 'drop-shadow(0 30px 60px rgba(0,0,0,0.5))' }}
          sizes="(max-width: 1024px) 70vw, 340px"
        />
      </div>

      <div id="hero-cta" className="text-center lg:text-left lg:col-start-1 lg:row-start-2">
        <BuyButton label="Get the tracker — £99" onClick={buy} pending={pending} />
        {error && <p style={{ color: '#ffb4a2', fontSize: 14.5, marginTop: 14 }}>{error}</p>}
        <p style={{ fontSize: 13.5, color: C.muted, marginTop: 16 }}>
          Six months of Meo AI is £174 on its own. The lipid meter is included free.
        </p>
      </div>
      </div>
    </section>
  );
}

/** Sticky buy bar. Hidden while the hero's own CTA is visible — two buy
 *  buttons on screen at once just splits attention — then pinned for the rest
 *  of the page so the action is never more than a thumb away.
 *
 *  Watches the hero CTA element rather than a pixel offset: the hero is a very
 *  different height on a phone (headline, device, button stacked) than on a
 *  desktop two-column layout, so any fixed threshold is wrong on one of them. */
function StickyBuyBar() {
  const { buy, pending } = useBuy();
  const [show, setShow] = useState(false);
  useEffect(() => {
    const cta = document.getElementById('hero-cta');
    // No CTA to track (or no observer support) — fall back to showing the bar
    // once the user has clearly scrolled, which is better than never.
    if (!cta || typeof IntersectionObserver === 'undefined') {
      const onScroll = () => setShow(window.scrollY > 520);
      onScroll();
      window.addEventListener('scroll', onScroll, { passive: true });
      return () => window.removeEventListener('scroll', onScroll);
    }
    const io = new IntersectionObserver(([e]) => setShow(!e.isIntersecting), { threshold: 0 });
    io.observe(cta);
    return () => io.disconnect();
  }, []);
  return (
    <div
      aria-hidden={!show}
      style={{
        position: 'fixed', left: 0, right: 0, bottom: 0, zIndex: 50,
        transform: show ? 'translateY(0)' : 'translateY(110%)',
        transition: 'transform 220ms ease',
        background: 'rgba(15,42,31,0.94)',
        backdropFilter: 'blur(10px)',
        borderTop: `1px solid ${C.border}`,
        padding: '12px 16px calc(12px + env(safe-area-inset-bottom))',
      }}
    >
      <div className="mx-auto max-w-6xl flex items-center gap-4">
        <div className="min-w-0 flex-1">
          <div style={{ color: C.fg, fontWeight: 700, fontSize: 15, lineHeight: 1.2 }}>
            Metabolic Health Cholesterol Tracker
          </div>
          <div style={{ color: C.muted, fontSize: 13 }}>£99 all in · free shipping · 30-day refund</div>
        </div>
        <button
          onClick={buy}
          disabled={pending}
          style={{
            background: C.primary, color: C.primaryFg, border: 'none', borderRadius: 999,
            padding: '13px 26px', fontSize: 15.5, fontWeight: 800, whiteSpace: 'nowrap',
            cursor: pending ? 'wait' : 'pointer', fontFamily: 'inherit', opacity: pending ? 0.7 : 1,
          }}
        >
          {pending ? 'One moment…' : 'Buy now'}
        </button>
      </div>
    </div>
  );
}

export default function ShopNowPage() {
  return (
    <main style={{ background: C.bg, minHeight: '100vh' }}>
      <Hero />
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

        {/* THE LOOP — plain H2, no green emphasis. */}
        <section className="py-16 sm:py-24 px-5 sm:px-6" style={{ background: C.bgDeep }}>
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
        <section className="py-16 sm:py-24 px-5 sm:px-6">
          <div className="max-w-6xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-[1fr_1.1fr] gap-10 lg:gap-16 items-center mb-12">
              <div>
                <h2
                  className="font-bold mb-5 leading-tight"
                  style={{ color: C.fg, fontFamily: FONT_SERIF, fontSize: 'clamp(28px, 4vw, 40px)', textWrap: 'balance' }}
                >
                  Six markers. One score. Updated with every reading.
                </h2>
                <p className="text-base sm:text-lg mb-4" style={{ color: C.muted }}>
                  Lab-grade accuracy from one finger-prick. The Biological Age Score is calculated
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
        <section className="py-16 sm:py-24 px-5 sm:px-6" style={{ background: C.bgDeep }}>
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
        <section className="py-16 sm:py-24 px-5 sm:px-6">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-12">
              <h2
                className="font-bold mb-3 leading-tight"
                style={{ color: C.fg, fontFamily: FONT_SERIF, fontSize: 'clamp(28px, 4vw, 38px)', textWrap: 'balance' }}
              >
                What ships in the box.
              </h2>
              <p className="text-base sm:text-lg max-w-2xl mx-auto" style={{ color: C.muted }}>
                The hardware and the action manual — yours from day one.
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

      {/* INSIDE THE APP — real captures from the iOS build, framed in a
          device shell. Three across on desktop, a single column on phones
          where a three-up row would shrink each screen past legibility. */}
      <section className="py-16 sm:py-24 px-5 sm:px-6" style={{ background: C.bgDeep }}>
        <div className="mx-auto max-w-6xl">
          <div className="text-center mb-12 sm:mb-16">
            <h2
              className="text-3xl sm:text-4xl lg:text-5xl mb-4"
              style={{ fontFamily: FONT_SERIF, color: C.fg, letterSpacing: '-0.02em' }}
            >
              Inside the app
            </h2>
            <p className="text-base sm:text-lg max-w-2xl mx-auto" style={{ color: C.muted, lineHeight: 1.6 }}>
              Your score, your meals and your trend — in one place, on your phone.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-8 lg:gap-12">
            {APP_SHOTS.map((s) => (
              <figure key={s.src} className="m-0 flex flex-col items-center text-center">
                <Image
                  src={s.src}
                  alt={s.alt}
                  width={402}
                  height={833}
                  className="w-auto"
                  style={{ maxHeight: 560, height: 'auto', filter: 'drop-shadow(0 26px 48px rgba(0,0,0,0.45))' }}
                  sizes="(max-width: 768px) 70vw, 30vw"
                />
                <figcaption className="mt-7">
                  <div style={{ color: C.fg, fontWeight: 700, fontSize: 17, marginBottom: 6 }}>{s.title}</div>
                  <div style={{ color: C.muted, fontSize: 14.5, lineHeight: 1.6, maxWidth: 300 }}>{s.body}</div>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      <OfferBlock />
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
      {/* Legal links, because we are obliged to carry them — plus where to
          actually get the app, which buyers ask about constantly. */}
      <footer className="py-10 px-5 text-center" style={{ fontSize: 12.5, color: C.muted, borderTop: `1px solid ${C.border}` }}>
        <div style={{ marginBottom: 18 }}>
          <div style={{ color: C.fg, fontWeight: 700, fontSize: 13, marginBottom: 10 }}>Get the Meo app</div>
          <div className="flex flex-wrap justify-center gap-x-4 gap-y-2">
            <a href={APP_LINKS.android} target="_blank" rel="noopener noreferrer" style={{ color: 'inherit', textDecoration: 'underline' }}>
              Android — Google Play
            </a>
            <a href={APP_LINKS.ios} target="_blank" rel="noopener noreferrer" style={{ color: 'inherit', textDecoration: 'underline' }}>
              iOS — App Store
            </a>
            <a href={APP_LINKS.web} target="_blank" rel="noopener noreferrer" style={{ color: 'inherit', textDecoration: 'underline' }}>
              Any device — app.meterbolic.com
            </a>
          </div>
          <div style={{ marginTop: 8, fontSize: 12 }}>
            Sign in with the email you buy with and your 6 months of Meo Pro is already on your account.
          </div>
        </div>
        <div style={{ marginBottom: 8 }}>
          <Link href="/terms" style={{ color: 'inherit', marginRight: 16 }}>Terms</Link>
          <Link href="/privacy" style={{ color: 'inherit', marginRight: 16 }}>Privacy</Link>
          <Link href="/cookies" style={{ color: 'inherit' }}>Cookies</Link>
        </div>
        <div>Meterbolic Ltd. Not a diagnostic test — for wellbeing insight, not medical diagnosis.</div>
      </footer>
      <StickyBuyBar />
      <div style={{ height: 92 }} aria-hidden />
    </main>
  );
}
