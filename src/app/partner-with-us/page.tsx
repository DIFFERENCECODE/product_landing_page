// /partner-with-us — unified business enquiry. Consumer support and
// product questions keep their existing channels.
import type { Metadata } from 'next';
import Link from 'next/link';
import { Suspense } from 'react';
import { ChevronRight, Mail } from 'lucide-react';
import { C, FONT_SERIF } from '@/lib/design-tokens';
import { Navbar, Footer } from '@/components/MarketingLandingPage';
import { JsonLd } from '@/components/JsonLd';
import { breadcrumbLd } from '@/lib/seo';
import PartnerEnquiryForm from '@/components/PartnerEnquiryForm';
import { SHOP_URL } from '@/lib/siteLinks';

const TITLE = 'Partner with Meterbolic | Business Enquiries';
const DESCRIPTION =
  'Tell Meterbolic about your development, white-label, clinical automation or enterprise project. Enquiries go to the partnerships team.';

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  alternates: { canonical: '/partner-with-us' },
  openGraph: { type: 'website', url: '/partner-with-us', title: TITLE, description: DESCRIPTION },
};

export default function PartnerWithUsPage() {
  return (
    <main className="min-h-screen flex flex-col" style={{ background: C.bg, color: C.fg }}>
      <JsonLd data={breadcrumbLd([{ name: 'Partner with us', path: '/partner-with-us' }])} />
      <Navbar />
      <section className="px-5 sm:px-6 pt-24 sm:pt-28 pb-16 sm:pb-24">
        <div className="max-w-6xl mx-auto">
          <nav aria-label="Breadcrumb" className="mb-8">
            <ol className="flex items-center gap-1 text-xs" style={{ color: C.muted }}>
              <li><Link href="/" className="hover:underline">Home</Link></li>
              <li className="flex items-center gap-1"><ChevronRight className="h-3 w-3" aria-hidden /><span aria-current="page" style={{ color: C.fg }}>Partner with us</span></li>
            </ol>
          </nav>
          <div className="grid grid-cols-1 lg:grid-cols-[1fr_1.4fr] gap-10 lg:gap-14 items-start">
            <div>
              <p className="text-xs font-semibold tracking-widest uppercase mb-4" style={{ color: C.pillFg }}>Partner with us</p>
              <h1 className="font-extrabold mb-6 leading-[1.08]" style={{ color: C.fg, fontFamily: FONT_SERIF, fontSize: 'clamp(34px, 5vw, 56px)', textWrap: 'balance' }}>
                Let’s build what’s next <span style={{ color: C.primary }}>in healthcare</span>.
              </h1>
              <p className="text-base sm:text-lg mb-8" style={{ color: C.muted }}>
                Whether you are developing a medical product or modernising your practice, tell us what you want to achieve.
              </p>
              <a href="mailto:partner@meterbolic.com" className="inline-flex items-center gap-2 text-sm font-semibold hover:underline mb-8" style={{ color: C.primary }}>
                <Mail className="h-4 w-4" aria-hidden /> partner@meterbolic.com
              </a>
              <div className="rounded-2xl p-6 text-sm space-y-2" style={{ background: C.bgCard, border: `1px solid ${C.border}`, color: C.muted }}>
                <p className="font-semibold" style={{ color: C.fg }}>Not a business enquiry?</p>
                <p>Buying a device: <a href={SHOP_URL} className="underline">visit the shop</a>.</p>
                <p>Meo, testing and coaching: <Link href="/personal-health" className="underline">personal health</Link>.</p>
                <p>Customer support: <a href="mailto:hello@meterbolic.com" className="underline">hello@meterbolic.com</a>.</p>
              </div>
            </div>
            <Suspense fallback={null}>
              <PartnerEnquiryForm />
            </Suspense>
          </div>
        </div>
      </section>
      <Footer />
    </main>
  );
}
