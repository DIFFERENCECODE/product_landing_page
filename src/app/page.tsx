// / — Meterbolic parent-brand homepage (Dec 2026 repositioning).
// Section order and draft copy follow the website blueprint v1.0:
// hero → credibility → solutions → development → white label → clinical
// automation → who we help → our technology → science & team →
// partnerships → trust → process → FAQ → final CTA.
// The consumer (Meo) landing page lives at /personal-health.
import type { Metadata } from 'next';
import Link from 'next/link';
import {
  ArrowRight, Activity, Brain, Building2, ClipboardList, Cpu, FlaskConical, HeartPulse, Layers,
  Quote, ShieldCheck, Smartphone, Stethoscope, Tag, Users, Workflow,
} from 'lucide-react';
import { C, FONT_SERIF } from '@/lib/design-tokens';
import { Navbar, Footer } from '@/components/MarketingLandingPage';
import { NewsletterSection } from '@/components/NewsletterForm';
import { FaqSection } from '@/components/FaqSection';
import { AFFILIATES } from '@/lib/affiliates';
import { SHOP_URL } from '@/lib/siteLinks';
import { enquiry } from '@/lib/b2bPages';

const LAUNCH_PARTNER = AFFILIATES.Eos.practitioner;

const PAGE_TITLE = 'Meterbolic | Healthcare Technology & Development Partner';
const PAGE_DESCRIPTION =
  'Meterbolic partners with healthcare organisations to develop medical software, clinical automation, AI and white-label CGM, CLM and metabolic health platforms.';

export const metadata: Metadata = {
  title: { absolute: PAGE_TITLE },
  description: PAGE_DESCRIPTION,
  alternates: { canonical: '/', types: { 'application/rss+xml': '/blog/feed.xml' } },
  openGraph: { type: 'website', url: '/', siteName: 'Meterbolic', locale: 'en_GB', title: PAGE_TITLE, description: PAGE_DESCRIPTION },
  twitter: { card: 'summary_large_image', title: PAGE_TITLE, description: PAGE_DESCRIPTION },
};

const card = { background: C.bgCard, border: `1px solid ${C.border}` } as const;
const h2 = { color: C.fg, fontFamily: FONT_SERIF, fontSize: 'clamp(28px, 4vw, 40px)', textWrap: 'balance' } as const;
const DISCUSS = 'Discuss options';

const CREDIBILITY = [
  { icon: Stethoscope, title: 'Clinical understanding', body: 'Scientific advisors and a clinical collaboration with Eos Longevity.' },
  { icon: Cpu, title: 'Engineering expertise', body: 'Meo AI on web, iPhone and Android, and the Meo Care practitioner platform.' },
  { icon: Activity, title: 'Connected innovation', body: 'At-home testing, connected devices and the KRAFT Test.' },
];

const SOLUTIONS = [
  { icon: Workflow, title: 'Clinical automation', body: 'Connect onboarding, monitoring, reporting and follow-up.', href: '/solutions/clinical-automation', cta: 'Explore practice solutions' },
  { icon: Layers, title: 'Custom development', body: 'Build purpose-designed digital health platforms, companion apps and integrations.', href: '/development', cta: 'Development services' },
  { icon: Tag, title: 'White-label platforms', body: 'Launch a branded connected health experience using a tailored technology foundation.', href: '/white-label', cta: 'White label' },
  { icon: Brain, title: 'AI & health intelligence', body: 'Turn complex data into accessible insights and reviewable workflows.', href: '/solutions/healthcare-ai', cta: 'Healthcare AI' },
];

const DEV_BLOCKS = [
  { title: 'Product discovery & architecture', href: '/development#process' },
  { title: 'Clinical software and mobile apps', href: '/development#medical-software' },
  { title: 'AI and data engineering', href: '/development#ai-data' },
  { title: 'Medical device connectivity', href: '/development#device-integration' },
  { title: 'Integration and secure infrastructure', href: '/development#interoperability' },
  { title: 'Deployment and support', href: '/development#process' },
];

