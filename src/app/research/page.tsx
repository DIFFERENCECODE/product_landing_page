// /research — Meterbolic Research: the contracting side of the business.
// Copy follows the founder brief (2026-12-05); keep claims to what it says.
import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowLeft, ArrowRight, Activity, Brain, Building2, FlaskConical, Layers, Mail, Tag, Users, Wrench } from 'lucide-react';
import { C, FONT_SERIF } from '@/lib/design-tokens';
import { Navbar, Footer } from '@/components/MarketingLandingPage';
import { JsonLd } from '@/components/JsonLd';
import { breadcrumbLd } from '@/lib/seo';

const PAGE_TITLE = 'Meterbolic Research: inference for human health';
const PAGE_DESCRIPTION =
  'Meterbolic Research works with industry and government projects to advance human health: physiological tracking systems, inference-driven analysis of health data, white-label products and bespoke engineering.';
const CONTACT = 'mailto:partner@meterbolic.com?subject=Meterbolic%20Research%20enquiry';

export const metadata: Metadata = {
  title: { absolute: PAGE_TITLE },
  description: PAGE_DESCRIPTION,
  alternates: { canonical: '/research' },
  openGraph: { type: 'website', url: '/research', title: PAGE_TITLE, description: PAGE_DESCRIPTION },
};

const card = { background: C.bgCard, border: `1px solid ${C.border}` } as const;
const h2 = { color: C.fg, fontFamily: FONT_SERIF, fontSize: 'clamp(28px, 4vw, 38px)', textWrap: 'balance' } as const;

const PILLARS = [
  {
    icon: Building2,
    title: 'Research with industry and government',
    body:
      'We work with large industrial companies and on government projects to advance human health, applying current science, mathematics and inference to everyday health problems.',
  },
  {
    icon: Activity,
    title: 'Physiological tracking systems',
    body:
      'We deliver new ways to measure the body: first-to-market continuous monitoring devices, at-home hormone measurements with an immediate reading, and phone software that accurately measures and tracks body shape.',
  },
  {
    icon: Brain,
    title: 'Inference from any source',
    body:
      'Our largest impact is in processing information from arbitrary sources with inference-driven mathematical techniques, resolving insights that were not available before.',
  },
] as const;

const TRACKING = [
  { title: 'Continuous monitoring devices', body: 'Wearable sensors that record around the clock, brought to market early.' },
  { title: 'At-home hormone measurement', body: 'A reading at home, straight away, without a laboratory visit.' },
  { title: 'Body shape from a phone', body: 'Software that measures and tracks body shape accurately, with no extra hardware.' },
] as const;

const FLOW = [
  { n: 1, title: 'Collect', body: 'Devices, lab reports, wearables and self-reported context, in whatever form they arrive.' },
  { n: 2, title: 'Infer', body: 'Inference-driven mathematics turns mixed, incomplete data into a coherent picture of the individual.' },
  { n: 3, title: 'Resolve', body: 'Insights that single measurements cannot show, for one person or a whole population.' },
  { n: 4, title: 'Engage', body: 'Those insights direct lifestyle behaviour through expert professionals and digital therapy together.' },
] as const;

const OFFERS = [
  {
    icon: Layers,
    title: 'Our own solutions',
    body: 'Meterbolic develops and runs its own products, including Meo, built on the same research.',
    href: '/how-it-works',
    cta: 'See how Meo works',
  },
  {
    icon: Tag,
    title: 'White labelling',
    body: 'Our devices, software and analysis offered to industry under your own brand.',
    href: '/partners',
    cta: 'See the partner offer',
  },
  {
    icon: Wrench,
    title: 'Bespoke engineering',
    body: 'The techniques and capability we have built in house, applied to a solution engineered for you.',
    href: CONTACT,
    cta: 'Discuss a project',
  },
] as const;

