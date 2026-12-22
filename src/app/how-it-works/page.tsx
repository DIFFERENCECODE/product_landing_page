// ─────────────────────────────────────────────────────────────────────
// /how-it-works — focused walkthrough of how Meo specifically works.
// Replaces the previous content (migrated from diff/site) which sold
// generic "6 metabolic-health services" (CGM, nutrition, coaching,
// lab analysis, supplements, lifestyle) — none of which is what
// shop.meterbolic.com actually sells. Visitors clicking "How it works"
// in the nav now learn the actual Meo loop: meter → AI → BAS score.
// ─────────────────────────────────────────────────────────────────────
import type { Metadata } from 'next';
import Link from 'next/link';
import {
  ArrowLeft,
  Activity,
  Brain,
  BarChart2,
  Quote,
  Check,
} from 'lucide-react';
import { C, FONT_SERIF } from '@/lib/design-tokens';
import { Navbar, Footer } from '@/components/MarketingLandingPage';
import { FaqSection } from '@/components/FaqSection';
import { JsonLd } from '@/components/JsonLd';
import { breadcrumbLd, webPageLd } from '@/lib/seo';

const PAGE_TITLE = 'How Meo works: test at home, AI reads it, track the trend | Meterbolic';
const PAGE_DESCRIPTION =
  'How Meo works: test insulin response, glucose and lipids at home, Meo AI explains each reading in plain English, and a Biological Age Score tracks the trend.';

export const metadata: Metadata = {
  title: { absolute: PAGE_TITLE },
  description: PAGE_DESCRIPTION,
  alternates: { canonical: '/how-it-works' },
  openGraph: { type: 'website', url: '/how-it-works', siteName: 'Meterbolic', locale: 'en_GB', title: PAGE_TITLE, description: PAGE_DESCRIPTION },
  twitter: { card: 'summary_large_image', title: PAGE_TITLE, description: PAGE_DESCRIPTION },
};

const HIW_FAQ = [
  {
    q: 'Do I need to fast before a Meo reading?',
    a: 'No. European guidance accepts non-fasting lipid profiles for most purposes. What matters is consistency: take readings at the same time of day under the same conditions, so the trend reflects you and not your lunch.',
  },
  {
    q: 'How accurate is the home lipid meter?',
    a: 'The meter is CE-marked and registered for home use in the UK and EU. Any single reading carries some variance, which is why Meo is built around repeated readings: per-reading noise washes out and the trend becomes clear.',
  },
  {
    q: 'What is the Biological Age Score?',
    a: 'A composite wellness score derived from your lipid panel together with your age, sex, weight, height and waist. It is not a diagnosis; it is a way to see whether your numbers are moving in the right direction over weeks and months.',
  },
  {
    q: 'Does Meo diagnose anything?',
    a: 'No. Meo measures and interprets; it does not diagnose, treat or prevent any condition. If a reading looks concerning, Meo says so plainly and points you to your GP or clinician, who remain responsible for diagnosis and treatment.',
  },
  {
    q: 'How often should I test?',
    a: 'Weekly works well for most people. Six matched readings are the shortest window that counts as a trend, so give it six weeks before judging a change.',
  },
  {
    q: 'Which app do I use?',
    a: 'Meo runs on the web at meo.meterbolic.com and as the Meo AI app on iPhone and Android. Readings, trends and the AI assistant are the same wherever you sign in, and a clinician you choose can follow along in the Practitioner Portal.',
  },
] as const;

const STEPS = [
  {
    n: 1,
    icon: Activity,
    title: 'Test at home',
    body:
      'Test at home with the tool that fits the question. A finger-prick onto a strip reads Total Cholesterol, HDL, LDL, Triglycerides and the TC/HDL ratio in three minutes. A continuous sensor follows glucose, and the KRAFT Test maps your insulin response.',
  },
  {
    n: 2,
    icon: Brain,
    title: 'AI explains the reading',
    body:
      'Meo AI takes the raw numbers and translates them into plain English — what each value means against YOUR baseline (not a population average), how it compares to your last 30 days, and whether anything in your sleep / travel / diet logs correlates with the move.',
  },
  {
    n: 3,
    icon: BarChart2,
    title: 'Your scores update',
    body:
      'Every reading recalculates your Biological Age Score and KRAFT Deep Fat Score. You watch them drift toward (or away from) your Target Score over weeks and months — not years between annual blood draws.',
  },
] as const;

