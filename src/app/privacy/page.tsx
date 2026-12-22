import type { Metadata } from 'next';
import Link from 'next/link';
import { JsonLd } from '@/components/JsonLd';
import { breadcrumbLd } from '@/lib/seo';
import { LegalPageShell, LegalH2 } from '@/components/LegalPageShell';

export const metadata: Metadata = {
  title: { absolute: 'Privacy policy | Meterbolic' },
  description:
    'How Meterbolic Health Ltd collects, uses and protects your personal information, including health readings logged in Meo.',
  alternates: { canonical: '/privacy' },
  robots: { index: true, follow: true },
  openGraph: { type: 'website', url: '/privacy', siteName: 'Meterbolic', locale: 'en_GB', title: 'Privacy policy | Meterbolic' },
};

// ─────────────────────────────────────────────────────────────────────
// PLACEHOLDER LEGAL TEXT — written for UK GDPR-aligned data handling.
// Have a UK-qualified solicitor review before treating as final. The
// substance is honest about what the site actually does (Stripe
// payments, waitlist email, no third-party tracking unless analytics
// env var is set, etc.) so it's a defensible starting point.
// ─────────────────────────────────────────────────────────────────────

export default function PrivacyPage() {
  return (
    <>
    <JsonLd data={breadcrumbLd([{ name: 'Privacy policy', path: '/privacy' }])} />
    <LegalPageShell
      eyebrow="Legal"
      title="Privacy Policy"
      lastUpdated="11 November 2026"
    >
      {/* Pointer to the human-readable counterpart. /privacy is the
          binding notice; /trust is the same substance written to be
          read, plus the ICO registration certificate. Cross-linked both
          ways — /trust links back here for the full notice. */}
      <section
        className="rounded-2xl p-5 not-prose"
        style={{ background: 'rgba(30,70,60,0.85)', border: '1px solid rgba(164,214,94,0.45)' }}
      >
        <p style={{ color: '#f0ede6' }}>
          <strong>Looking for the plain-English version?</strong>{' '}
          <Link href="/trust" className="underline" style={{ color: '#f0ede6' }}>
            Trust &amp; Data Protection
          </Link>{' '}
          explains what we collect and why, where your data lives, what our AI
          does and does not do with it, and how to exercise your rights — and it
          carries our ICO registration certificate so you can verify that we are
          a registered data controller. This page is the full formal notice.
        </p>
      </section>

      <section>
        <LegalH2>1. Who we are</LegalH2>
        <p>
          Meterbolic Health Ltd (&ldquo;we&rdquo;, &ldquo;us&rdquo;) operates
          shop.meterbolic.com, the Meo Metabolic Health Cholesterol Tracker shop.
          We are the data controller for personal information collected through
          this site. Contact:{' '}
          <a href="mailto:hello@meterbolic.com" className="underline">
            hello@meterbolic.com
          </a>
          .
        </p>
      </section>

      <section>
        <LegalH2>2. What we collect</LegalH2>
        <ul className="list-disc pl-6 space-y-2">
          <li>
            <strong>Order data</strong> — name, billing/shipping address, email,
            phone (collected by Stripe Checkout when you buy). We receive this
            back from Stripe to fulfil your order.
          </li>
          <li>
            <strong>Health &amp; metabolic data</strong> — lipid readings,
            metabolic test results, and health history you choose to log into the
            Meo AI service. This data is used solely to provide your personalised
            Meo AI experience and generate your reports. It is never sold or
            shared with third parties for marketing.
          </li>
          <li>
            <strong>Account &amp; newsletter data</strong> — email address (you
            submit it at checkout or via the subscribe form) so we can set up
            your Meo AI account and send product updates you have opted in to
            receive.
          </li>
          <li>
            <strong>Operational logs</strong> — IP address, user agent,
            timestamp of requests, retained for at most 90 days for security
            and troubleshooting.
          </li>
          <li>
            <strong>Analytics</strong> — aggregate page-view counts via a
            privacy-respecting analytics provider. No cross-site tracking, no
            personal profiles.
          </li>
          <li>
            <strong>Meo AI app</strong> — the app can connect to Apple Health,
            Health Connect or Samsung Health with your permission, and stores
            your chats with Meo and any food photos you add. To measure our
            ads, the app uses the Meta SDK, which shares app events (such as
            install and sign-up) and, only if you allow tracking on iPhone,
            your device&rsquo;s advertising ID with Meta. We never share your
            health data for advertising. We use Microsoft Clarity to understand
            how the app is used, with sensitive content masked.
          </li>
        </ul>
      </section>

      <section>
        <LegalH2>3. Why we collect it</LegalH2>
        <p>
          To process and ship your order; to provide your Meo AI subscription;
          to email you order confirmations and product updates; to comply with
          tax and consumer-protection law (e.g. retaining invoice records). We
          do <strong>not</strong> sell your data, and we do not share it with
          marketing partners.
        </p>
      </section>

      <section>
        <LegalH2>4. Who we share it with</LegalH2>
        <ul className="list-disc pl-6 space-y-2">
          <li>
            <strong>Stripe</strong> (payments) — see{' '}
            <a href="https://stripe.com/privacy" className="underline">
              stripe.com/privacy
            </a>
            .
          </li>
          <li>
            <strong>AWS</strong> (cloud hosting in the EU/UK).
          </li>
          <li>
            <strong>Shipping carriers</strong> — only the address fields needed
            to deliver your order.
          </li>
          <li>
            <strong>Tax / accounting</strong> — invoice records as required by
            HMRC and equivalent authorities.
          </li>
        </ul>
      </section>

      <section>
        <LegalH2>5. Your rights (UK GDPR)</LegalH2>
        <p>You can ask us to:</p>
        <ul className="list-disc pl-6 mt-2 space-y-1">
          <li>show you the personal data we hold about you;</li>
          <li>correct anything inaccurate;</li>
          <li>delete it (subject to tax-record retention obligations);</li>
          <li>stop further processing for marketing.</li>
        </ul>
        <p className="mt-3">
          Email{' '}
          <a href="mailto:hello@meterbolic.com" className="underline">
            hello@meterbolic.com
          </a>{' '}
          with your request. We respond within 30 days. If you&rsquo;re unhappy
          with our response you can complain to the UK Information
          Commissioner&rsquo;s Office at{' '}
          <a href="https://ico.org.uk/concerns/" className="underline">
            ico.org.uk/concerns
          </a>
          .
        </p>
      </section>

      <section>
        <LegalH2>6. Cookies</LegalH2>
        <p>
          The shop sets a session cookie during Stripe Checkout (handled by
          Stripe&rsquo;s own scripts) and a small first-party cookie used by
          our analytics provider for de-duplicated visit counting. There are
          no advertising or cross-site tracking cookies.
        </p>
      </section>

      <section>
        <LegalH2>7. Changes to this policy</LegalH2>
        <p>
          We&rsquo;ll post any material updates here with a revised
          &ldquo;Last updated&rdquo; date. Your continued use of the site
          after changes constitutes acceptance.
        </p>
      </section>
    </LegalPageShell>
    </>
  );
}