export default function ResearchPage() {
  return (
    <main className="min-h-screen flex flex-col" style={{ background: C.bg, color: C.fg }}>
      <JsonLd data={breadcrumbLd([{ name: 'Research', path: '/research' }])} />
      <Navbar />

      {/* Hero */}
      <section className="px-5 sm:px-6 pt-24 sm:pt-28 pb-16 sm:pb-20">
        <div className="max-w-6xl mx-auto">
          <Link href="/" className="inline-flex items-center gap-2 text-sm hover:underline mb-8" style={{ color: C.muted }}>
            <ArrowLeft className="h-4 w-4" />
            Back to home
          </Link>
          <p className="text-xs font-semibold tracking-wide mb-4 flex items-center gap-2" style={{ color: C.pillFg }}>
            <FlaskConical className="h-4 w-4" aria-hidden /> Meterbolic Research
          </p>
          <h1
            className="font-extrabold mb-6 leading-[1.08] max-w-4xl"
            style={{ color: C.fg, fontFamily: FONT_SERIF, fontSize: 'clamp(36px, 6vw, 64px)', textWrap: 'balance' }}
          >
            Science, mathematics and inference, applied to <span style={{ color: C.primary }}>human health</span>.
          </h1>
          <p className="text-base sm:text-lg max-w-3xl mb-8" style={{ color: C.muted }}>
            Meterbolic Research works with large industrial companies and on government projects to advance human
            health. We apply the latest scientific, mathematical and inference methods to the everyday problem of
            health, to improve quality of life and lifespan for individuals and populations.
          </p>
          <div className="flex flex-wrap items-center gap-3">
            <a
              href={CONTACT}
              className="inline-flex items-center justify-center gap-2 rounded-xl font-semibold px-8 py-4 text-base transition-opacity hover:opacity-90"
              style={{ background: C.primary, color: C.primaryFg }}
            >
              <Mail className="h-4 w-4" /> Talk to the research team
            </a>
            <a href="#work-with-us" className="text-sm hover:underline" style={{ color: C.muted }}>
              Ways to work with us
            </a>
          </div>
        </div>
      </section>

      {/* Pillars */}
      <section className="px-5 sm:px-6 py-16 sm:py-24" style={{ background: C.bgDeep }}>
        <div className="max-w-6xl mx-auto">
          <h2 className="font-bold mb-10 leading-tight" style={h2}>What we do.</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {PILLARS.map((p) => {
              const Icon = p.icon;
              return (
                <div key={p.title} className="rounded-2xl p-7" style={card}>
                  <div className="w-11 h-11 rounded-xl flex items-center justify-center mb-5" style={{ background: C.pill, color: C.primary }}>
                    <Icon className="h-5 w-5" aria-hidden />
                  </div>
                  <h3 className="font-bold text-xl mb-2" style={{ color: C.fg, fontFamily: FONT_SERIF }}>{p.title}</h3>
                  <p className="text-sm leading-relaxed" style={{ color: C.muted }}>{p.body}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Tracking systems */}
      <section className="px-5 sm:px-6 py-16 sm:py-24">
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-[1fr_1.2fr] gap-10 lg:gap-14 items-start">
          <div>
            <p className="text-xs font-semibold tracking-wide mb-3" style={{ color: C.pillFg }}>Measurement</p>
            <h2 className="font-bold mb-5 leading-tight" style={h2}>A pioneer in physiological tracking.</h2>
            <p className="text-base sm:text-lg mb-6" style={{ color: C.muted }}>
              New measurements reach people through physical devices and through software. We build and deliver both.
            </p>
            <div className="flex flex-wrap gap-x-5 gap-y-2 text-sm">
              <Link href="/products/cgm" className="inline-flex items-center gap-1.5 font-semibold hover:underline" style={{ color: C.primary }}>
                Continuous glucose <ArrowRight className="h-4 w-4" aria-hidden />
              </Link>
              <Link href="/products/clm" className="inline-flex items-center gap-1.5 font-semibold hover:underline" style={{ color: C.primary }}>
                Continuous lactate <ArrowRight className="h-4 w-4" aria-hidden />
              </Link>
            </div>
          </div>
          <div className="space-y-4">
            {TRACKING.map((t) => (
              <div key={t.title} className="rounded-2xl p-6" style={card}>
                <h3 className="font-bold text-lg mb-1.5" style={{ color: C.fg, fontFamily: FONT_SERIF }}>{t.title}</h3>
                <p className="text-sm leading-relaxed" style={{ color: C.muted }}>{t.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Inference flow */}
      <section className="px-5 sm:px-6 py-16 sm:py-24" style={{ background: C.bgDeep }}>
        <div className="max-w-6xl mx-auto">
          <p className="text-xs font-semibold tracking-wide mb-3" style={{ color: C.pillFg }}>Where the impact is</p>
          <h2 className="font-bold mb-4 leading-tight" style={h2}>From arbitrary data to insight, and from insight to behaviour.</h2>
          <p className="text-base sm:text-lg max-w-3xl mb-10" style={{ color: C.muted }}>
            The biggest impact of our research is in how information is processed. Inference-driven mathematical
            techniques resolve insights that were not previously available, and those insights are used to engage
            people and direct lifestyle behaviour.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {FLOW.map((s) => (
              <div key={s.title} className="rounded-2xl p-6" style={card}>
                <div className="w-10 h-10 rounded-xl flex items-center justify-center font-bold mb-4" style={{ background: C.primary, color: C.primaryFg }}>
                  {s.n}
                </div>
                <h3 className="font-bold text-lg mb-1.5" style={{ color: C.fg, fontFamily: FONT_SERIF }}>{s.title}</h3>
                <p className="text-sm leading-relaxed" style={{ color: C.muted }}>{s.body}</p>
              </div>
            ))}
          </div>
          <div className="rounded-2xl p-6 sm:p-7 mt-5 flex items-start gap-4" style={card}>
            <div className="w-11 h-11 rounded-xl flex items-center justify-center shrink-0" style={{ background: C.pill, color: C.primary }}>
              <Users className="h-5 w-5" aria-hidden />
            </div>
            <p className="text-sm sm:text-base leading-relaxed" style={{ color: C.muted }}>
              <strong style={{ color: C.fg }}>Expert professionals and digital therapy, together.</strong> Insight alone
              changes little. We pair it with qualified professionals and digital support so that people act on it.
            </p>
          </div>
        </div>
      </section>

      {/* Ways to work with us */}
      <section id="work-with-us" className="scroll-mt-24 px-5 sm:px-6 py-16 sm:py-24">
        <div className="max-w-6xl mx-auto">
          <p className="text-xs font-semibold tracking-wide mb-3" style={{ color: C.pillFg }}>Working with us</p>
          <h2 className="font-bold mb-10 leading-tight" style={h2}>Three ways to use what we build.</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {OFFERS.map((o) => {
              const Icon = o.icon;
              const inner = (
                <>
                  <div className="w-11 h-11 rounded-xl flex items-center justify-center mb-5" style={{ background: C.pill, color: C.primary }}>
                    <Icon className="h-5 w-5" aria-hidden />
                  </div>
                  <h3 className="font-bold text-xl mb-2" style={{ color: C.fg, fontFamily: FONT_SERIF }}>{o.title}</h3>
                  <p className="text-sm leading-relaxed mb-5 flex-1" style={{ color: C.muted }}>{o.body}</p>
                  <span className="inline-flex items-center gap-1.5 text-sm font-semibold" style={{ color: C.primary }}>
                    {o.cta} <ArrowRight className="h-4 w-4" aria-hidden />
                  </span>
                </>
              );
              const cls = 'rounded-2xl p-7 flex flex-col transition-colors hover:bg-white/5';
              return o.href.startsWith('/') ? (
                <Link key={o.title} href={o.href} className={cls} style={card}>{inner}</Link>
              ) : (
                <a key={o.title} href={o.href} className={cls} style={card}>{inner}</a>
              );
            })}
          </div>
        </div>
      </section>

      {/* Contact */}
      <section className="px-5 sm:px-6 py-16 sm:py-24" style={{ background: C.bgDeep }}>
        <div className="max-w-6xl mx-auto rounded-2xl p-8 sm:p-10 flex flex-col md:flex-row md:items-center md:justify-between gap-6" style={{ ...card, border: `1px solid ${C.primary}` }}>
          <div>
            <h2 className="font-bold leading-tight mb-2" style={{ ...h2, fontSize: 'clamp(24px, 3vw, 32px)' }}>Have a problem worth measuring?</h2>
            <p className="text-sm sm:text-base" style={{ color: C.muted }}>
              Tell us what you are trying to resolve. We will say plainly whether our methods fit.
            </p>
          </div>
          <a
            href={CONTACT}
            className="inline-flex items-center justify-center gap-2 rounded-xl font-semibold px-8 py-4 text-base transition-opacity hover:opacity-90 shrink-0"
            style={{ background: C.primary, color: C.primaryFg }}
          >
            <Mail className="h-4 w-4" /> partner@meterbolic.com
          </a>
        </div>
      </section>

      <Footer />
    </main>
  );
}