const MARKERS = [
  { abbr: 'Insulin', label: 'The KRAFT curve — how hard your insulin is working' },
  { abbr: 'Glucose', label: 'Finger-prick or continuous sensor readings' },
  { abbr: 'Lipids', label: 'Total, HDL and LDL cholesterol, and Triglycerides' },
  { abbr: 'TG:HDL', label: 'Insulin-resistance marker from the lipid panel' },
  { abbr: 'Body', label: 'Waist, weight and a visceral fat estimate' },
  { abbr: 'BAS', label: 'Biological Age Score — your composite metric' },
] as const;

const WHY = [
  {
    title: 'Daily visibility, not yearly',
    body:
      "An annual blood test gives you one snapshot per year — 364 days of metabolic drift between readings. Meo runs as often as you want, so the trend is visible early, not after a diagnosis.",
  },
  {
    title: 'Your baseline, not the median',
    body:
      "A standard panel benchmarks you against the median 50-year-old. Meo benchmarks every reading against YOUR own previous readings — what’s normal for you, what’s not.",
  },
  {
    title: 'Pattern detection across context',
    body:
      'Meo AI cross-references your trends with anything else you log — sleep, steps, diet, travel, stress. It flags when LDL drifts in step with a sleep collapse or a restaurant-heavy week, before either reading looks alarming on its own.',
  },
] as const;

