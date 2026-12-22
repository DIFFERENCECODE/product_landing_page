import type { Metadata } from 'next';
import { JsonLd } from '@/components/JsonLd';
import { breadcrumbLd } from '@/lib/seo';
import { LegalPageShell, LegalH2 } from '@/components/LegalPageShell';

export const metadata: Metadata = {
  title: { absolute: 'Cookies policy | Meterbolic' },
  description: 'How Meterbolic Health Ltd uses cookies and similar technologies on meterbolic.com, and how to control them.',
  alternates: { canonical: '/cookies' },
  robots: { index: true, follow: true },
  openGraph: { type: 'website', url: '/cookies', siteName: 'Meterbolic', locale: 'en_GB', title: 'Cookies policy | Meterbolic' },
};

export default function CookiesPage() {
  return (
    <>
    <JsonLd data={breadcrumbLd([{ name: 'Cookies policy', path: '/cookies' }])} />
    <LegalPageShell
      eyebrow="Legal"
      title="Cookies Policy"
      lastUpdated="14 November 2025"
    >
      <section>
        <LegalH2>1. What are cookies</LegalH2>
        <p>
          Cookies are small text files stored on your device when you visit
          websites. They help websites remember information about your visit,
          making your next visit easier and the site more useful to you.
        </p>
      </section>

      <section>
        <LegalH2>2. How we use cookies</LegalH2>
        <p className="mb-3">We use cookies for the following purposes:</p>
        <ul className="list-disc pl-6 space-y-2">
          <li>
            <strong>Essential cookies</strong> — necessary for the website to
            function correctly (e.g. maintaining your checkout session via
            Stripe).
          </li>
          <li>
            <strong>Performance cookies</strong> — help us understand how
            visitors use our site so we can improve it (aggregate, anonymised
            counts only).
          </li>
          <li>
            <strong>Functional cookies</strong> — remember your preferences to
            give you a better experience on return visits.
          </li>
          <li>
            <strong>Marketing cookies</strong> — used to measure the
            effectiveness of our marketing campaigns where applicable.
          </li>
        </ul>
      </section>

      <section>
        <LegalH2>3. Types of cookies we use</LegalH2>
        <ul className="list-disc pl-6 space-y-2">
          <li>
            <strong>Session cookies</strong> — expire when you close your
            browser. Used during the Stripe checkout flow.
          </li>
          <li>
            <strong>Persistent cookies</strong> — remain on your device until
            deleted or they expire. Used for de-duplicated visit counting by
            our analytics provider.
          </li>
          <li>
            <strong>First-party cookies</strong> — set directly by
            shop.meterbolic.com.
          </li>
          <li>
            <strong>Third-party cookies</strong> — set by our service providers
            (see below).
          </li>
        </ul>
      </section>

      <section>
        <LegalH2>4. Third-party services</LegalH2>
        <p className="mb-3">
          The following third-party services may set cookies when you use our
          site:
        </p>
        <ul className="list-disc pl-6 space-y-2">
          <li>
            <strong>Stripe</strong> — payment processing. See{' '}
            <a
              href="https://stripe.com/privacy"
              className="underline"
              target="_blank"
              rel="noopener noreferrer"
            >
              stripe.com/privacy
            </a>
            .
          </li>
          <li>
            <strong>Analytics provider</strong> — privacy-respecting aggregate
            page-view counting. No cross-site tracking, no personal profiles
            built.
          </li>
        </ul>
        <p className="mt-3">
          We do <strong>not</strong> use Google Analytics, Facebook Pixel, or
          any other advertising-network tracking cookies on this site.
        </p>
      </section>

      <section>
        <LegalH2>5. Managing cookies</LegalH2>
        <p className="mb-3">
          You can control and delete cookies through your browser settings.
          Most browsers allow you to:
        </p>
        <ul className="list-disc pl-6 space-y-1">
          <li>View and delete existing cookies</li>
          <li>Block cookies from specific sites</li>
          <li>Block all third-party cookies</li>
          <li>Set notifications when a cookie is set</li>
        </ul>
        <p className="mt-3">
          Please note that disabling essential cookies will affect the checkout
          functionality of this site.
        </p>
      </section>

      <section>
        <LegalH2>6. Changes to this policy</LegalH2>
        <p>
          We may update this policy as our use of cookies changes. We will
          notify you of significant changes by posting the new policy here with
          a revised date.
        </p>
      </section>

      <section>
        <LegalH2>7. Contact us</LegalH2>
        <p>
          For questions about our use of cookies, contact us at{' '}
          <a href="mailto:privacy@meterbolic.com" className="underline">
            privacy@meterbolic.com
          </a>
          .
        </p>
      </section>
    </LegalPageShell>
    </>
  );
}
