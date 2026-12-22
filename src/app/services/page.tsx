// ─────────────────────────────────────────────────────────────────────
// /services — what's actually included in a Meo Starter purchase.
// Replaces the previous content (migrated from diff/site) which sold
// 6 generic metabolic-health services that don't correspond to the
// £99 storefront product. Visitors clicking "Services" in the nav
// now see the concrete deliverables that ship with their order.
// ─────────────────────────────────────────────────────────────────────
import type { Metadata } from 'next';
import Link from 'next/link';
import {
  ArrowLeft,
  Activity,
  Brain,
  BookOpen,
  BarChart2,
  RefreshCw,
  Heart,
} from 'lucide-react';
import { C, FONT_SERIF } from '@/lib/design-tokens';
import { Navbar, Footer } from '@/components/MarketingLandingPage';
import { FaqSection } from '@/components/FaqSection';
import { JsonLd } from '@/components/JsonLd';
import { breadcrumbLd, webPageLd } from '@/lib/seo';

const PAGE_TITLE = 'What is included with Meo: meter, AI, manual, score | Meterbolic';
const PAGE_DESCRIPTION =
  'What you get with Meo: a CE-marked home lipid meter, six months of Meo AI, the Thin Book of Fat, a Biological Age Score, a free retest and a 30-day guarantee.';

export const metadata: Metadata = {
  title: { absolute: PAGE_TITLE },
  description: PAGE_DESCRIPTION,
  alternates: { canonical: '/services' },
  openGraph: { type: 'website', url: '/services', siteName: 'Meterbolic', locale: 'en_GB', title: PAGE_TITLE, description: PAGE_DESCRIPTION },
  twitter: { card: 'summary_large_image', title: PAGE_TITLE, description: PAGE_DESCRIPTION },
};

const SERVICES_FAQ = [
  {
    q: 'What is in the box?',
    a: 'The Digital Lipid Meter with 10 test strips, lancets and a carry case, plus digital access to Meo AI and The Thin Book of Fat. Extra strips and other consumables are sold separately in the shop.',
  },
  {
    q: 'How long does Meo AI access last?',
    a: 'Six months are included with the Starter bundle. During that time every reading you log is interpreted, trended and compared with your own baseline, and your Biological Age Score updates with each test.',
  },
  {
    q: 'What is the free retest at month six?',
    a: 'A second reading six months in, so your progress is measured against your baseline rather than guessed. It is the simplest way to see whether what you changed has worked.',
  },
  {
    q: 'What does the 30-day money-back guarantee cover?',
    a: 'A refund on the device if you return it within 30 days. Your statutory cancellation rights under UK consumer law are unaffected by this voluntary guarantee.',
  },
  {
    q: 'Where do I buy Meo?',
    a: 'Kits and strips ship from shop.meterbolic.com. The Meo AI app is free to download on the App Store and Google Play, and the same account works on the web at meo.meterbolic.com.',
  },
  {
    q: 'Is Meo a medical device?',
    a: 'The lipid meter is a CE-marked instrument registered for home use in the UK and EU. Meo as a whole is a wellness and monitoring system: it does not diagnose, treat, cure or prevent any disease. Talk to your GP about your results.',
  },
] as const;

const INCLUDED = [
  {
    icon: Activity,
    title: 'Digital Lipid Meter',
    body:
      'Lab-grade at-home meter cleared for Home Use in the UK & EU. Reads Total Cholesterol, HDL, LDL, Triglycerides, the TC/HDL ratio, and a Kraft-style insulin response from a single finger-prick. Ships with 10 strips, lancets, and a carry case.',
  },
  {
    icon: Brain,
    title: '6 months of Meo AI',
    body:
      'Plain-English interpretation of every reading. Compares to your own baseline, surfaces patterns across sleep / diet / travel logs, flags drift before it becomes a trend. The piece that turns numbers into next steps.',
  },
  {
    icon: BookOpen,
    title: 'The Thin Book of Fat (digital)',
    body:
      "Marina Young’s action manual — the source Meo AI references when it talks to you. Ask the author your questions directly through Meo; answers come back in chat. Yours to keep.",
  },
  {
    icon: BarChart2,
    title: 'Biological Age Score + Target',
    body:
      "Calculated from your fasting lipid panel + your age, sex, weight, height and waist. Also surfaces a Kraft Deep Fat Score in kg. Both update with every reading; your Target Score is set alongside so the direction of travel is always visible.",
  },
  {
    icon: RefreshCw,
    title: 'Free retest at month 6',
    body:
      'A second fasting reading at month six to measure progress against your baseline. Personalised report with findings and lifestyle recommendations.',
  },
  {
    icon: Heart,
    title: '30-day money-back guarantee',
    body:
      "Use Meo for 30 days. If the system isn’t for you, send the device back for a full refund on the device, no questions asked. Statutory rights within 14 days are unaffected by this voluntary guarantee.",
  },
] as const;

export default function ServicesPage() {
  return (
    <main className="min-h-screen flex flex-col" style={{ background: C.bg, color: C.fg }}>
      <JsonLd data={[breadcrumbLd([{ name: 'What you get', path: '/services' }]), webPageLd('WebPage', 'What is included with Meo', PAGE_DESCRIPTION, '/services')]} />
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
          What you get with Meo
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
          Everything in the <span style={{ color: C.primary }}>Meo Starter</span>.
        </h1>
        <p className="text-base sm:text-lg max-w-2xl mx-auto" style={{ color: C.muted }}>
          One bundle, one price. The hardware, the AI, the action manual, and the score — six months of weekly metabolic visibility.
        </p>
      </section>

      {/* Six included items */}
      <section className="px-5 sm:px-6 py-16 sm:py-24" style={{ background: C.bgDeep }}>
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {INCLUDED.map((it) => {
              const Icon = it.icon;
              return (
                <div
                  key={it.title}
                  className="rounded-2xl p-7"
                  style={{ background: C.bgCard, border: `1px solid ${C.border}` }}
                >
                  <div
                    className="w-11 h-11 rounded-xl mb-4 flex items-center justify-center"
                    style={{ background: 'rgba(164,214,94,0.12)', color: C.primary }}
                    aria-hidden
                  >
                    <Icon className="h-5 w-5" />
                  </div>
                  <h2 className="font-bold text-lg mb-3" style={{ color: C.fg, fontFamily: FONT_SERIF }}>
                    {it.title}
                  </h2>
                  <p className="text-sm leading-relaxed" style={{ color: C.muted }}>
                    {it.body}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <FaqSection items={SERVICES_FAQ} eyebrow="Questions people ask" />

      {/* Closing CTA removed 2026-12-02: purchasing lives on shop.meterbolic.com (linked from the nav and footer). */}

      <Footer />
    </main>
  );
}
