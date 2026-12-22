// ─────────────────────────────────────────────────────────────────────
// /partners — Migrated from legacy diff/site/public_html/partners.html.
// Original copy preserved verbatim. Legacy CSS, FontAwesome, and Meta
// Pixel scripts dropped — page inherits the master design system via
// the C palette + brand fonts.
// ─────────────────────────────────────────────────────────────────────
import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowLeft, Stethoscope, Activity, Briefcase, Watch, FlaskConical, Mail, ArrowRight, Award, GraduationCap, Microscope, Quote, Sun } from 'lucide-react';
import { C, FONT_SERIF } from '@/lib/design-tokens';
import { Navbar, Footer } from '@/components/MarketingLandingPage';
import { PORTAL_URL } from '@/lib/siteLinks';
import TrustBadge from '@/components/TrustBadge';
import { EOS_PROGRAMME_URL } from '@/lib/programmes';
import { FaqSection } from '@/components/FaqSection';
import { JsonLd } from '@/components/JsonLd';
import { breadcrumbLd, webPageLd } from '@/lib/seo';

const PAGE_TITLE = 'Partner with Meterbolic: clinics, coaches, employers, insurers';
const PAGE_DESCRIPTION =
  'Partner with Meterbolic: at-home metabolic testing and outcome data for clinics, coaches, employers, insurers, wearables and research. Launch partner: Eos.';

export const metadata: Metadata = {
  title: { absolute: PAGE_TITLE },
  description: PAGE_DESCRIPTION,
  alternates: { canonical: '/partners' },
  openGraph: { type: 'website', url: '/partners', siteName: 'Meterbolic', locale: 'en_GB', title: PAGE_TITLE, description: PAGE_DESCRIPTION },
  twitter: { card: 'summary_large_image', title: PAGE_TITLE, description: PAGE_DESCRIPTION },
};

const PARTNERS_FAQ = [
  {
    q: 'Who does Meterbolic partner with?',
    a: 'Doctors and clinics, health coaches and personal trainers, corporate well-being providers, wearable and behaviour-app companies, pharma and insurers, and research organisations. Each gets at-home metabolic testing for the people they support and outcome data they can act on.',
  },
  {
    q: 'What is the Practitioner Portal?',
    a: 'A clinician and coach view of Meo. With a client\u2019s consent you see the same readings, ratios and trends they see, so a consultation starts from months of data rather than one blood draw.',
  },
  {
    q: 'What is Meterbolic\u2019s role, and what is the partner\u2019s?',
    a: 'We supply the testing, the AI interpretation and the trend; you supply the clinical or coaching judgement. Meo is a wellness and monitoring system and does not diagnose, so diagnosis and treatment stay with the practitioner.',
  },
  {
    q: 'Is client data protected?',
    a: 'Meterbolic Health Ltd is an ICO-registered data controller (ZC039400). Our Trust page sets out what we collect, where it lives, what our AI does and does not do with it, and your clients\u2019 rights under UK GDPR.',
  },
  {
    q: 'Who is the launch partner?',
    a: 'Eos Longevity, founded by Dr Arup Sen, delivers the Meo coaching programmes and acts on the metabolic signal Meo surfaces at home.',
  },
  {
    q: 'How do I get started?',
    a: 'Email partner@meterbolic.com or book a call. We will talk through your model and which partnership type fits, then agree terms case by case.',
  },
] as const;

const PARTNER_TYPES = [
  {
    icon: Stethoscope,
    title: 'Doctors & Clinics',
    body: 'Offer patients accessible at-home metabolic testing — detect risk early, not after diagnosis.',
  },
  {
    icon: Activity,
    title: 'Health coaches, PTs',
    body: 'Add outcome-grade data to your coaching — and introduce a new revenue stream.',
  },
  {
    icon: Briefcase,
    title: 'Corporate',
    body: 'Give staff private results — and give HR anonymised metabolic insights that show measurable impact.',
  },
  {
    icon: Watch,
    title: 'Wearables',
    body: 'Combine response testing with CGMs, trackers, or behaviour apps — complete metabolic picture.',
  },
  {
    icon: FlaskConical,
    title: 'Pharma & Insurers',
    body: 'Track real-world response to GLP-1s and metabolic interventions — not just theory.',
  },
  {
    icon: Sun,
    title: 'Eos Longevity',
    body: 'Our launch partner in longevity medicine — consultant-led care that acts on the daily metabolic signal Meo surfaces at home.',
  },
] as const;