const WHITE_LABEL = [
  { title: 'CGM', body: 'Continuous Glucose Monitor applications with glucose trend visualisation, compatible sensor connectivity and user-facing insights.', href: '/white-label/cgm' },
  { title: 'CLM', body: 'Continuous Lactate Meter applications for lactate trends and performance or other validated use cases, depending on intended use.', href: '/white-label/clm' },
  { title: 'Metabolic health', body: 'A branded experience for multiple biomarkers, health history, trends and AI-supported information.', href: '/white-label/metabolic-health' },
  { title: 'Practitioner portal', body: 'Configurable patient onboarding, review dashboards and reports, building on the Meo Care model.', href: '/white-label/practitioner' },
];

const JOURNEY = ['Invite', 'Consent', 'Assessment', 'Data capture', 'Practitioner review', 'Report & follow-up'];

const AUDIENCES = [
  { icon: Stethoscope, title: 'Clinics & practitioners', href: '/solutions/clinical-automation' },
  { icon: Smartphone, title: 'Health startups', href: '/development' },
  { icon: Cpu, title: 'Device manufacturers', href: '/solutions/connected-health' },
  { icon: Building2, title: 'Enterprise partners', href: '/solutions/enterprise' },
  { icon: HeartPulse, title: 'Coaches & performance teams', href: '/white-label' },
  { icon: FlaskConical, title: 'Pharma, insurers & researchers', href: '/research' },
];

const PRODUCTS = [
  { title: 'Meo AI', body: 'Your metabolic readings, explained in plain English.', href: '/app' },
  { title: 'Meo Care', body: 'Meo inside a practice: onboarding, dashboard, reports.', href: '/personal-health#meo-care' },
  { title: 'Digital Lipid Meter', body: 'A finger-prick lipid panel at home.', href: '/products/lipid-meter' },
  { title: 'KRAFT Test', body: 'Your insulin response, measured.', href: '/kraft-test' },
  { title: 'Coaching', body: 'Metabolic coaching programmes with Eos Longevity.', href: '/coaching' },
];

const PROCESS = ['Discover', 'Design', 'Develop', 'Validate', 'Deploy & support'];

const FAQ = [
  { q: 'What can you build?', a: 'Patient and practitioner applications, clinical platforms, device companion apps, data and AI features, and the integrations between them. The scope is agreed in discovery.' },
  { q: 'Can I use my own brand?', a: 'Yes. White-label work is configured with your logo, palette and terminology, and your own domain and app listings can be scoped.' },
  { q: 'Which devices are supported?', a: 'It depends on the device maker’s API or SDK and its data licence. We confirm compatibility for your chosen device during discovery rather than publish a general list.' },
  { q: 'How do you handle data?', a: 'We identify the relevant obligations, data roles and technical controls for each deployment during discovery. Our published commitments for Meo are on the Trust page.' },
  { q: 'How do we start?', a: 'Send a short enquiry describing what you want to achieve. It goes to the partnerships team, who will arrange a discovery conversation.' },
] as const;

function Head({ eyebrow, title, body, center = false }: { eyebrow?: string; title: string; body?: string; center?: boolean }) {
  return (
    <div className={`mb-10 ${center ? 'text-center' : ''}`}>
      {eyebrow && <p className="text-xs font-semibold tracking-widest uppercase mb-3" style={{ color: C.pillFg }}>{eyebrow}</p>}
      <h2 className="font-bold leading-tight" style={h2}>{title}</h2>
      {body && <p className={`text-base sm:text-lg mt-4 max-w-3xl ${center ? 'mx-auto' : ''}`} style={{ color: C.muted }}>{body}</p>}
    </div>
  );
}