export default function HowItWorksPage() {
  return (
    <main className="min-h-screen flex flex-col" style={{ background: C.bg, color: C.fg }}>
      <JsonLd data={[breadcrumbLd([{ name: 'How it works', path: '/how-it-works' }]), webPageLd('WebPage', 'How Meo works', PAGE_DESCRIPTION, '/how-it-works')]} />
      <Navbar />
      <div className="px-5 sm:px-6 pt-20">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-sm hover:underline"
          style={{ color: C.muted }}
        >
          <ArrowLeft className="h-4 w-4" />
          Back to home
        </Link>
      </div>

      {/* Hero */}
      <section className="px-5 sm:px-6 pt-4 sm:pt-6 pb-8 text-center">
        <p className="text-xs font-semibold tracking-wide mb-4" style={{ color: C.pillFg }}>
          How Meo works
        </p>
        <h1
          className="font-extrabold mb-5 leading-tight max-w-3xl mx-auto"
          style={{
            color: C.fg,
            fontFamily: FONT_SERIF,
            fontSize: 'clamp(36px, 6vw, 60px)',
            textWrap: 'balance',
          }}
        >
          A finger-prick. <span style={{ color: C.primary }}>AI interpretation.</span> A score that tracks over time.
        </h1>
        <p className="text-base sm:text-lg max-w-2xl mx-auto" style={{ color: C.muted }}>
          Meo is an at-home metabolic testing system: a finger-prick reading, an AI that explains it in
          plain English, and a score that tracks the trend. We measure and interpret; your GP or
          clinician diagnoses. Here is the full loop, end to end.
        </p>
      </section>

      {/* 3-step process */}
      <section className="px-5 sm:px-6 py-16 sm:py-24" style={{ background: C.bgDeep }}>
        <div className="max-w-6xl mx-auto">
          <p className="text-xs font-semibold tracking-wide mb-3 text-center" style={{ color: C.pillFg }}>
            The 3-step loop
          </p>
          <h2
            className="font-extrabold mb-12 text-center leading-tight"
            style={{ color: C.fg, fontFamily: FONT_SERIF, fontSize: 'clamp(28px, 4vw, 38px)', textWrap: 'balance' }}
          >
            Test → <span style={{ color: C.primary }}>interpret</span> → track.
          </h2>
          <div className="space-y-5">
            {STEPS.map((s) => {
              const Icon = s.icon;
              return (
                <div
                  key={s.n}
                  className="rounded-2xl p-7"
                  style={{ background: C.bgCard, border: `1px solid ${C.border}` }}
                >
                  <div className="flex items-center gap-4 mb-4">
                    <div
                      className="w-12 h-12 rounded-xl flex items-center justify-center font-bold text-xl shrink-0"
                      style={{ background: C.primary, color: C.primaryFg }}
                      aria-hidden
                    >
                      {s.n}
                    </div>
                    <h3 className="font-bold text-xl" style={{ color: C.fg, fontFamily: FONT_SERIF }}>
                      {s.title}
                    </h3>
                    <Icon className="h-5 w-5 ml-auto shrink-0" style={{ color: C.primary }} aria-hidden />
                  </div>
                  <p className="text-sm sm:text-base leading-relaxed" style={{ color: C.muted }}>
                    {s.body}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* What Meo measures */}
      <section className="px-5 sm:px-6 py-16 sm:py-24">
        <div className="max-w-6xl mx-auto">
          <p className="text-xs font-semibold tracking-wide mb-3 text-center" style={{ color: C.pillFg }}>
            One drop of blood
          </p>
          <h2
            className="font-extrabold mb-3 text-center leading-tight"
            style={{ color: C.fg, fontFamily: FONT_SERIF, fontSize: 'clamp(28px, 4vw, 38px)', textWrap: 'balance' }}
          >
            What Meo reads.
          </h2>
          <p className="text-center text-base mb-12 max-w-2xl mx-auto" style={{ color: C.muted }}>
            Every test you log gives Meo more signal to update your full metabolic picture.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {MARKERS.map((m) => (
              <div
                key={m.abbr}
                className="rounded-2xl p-5 flex items-start gap-3"
                style={{ background: C.bgCard, border: `1px solid ${C.border}` }}
              >
                <div
                  className="px-2.5 py-1 rounded-md text-xs font-bold tracking-wide shrink-0"
                  style={{ background: C.pill, color: C.pillFg }}
                >
                  {m.abbr}
                </div>
                <p className="text-sm leading-relaxed" style={{ color: C.muted }}>
                  {m.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why this beats annual blood draws */}
      <section className="px-5 sm:px-6 py-16 sm:py-24" style={{ background: C.bgDeep }}>
        <div className="max-w-6xl mx-auto">
          <p className="text-xs font-semibold tracking-wide mb-3 text-center" style={{ color: C.pillFg }}>
            Why this matters
          </p>
          <h2
            className="font-extrabold mb-12 text-center leading-tight"
            style={{ color: C.fg, fontFamily: FONT_SERIF, fontSize: 'clamp(28px, 4vw, 38px)', textWrap: 'balance' }}
          >
            What an annual blood draw <span style={{ color: C.primary }}>can&rsquo;t do</span>.
          </h2>
          <div className="space-y-5">
            {WHY.map((w) => (
              <div
                key={w.title}
                className="rounded-2xl p-6 flex items-start gap-4"
                style={{ background: C.bgCard, border: `1px solid ${C.border}` }}
              >
                <Check className="h-5 w-5 mt-1 shrink-0" style={{ color: C.primary }} aria-hidden />
                <div>
                  <h3 className="font-bold text-lg mb-2" style={{ color: C.fg, fontFamily: FONT_SERIF }}>
                    {w.title}
                  </h3>
                  <p className="text-sm sm:text-base leading-relaxed" style={{ color: C.muted }}>
                    {w.body}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Voice from the beta */}
      <section className="px-5 sm:px-6 py-16 sm:py-24">
        <div className="max-w-3xl mx-auto text-center">
          <Quote className="h-6 w-6 mx-auto mb-5" style={{ color: C.primary }} aria-hidden />
          <p className="text-lg sm:text-xl italic mb-4 leading-relaxed" style={{ color: C.fg, fontFamily: FONT_SERIF }}>
            &ldquo;My ratios have improved for 11 weeks straight. It&rsquo;s not the device — it&rsquo;s finally seeing what I&rsquo;m doing.&rdquo;
          </p>
          <p className="text-sm font-semibold" style={{ color: C.pillFg }}>
            — Marcus T., Manchester (beta tester)
          </p>
        </div>
      </section>

      <FaqSection items={HIW_FAQ} eyebrow="Questions people ask" />

      {/* Closing CTA removed 2026-12-02: purchasing lives on shop.meterbolic.com (linked from the nav and footer). */}

      <Footer />
    </main>
  );
}