export default function PartnersPage() {
  return (
    <main className="min-h-screen" style={{ background: C.bg, color: C.fg }}>
      <JsonLd data={[breadcrumbLd([{ name: 'Partners', path: '/partners' }]), webPageLd('ContactPage', 'Partner with Meterbolic', PAGE_DESCRIPTION, '/partners')]} />
      <Navbar />
      {/* Back to home */}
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
          For Partners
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
          Partner with <span style={{ color: C.primary }}>Meterbolic</span>
        </h1>
      </section>

      {/* Intro */}
      <section className="px-5 sm:px-6 py-12 sm:py-16" style={{ background: C.bgDeep }}>
        <div className="max-w-6xl mx-auto">
          <h2
            className="font-extrabold mb-6 leading-tight"
            style={{ color: C.fg, fontFamily: FONT_SERIF, fontSize: 'clamp(28px, 4vw, 38px)', textWrap: 'balance' }}
          >
            Powering prevention, insight and outcomes — together.
          </h2>
          <div className="space-y-5 text-base sm:text-lg max-w-3xl" style={{ color: C.muted }}>
            <p>
              Whether you&rsquo;re a doctor, clinic, health coach, PT, gym, corporate well-being provider, insurer, wearable tech company, pharma team, or research organisation — Meterbolic enables you to deliver preventative care earlier, generate real-world outcome data, and create new value for the people you support.
            </p>
            <p>
              Our platform combines at-home metabolic testing, advanced AI, and personalised coaching to help people understand and improve their metabolic health in real time.
            </p>
          </div>
        </div>
      </section>

      {/* Why Partner */}
      <section className="px-5 sm:px-6 py-16 sm:py-24">
        <div className="max-w-6xl mx-auto">
          <h2
            className="font-extrabold mb-12 text-center leading-tight"
            style={{ color: C.fg, fontFamily: FONT_SERIF, fontSize: 'clamp(28px, 4vw, 38px)', textWrap: 'balance' }}
          >
            Why partner with <span style={{ color: C.primary }}>Meterbolic?</span>
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {PARTNER_TYPES.map((t) => {
              const Icon = t.icon;
              return (
                <div
                  key={t.title}
                  className="rounded-2xl p-6"
                  style={{ background: C.bgCard, border: `1px solid ${C.border}` }}
                >
                  <div
                    className="w-10 h-10 rounded-xl mb-4 flex items-center justify-center"
                    style={{ background: 'rgba(164,214,94,0.12)', color: C.primary }}
                    aria-hidden
                  >
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="font-bold text-lg mb-2" style={{ color: C.fg }}>{t.title}</h3>
                  <p className="text-sm leading-relaxed" style={{ color: C.muted }}>{t.body}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Partner spotlight — Dr Arup Sen / Eos Longevity. Copy and
          credentials drawn from eos-longevity.pages.dev so nothing is
          fabricated. */}
      <section className="px-5 sm:px-6 py-16 sm:py-24" style={{ background: C.bgDeep }}>
        <div className="max-w-6xl mx-auto">
          <p className="text-xs font-semibold tracking-wide mb-3 text-center" style={{ color: C.pillFg }}>
            Partner spotlight
          </p>
          <h2
            className="font-extrabold mb-3 text-center leading-tight"
            style={{ color: C.fg, fontFamily: FONT_SERIF, fontSize: 'clamp(28px, 4vw, 38px)', textWrap: 'balance' }}
          >
            Dr Arup Sen — <span style={{ color: C.primary }}>Eos Longevity</span>
          </h2>
          <p className="text-center text-base mb-6 max-w-2xl mx-auto" style={{ color: C.muted }}>
            Founder of Eos Longevity and consultant physician specialising in longevity medicine —
            a UK-based personalised health-optimisation service.
          </p>

          {/* Primary CTA into the Eos sales page. Destination is /eos,
              not /a/Eos: /partners is a public, indexable page, and
              /coaching is the canonical, indexable programme page for
              the Eos offer (/eos serves the same page as an alias).
              /a/Eos is the ATTRIBUTED UTM surface and is noindex —
              linking to it from organic copy would attribute organic
              traffic to the affiliate and put a noindex page in the
              crawl graph. The href is read from the registry so a
              future rename cannot leave this button behind.
              Same button treatment as the "Ready to start?" CTA below
              and the site's other primary actions. */}
          <div className="flex justify-center mb-12">
            <Link
              href={EOS_PROGRAMME_URL}
              className="inline-flex items-center gap-2 rounded-xl font-semibold px-5 py-3 text-sm transition-opacity hover:opacity-90"
              style={{ background: C.primary, color: C.primaryFg }}
            >
              See the Eos coaching programmes
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-[1.2fr_1fr] gap-5 items-stretch">
            {/* What he does */}
            <div
              className="rounded-2xl p-7"
              style={{ background: C.bgCard, border: `1px solid ${C.border}` }}
            >
              <h3 className="font-bold text-lg mb-3" style={{ color: C.fg, fontFamily: FONT_SERIF }}>
                What he does
              </h3>
              <div className="space-y-4 text-sm sm:text-base leading-relaxed" style={{ color: C.muted }}>
                <p>
                  Dr Sen founded Eos Longevity to &ldquo;shift medicine from reacting to disease to
                  proactively optimising health and longevity.&rdquo; The practice combines precision
                  diagnostics, personalised interventions and integrative expertise — delivered
                  through consultant-led care, advanced diagnostics and digital health tracking.
                </p>
                <p>
                  His practice sits naturally alongside Meterbolic: where Meo gives people daily
                  visibility of their metabolic signal at home, Eos provides the consultant-level
                  guidance to act on it.
                </p>
              </div>
            </div>

            {/* Pull quote */}
            <div
              className="rounded-2xl p-7 flex flex-col justify-center"
              style={{
                background: `linear-gradient(140deg, ${C.bgCard}, rgba(164,214,94,0.10))`,
                border: `1px solid ${C.primary}`,
              }}
            >
              <Quote className="h-6 w-6 mb-4" style={{ color: C.primary }} aria-hidden />
              <p
                className="text-base sm:text-lg italic leading-relaxed"
                style={{ color: C.fg, fontFamily: FONT_SERIF }}
              >
                &ldquo;Longevity is not simply about living longer — it is about preserving vitality,
                independence, and quality of life for as long as possible.&rdquo;
              </p>
              <p className="text-xs mt-4 font-semibold" style={{ color: C.pillFg }}>
                — Dr Arup Sen, Eos Longevity
              </p>
            </div>
          </div>

          {/* Credentials */}
          <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              {
                icon: Stethoscope,
                title: 'Consultant Physician',
                body: 'Triple accreditation in Geriatric, Stroke & General Internal Medicine.',
              },
              {
                icon: GraduationCap,
                title: 'MRCP · 15+ years',
                body: 'Member of the Royal College of Physicians, with 15+ years of clinical experience.',
              },
              {
                icon: Microscope,
                title: 'Certified Longevity Physician',
                body: 'Trained specifically in longevity medicine and functional health care.',
              },
              {
                icon: Award,
                title: 'BiteLabs HealthTech Fellow',
                body: 'Clinical experience at Cleveland Clinic London, Queen Square & University College Hospital.',
              },
            ].map((c) => {
              const Icon = c.icon;
              return (
                <div
                  key={c.title}
                  className="rounded-2xl p-5"
                  style={{ background: C.bgCard, border: `1px solid ${C.border}` }}
                >
                  <div
                    className="w-10 h-10 rounded-xl mb-3 flex items-center justify-center"
                    style={{ background: 'rgba(164,214,94,0.12)', color: C.primary }}
                    aria-hidden
                  >
                    <Icon className="h-5 w-5" />
                  </div>
                  <h4 className="font-bold text-sm mb-1.5" style={{ color: C.fg }}>{c.title}</h4>
                  <p className="text-xs leading-relaxed" style={{ color: C.muted }}>{c.body}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="px-5 sm:px-6 py-16 sm:py-24" style={{ background: C.bgDeep }}>
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
          <div>
            <h2
              className="font-extrabold mb-4 leading-tight"
              style={{ color: C.fg, fontFamily: FONT_SERIF, fontSize: 'clamp(26px, 3.5vw, 34px)', textWrap: 'balance' }}
            >
              Not sure if your business fits?
            </h2>
            <p className="text-base sm:text-lg" style={{ color: C.muted }}>
              Just ask Meo. Our AI guide can help you identify whether Meterbolic fits your model — and which partnership type suits your goals.
            </p>
          </div>
          <div
            className="rounded-2xl p-7"
            style={{ background: C.bgCard, border: `1px solid ${C.primary}` }}
          >
            <h3 className="font-bold text-xl mb-3" style={{ color: C.fg, fontFamily: FONT_SERIF }}>
              Ready to start?
            </h3>
            <p className="text-sm mb-5" style={{ color: C.muted }}>
              Get in touch if you&rsquo;d like to set up a call or discuss partnership terms with one of our certified metabolic health specialists.
            </p>
            <a
              href="mailto:partner@meterbolic.com"
              className="inline-flex items-center gap-2 rounded-xl font-semibold px-5 py-3 text-sm transition-opacity hover:opacity-90"
              style={{ background: C.primary, color: C.primaryFg }}
            >
              <Mail className="h-4 w-4" />
              partner@meterbolic.com
              <ArrowRight className="h-4 w-4" />
            </a>
            <p className="mt-4 text-xs" style={{ color: C.muted }}>
              Already a partner?{' '}
              <a href={PORTAL_URL} className="font-semibold hover:underline" style={{ color: C.primary }}>
                Open the Practitioner Portal →
              </a>
            </p>
          </div>
        </div>
      </section>

      <FaqSection items={PARTNERS_FAQ} eyebrow="Questions partners ask" />

      {/* Due-diligence surface. A partner puts their reputation and their
          client list behind us, so the ICO credential and the partner
          section of /trust belong on this page, not only in the footer. */}
      <section className="px-5 sm:px-6 pb-16 sm:pb-24">
        <div className="max-w-6xl mx-auto">
          <TrustBadge variant="panel" audience="partner" />
        </div>
      </section>

      <Footer />
    </main>
  );
}