function Cta({ href, children, ghost = false }: { href: string; children: React.ReactNode; ghost?: boolean }) {
  return (
    <Link
      href={href}
      className="inline-flex items-center justify-center gap-2 rounded-xl font-semibold px-7 py-3.5 text-base transition-opacity hover:opacity-90"
      style={ghost ? { color: C.fg, border: `1px solid ${C.borderInteractive}` } : { background: C.primary, color: C.primaryFg }}
    >
      {children} <ArrowRight className="h-4 w-4" />
    </Link>
  );
}

export default function HomePage() {
  return (
    <main className="min-h-screen flex flex-col" style={{ background: C.bg, color: C.fg }}>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100] focus:px-4 focus:py-2 focus:rounded-lg focus:font-semibold focus:text-sm"
        style={{ background: C.primary, color: C.primaryFg }}
      >
        Skip to main content
      </a>
      <Navbar />

      <div id="main-content" tabIndex={-1} className="outline-none">
        {/* 01 HERO */}
        <section className="relative min-h-[88vh] flex flex-col justify-center px-5 sm:px-6 py-28 overflow-hidden">
          <video aria-hidden autoPlay loop muted playsInline className="pointer-events-none absolute inset-0 w-full h-full object-cover" src="/liquid-metal.mp4" />
          <div aria-hidden className="pointer-events-none absolute inset-0" style={{ background: 'rgba(0,0,0,0.6)' }} />
          <div className="relative max-w-6xl mx-auto w-full">
            <p className="text-xs font-semibold tracking-widest uppercase mb-5" style={{ color: C.pillFg }}>
              Healthcare technology &amp; metabolic intelligence
            </p>
            <h1 className="font-bold leading-[1.04] mb-6 max-w-4xl" style={{ color: C.fg, fontSize: 'clamp(38px, 6.5vw, 78px)', letterSpacing: '-0.02em' }}>
              Building intelligent healthcare. <span style={{ color: C.primary }}>Together.</span>
            </h1>
            <p className="text-base sm:text-lg mb-9 max-w-3xl" style={{ color: C.muted }}>
              We partner with clinicians, healthcare organisations and technology companies to build, automate and scale
              connected health solutions. From custom medical software and AI to branded monitoring platforms, we bring
              healthcare expertise and engineering together.
            </p>
            <div className="flex flex-wrap items-center gap-3 mb-7">
              <Cta href={enquiry('partnership')}>Partner with us</Cta>
              <Cta href="/solutions" ghost>Explore our solutions</Cta>
            </div>
            <p className="text-sm" style={{ color: C.muted }}>
              Looking for Meo or at-home testing?{' '}
              <Link href="/personal-health" className="underline font-semibold" style={{ color: C.pillFg }}>
                Explore personal health
              </Link>
            </p>
          </div>
        </section>

        {/* 02 CREDIBILITY */}
        <section className="px-5 sm:px-6 py-12 sm:py-16" style={{ background: C.bgDeep }}>
          <div className="max-w-6xl mx-auto">
            <h2 className="sr-only">Clinical understanding. Engineering expertise. Connected innovation.</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {CREDIBILITY.map(({ icon: Icon, title, body }) => (
                <div key={title} className="flex items-start gap-4">
                  <div className="w-11 h-11 rounded-xl flex items-center justify-center shrink-0" style={{ background: C.pill, color: C.primary }}>
                    <Icon className="h-5 w-5" aria-hidden />
                  </div>
                  <div>
                    <p className="font-bold text-lg" style={{ color: C.fg, fontFamily: FONT_SERIF }}>{title}</p>
                    <p className="text-sm mt-1" style={{ color: C.muted }}>{body}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 03 SOLUTIONS */}
        <section className="px-5 sm:px-6 py-16 sm:py-24">
          <div className="max-w-6xl mx-auto">
            <Head
              eyebrow="Our solutions"
              title="One healthcare partner. Multiple ways to innovate."
              body="We design technology around the people who use it — from patients and clinicians to product teams and healthcare organisations."
            />
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {SOLUTIONS.map(({ icon: Icon, title, body, href, cta }) => (
                <Link key={title} href={href} className="rounded-2xl p-7 flex flex-col transition-colors hover:bg-white/5" style={card}>
                  <div className="w-11 h-11 rounded-xl flex items-center justify-center mb-5" style={{ background: C.pill, color: C.primary }}>
                    <Icon className="h-5 w-5" aria-hidden />
                  </div>
                  <h3 className="font-bold text-xl mb-2" style={{ color: C.fg, fontFamily: FONT_SERIF }}>{title}</h3>
                  <p className="text-sm leading-relaxed flex-1" style={{ color: C.muted }}>{body}</p>
                  <span className="inline-flex items-center gap-1.5 text-sm font-semibold mt-5" style={{ color: C.primary }}>
                    {cta} <ArrowRight className="h-4 w-4" aria-hidden />
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* 04 DEVELOPMENT PARTNER */}
        <section className="px-5 sm:px-6 py-16 sm:py-24" style={{ background: C.bgDeep }}>
          <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-[1fr_1.1fr] gap-10 lg:gap-14 items-center">
            <div>
              <p className="text-xs font-semibold tracking-widest uppercase mb-3" style={{ color: C.pillFg }}>Development partner</p>
              <h2 className="font-bold leading-tight mb-5" style={h2}>Your healthcare vision. Our engineering expertise.</h2>
              <p className="text-base sm:text-lg mb-7" style={{ color: C.muted }}>
                We work alongside your team to design, build and maintain digital health products — from early concepts
                to enterprise deployments. Our approach combines software engineering, AI, connected devices and
                privacy-focused architecture.
              </p>
              <Cta href={enquiry('development')}>Discuss your project</Cta>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {DEV_BLOCKS.map((b) => (
                <Link key={b.title} href={b.href} className="rounded-xl px-5 py-4 flex items-center justify-between gap-3 text-sm font-semibold transition-colors hover:bg-white/5" style={{ ...card, color: C.fg }}>
                  {b.title} <ArrowRight className="h-4 w-4 shrink-0" style={{ color: C.primary }} aria-hidden />
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* 05 WHITE LABEL */}
        <section className="px-5 sm:px-6 py-16 sm:py-24">
          <div className="max-w-6xl mx-auto">
            <Head
              eyebrow="White-label portfolio"
              title="Your brand. Our technology."
              body="Create a connected health experience tailored to your audience, with configurable branding, data workflows and application features. Explore integration and deployment options with our team."
            />
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-8">
              {WHITE_LABEL.map((w) => (
                <Link key={w.title} href={w.href} className="rounded-2xl p-7 flex flex-col transition-colors hover:bg-white/5" style={card}>
                  <span className="self-start text-[11px] font-semibold px-2.5 py-1 rounded-full mb-4" style={{ background: C.pill, color: C.pillFg }}>{DISCUSS}</span>
                  <h3 className="font-bold text-xl mb-2" style={{ color: C.fg, fontFamily: FONT_SERIF }}>{w.title}</h3>
                  <p className="text-sm leading-relaxed flex-1" style={{ color: C.muted }}>{w.body}</p>
                </Link>
              ))}
            </div>
            <Cta href="/white-label">Explore white-label solutions</Cta>
          </div>
        </section>

        {/* 06 CLINICAL AUTOMATION */}
        <section className="px-5 sm:px-6 py-16 sm:py-24" style={{ background: C.bgDeep }}>
          <div className="max-w-6xl mx-auto">
            <Head
              eyebrow="Clinical automation"
              title="Less administration. More time for care."
              body="Bring patient registration, measurements, review and follow-up into a connected workflow — while keeping practitioners in control."
            />
            <ol className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3 mb-8">
              {JOURNEY.map((step, i) => (
                <li key={step} className="rounded-xl p-4" style={card}>
                  <span className="block text-xs font-bold mb-2" style={{ color: C.primary }}>{String(i + 1).padStart(2, '0')}</span>
                  <span className="text-sm font-semibold" style={{ color: C.fg }}>{step}</span>
                </li>
              ))}
            </ol>
            <Cta href="/solutions/clinical-automation">Explore clinical automation</Cta>
          </div>
        </section>

        {/* 07 WHO WE HELP */}
        <section className="px-5 sm:px-6 py-16 sm:py-24">
          <div className="max-w-6xl mx-auto">
            <Head eyebrow="Who we help" title="Built for the healthcare ecosystem." />
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
              {AUDIENCES.map(({ icon: Icon, title, href }) => (
                <Link key={title} href={href} className="rounded-2xl px-6 py-5 flex items-center gap-4 transition-colors hover:bg-white/5" style={card}>
                  <Icon className="h-5 w-5 shrink-0" style={{ color: C.primary }} aria-hidden />
                  <span className="font-semibold" style={{ color: C.fg }}>{title}</span>
                  <ArrowRight className="h-4 w-4 ml-auto shrink-0" style={{ color: C.muted }} aria-hidden />
                </Link>
              ))}
            </div>
            <Link href="/industries" className="text-sm font-semibold hover:underline" style={{ color: C.primary }}>See all industries →</Link>
          </div>
        </section>

        {/* 08 OUR TECHNOLOGY IN ACTION */}
        <section className="px-5 sm:px-6 py-16 sm:py-24" style={{ background: C.bgDeep }}>
          <div className="max-w-6xl mx-auto">
            <Head eyebrow="Our technology in action" title="We build healthcare technology because we use it ourselves." />
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 mb-8">
              {PRODUCTS.map((p) => (
                <Link key={p.title} href={p.href} className="rounded-2xl p-6 flex flex-col transition-colors hover:bg-white/5" style={card}>
                  <h3 className="font-bold text-lg mb-1.5" style={{ color: C.fg, fontFamily: FONT_SERIF }}>{p.title}</h3>
                  <p className="text-sm flex-1" style={{ color: C.muted }}>{p.body}</p>
                  <ArrowRight className="h-4 w-4 mt-4" style={{ color: C.primary }} aria-hidden />
                </Link>
              ))}
            </div>
            <div className="flex flex-wrap items-center gap-x-5 gap-y-3">
              <Cta href="/personal-health">Explore our products</Cta>
              <a href={SHOP_URL} className="text-sm font-semibold hover:underline" style={{ color: C.fg }}>Visit the shop →</a>
            </div>
          </div>
        </section>

        {/* 09 SCIENCE & TEAM + 10 PARTNERSHIPS */}
        <section className="px-5 sm:px-6 py-16 sm:py-24">
          <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-5">
            <div className="rounded-2xl p-8 sm:p-10 flex flex-col" style={card}>
              <Users className="h-6 w-6 mb-5" style={{ color: C.primary }} aria-hidden />
              <h2 className="font-bold leading-tight mb-4" style={{ ...h2, fontSize: 'clamp(24px, 3vw, 32px)' }}>Grounded in science. Built by people who care.</h2>
              <p className="text-sm sm:text-base mb-6 flex-1" style={{ color: C.muted }}>
                Meterbolic was founded on the belief that metabolic dysfunction sits at the root of most chronic disease.
                Our approach is grounded in the work of Dr Joseph Kraft and decades of metabolic research, and built by
                a team of clinical, scientific and engineering people.
              </p>
              <div className="flex flex-wrap gap-x-5 gap-y-2 text-sm font-semibold">
                <Link href="/about" className="hover:underline" style={{ color: C.primary }}>About us →</Link>
                <Link href="/about#team" className="hover:underline" style={{ color: C.primary }}>Team &amp; advisors →</Link>
                <Link href="/research" className="hover:underline" style={{ color: C.primary }}>Research →</Link>
              </div>
            </div>
            <div className="rounded-2xl p-8 sm:p-10 flex flex-col" style={card}>
              <Quote className="h-6 w-6 mb-5" style={{ color: C.primary }} aria-hidden />
              <h2 className="font-bold leading-tight mb-4" style={{ ...h2, fontSize: 'clamp(24px, 3vw, 32px)' }}>Progress through partnership.</h2>
              <p className="text-sm sm:text-base italic mb-3" style={{ color: C.fg, fontFamily: FONT_SERIF }}>&ldquo;{LAUNCH_PARTNER?.quote}&rdquo;</p>
              <p className="text-xs mb-6 flex-1" style={{ color: C.muted }}>
                {LAUNCH_PARTNER?.name} · {LAUNCH_PARTNER?.role}
              </p>
              <Link href="/partners" className="text-sm font-semibold hover:underline" style={{ color: C.primary }}>Meet our partners →</Link>
            </div>
          </div>
        </section>

        {/* 11 TRUST + 12 PROCESS */}
        <section className="px-5 sm:px-6 py-16 sm:py-24" style={{ background: C.bgDeep }}>
          <div className="max-w-6xl mx-auto">
            <Head eyebrow="Process" title="From concept to connected healthcare." />
            <ol className="grid grid-cols-2 md:grid-cols-5 gap-3 mb-10">
              {PROCESS.map((step, i) => (
                <li key={step} className="rounded-xl p-5" style={card}>
                  <span className="w-9 h-9 rounded-lg flex items-center justify-center font-bold text-sm mb-3" style={{ background: C.primary, color: C.primaryFg }}>{i + 1}</span>
                  <span className="text-sm font-semibold" style={{ color: C.fg }}>{step}</span>
                </li>
              ))}
            </ol>
            <div className="rounded-2xl p-7 sm:p-9 flex flex-col md:flex-row md:items-center md:justify-between gap-6" style={card}>
              <div className="flex items-start gap-4">
                <ShieldCheck className="h-6 w-6 shrink-0 mt-1" style={{ color: C.primary }} aria-hidden />
                <div>
                  <h2 className="font-bold text-xl sm:text-2xl mb-2" style={{ color: C.fg, fontFamily: FONT_SERIF }}>Privacy and security by design.</h2>
                  <p className="text-sm sm:text-base max-w-3xl" style={{ color: C.muted }}>
                    We plan security, data handling and regulatory requirements around the needs of each deployment.
                  </p>
                </div>
              </div>
              <Link href="/trust" className="inline-flex items-center gap-2 text-sm font-semibold shrink-0 hover:underline" style={{ color: C.primary }}>
                Explore trust &amp; security <ArrowRight className="h-4 w-4" aria-hidden />
              </Link>
            </div>
          </div>
        </section>

        {/* 13 FAQ */}
        <FaqSection items={FAQ} />

        {/* 14 FINAL CTA */}
        <section className="px-5 sm:px-6 py-16 sm:py-24" style={{ background: C.bgDeep }}>
          <div className="max-w-6xl mx-auto rounded-2xl p-8 sm:p-12 text-center" style={{ ...card, border: `1px solid ${C.primary}` }}>
            <ClipboardList className="h-7 w-7 mx-auto mb-5" style={{ color: C.primary }} aria-hidden />
            <h2 className="font-bold leading-tight mb-4" style={h2}>Let’s build what’s next in healthcare.</h2>
            <p className="text-base sm:text-lg mb-8 max-w-2xl mx-auto" style={{ color: C.muted }}>
              Whether you are developing a medical product or modernising your practice, tell us what you want to achieve.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-3">
              <Cta href={enquiry('development')}>Discuss your project</Cta>
              <Cta href="/personal-health" ghost>Explore Meo</Cta>
            </div>
          </div>
        </section>

        <NewsletterSection />
      </div>

      <Footer />
    </main>
  );
}
