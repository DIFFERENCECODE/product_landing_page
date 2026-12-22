import type { Metadata } from "next";
import { SHOP_URL, MEO_APP_URL, APP_STORE_URL, PLAY_STORE_URL } from "@/lib/siteLinks";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import ExitIntentModal from "@/components/ExitIntentModal";

// Manrope is the single primary face for the whole site (loaded via
// the <link> tag in <head> so we can pick exact weights). Geist /
// Geist Mono stay loaded as next/font system fallbacks behind the
// scenes — used if Manrope fails to load before the system chain
// in globals.css resolves.
const geist = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});
const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

const SITE_URL = process.env.NEXT_PUBLIC_BASE_URL || "https://shop.meterbolic.com";
// Stable identifiers other schema objects (Service, BlogPosting, WebPage)
// point at via "@id" instead of restating the organisation.
const ORG_ID = `${SITE_URL}/#organization`;
const WEBSITE_ID = `${SITE_URL}/#website`;

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Meo by Meterbolic: at-home metabolic testing, read by AI",
    template: "%s · Meo",
  },
  description:
    "At-home cholesterol, glucose and insulin-response testing, interpreted by Meo AI in plain English, with a score that tracks your metabolic health over time.",
  applicationName: "Meo",
  keywords: [
    "at-home cholesterol test",
    "lipid meter",
    "metabolic health",
    "biological age",
    "Kraft test",
    "Meo AI",
    "cholesterol monitoring",
    "longevity",
    "heart disease",
    "heart attack",
    "cardiac",
    "healthy ageing",
    "HDL LDL TG",
  ],
  authors: [{ name: "Meterbolic" }],
  creator: "Meterbolic",
  publisher: "Meterbolic",
  category: "health",
  alternates: {
    canonical: "/",
    types: { "application/rss+xml": "/blog/feed.xml" },
  },
  openGraph: {
    title: "Meo by Meterbolic: metabolic intelligence at home",
    description:
      "At-home cholesterol, glucose and insulin-response testing, interpreted by Meo AI in plain English, with a score that tracks your metabolic health over time.",
    type: "website",
    siteName: "Meterbolic",
    url: SITE_URL,
    locale: "en_GB",
  },
  twitter: {
    card: "summary_large_image",
    title: "Meo by Meterbolic: metabolic intelligence at home",
    description:
      "Your cholesterol, glucose and insulin response, measured at home and read back to you in plain English by Meo AI.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  icons: {
    icon: [{ url: "/favicon.svg", type: "image/svg+xml" }],
  },
};

// JSON-LD structured data — Organization + Product schema. Helps
// Google show rich results (price, star rating once we have reviews,
// brand info) and gives social platforms more to work with.
const ORG_LD = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": ORG_ID,
  name: "Meterbolic",
  legalName: "Meterbolic Health Ltd",
  url: SITE_URL,
  logo: { "@type": "ImageObject", url: `${SITE_URL}/meterbolic-logo.png` },
  description:
    "Meterbolic builds Meo, a metabolic intelligence system: at-home lipid, glucose and insulin-response testing, AI interpretation in plain English, trend tracking, coaching and a practitioner portal. UK-based. Meo measures and interprets; clinicians diagnose.",
  email: "info@meterbolic.com",
  address: { "@type": "PostalAddress", addressLocality: "Leicester", addressCountry: "GB" },
  contactPoint: [
    { "@type": "ContactPoint", contactType: "customer support", email: "info@meterbolic.com", availableLanguage: "en" },
    { "@type": "ContactPoint", contactType: "partnerships", email: "partner@meterbolic.com", availableLanguage: "en" },
  ],
  // Every URL here is one the site already links to (about-page socials,
  // the Shopify store, the web app and both app-store listings).
  sameAs: [
    "https://meterbolic.com",
    SHOP_URL,
    MEO_APP_URL,
    APP_STORE_URL,
    PLAY_STORE_URL,
    "https://x.com/meterbolic",
    "https://www.linkedin.com/company/meterbolic-org/",
    "https://www.instagram.com/meterbolic/",
  ],
};

const WEBSITE_LD = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": WEBSITE_ID,
  name: "Meterbolic",
  alternateName: "Meo by Meterbolic",
  url: SITE_URL,
  inLanguage: "en-GB",
  publisher: { "@id": ORG_ID },
};

// Explicit app-identity schema — distinguishes MEO AI (this product) from
// any unrelated third-party app that happens to share part of its name.
// `name`/`identifier` match the real, live store listings exactly (verified
// 2026-10-07): App Store id6762066841 ("MEO AI", bundle com.meo.meterbolic,
// released 2026-10-02) and Play Store com.meo.meterbolic. No aggregateRating
// or review is included — this app has none yet, and inventing one would be
// fabricated data.
const IOS_APP_LD = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  name: "MEO AI",
  operatingSystem: "iOS",
  applicationCategory: "HealthApplication",
  url: `${SITE_URL}`,
  identifier: "com.meo.meterbolic",
  installUrl: "https://apps.apple.com/gb/app/meo-ai/id6762066841",
  author: { "@type": "Organization", "@id": ORG_ID, name: "Meterbolic Health Ltd" },
  publisher: { "@type": "Organization", "@id": ORG_ID, name: "Meterbolic Health Ltd" },
  offers: { "@type": "Offer", price: "0", priceCurrency: "GBP" },
};

const ANDROID_APP_LD = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  name: "MEO AI",
  operatingSystem: "ANDROID",
  applicationCategory: "HealthApplication",
  url: `${SITE_URL}`,
  identifier: "com.meo.meterbolic",
  installUrl:
    "https://play.google.com/store/apps/details?id=com.meo.meterbolic&hl=en_GB",
  author: { "@type": "Organization", "@id": ORG_ID, name: "Meterbolic Health Ltd" },
  publisher: { "@type": "Organization", "@id": ORG_ID, name: "Meterbolic Health Ltd" },
  offers: { "@type": "Offer", price: "0", priceCurrency: "GBP" },
};

const PRODUCT_LD = {
  "@context": "https://schema.org",
  "@type": "Product",
  name: "Metabolic Health Cholesterol Tracker",
  description:
    "6 months of Meo AI + Digital Lipid Meter (bundled free) + The Thin Book of Fat by Marina Young. At-home cholesterol monitoring with AI-powered interpretation, a Biological Age Score, and a free retest at 6 months.",
  image: [`${SITE_URL}/lipid-meter.png`],
  brand: { "@type": "Brand", name: "Meo" },
  manufacturer: { "@id": ORG_ID },
  category: "Health & Wellness Monitoring Tools",
  offers: {
    "@type": "Offer",
    priceCurrency: "GBP",
    price: "149.00",
    availability: "https://schema.org/InStock",
    // Purchasing lives on the Shopify store (moved 2026-12-02); this is the
    // same 5-in-1 kit at the same £149, so the Offer points at that listing.
    url: "https://shop.meterbolic.com/products/5-in-1-home-cholesterol-lipid-test-kit",
    shippingDetails: {
      "@type": "OfferShippingDetails",
      shippingRate: {
        "@type": "MonetaryAmount",
        value: "0",
        currency: "GBP",
      },
      shippingDestination: [
        { "@type": "DefinedRegion", addressCountry: "GB" },
        { "@type": "DefinedRegion", addressCountry: "US" },
        { "@type": "DefinedRegion", addressCountry: "CA" },
        { "@type": "DefinedRegion", addressCountry: "AU" },
      ],
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  // Analytics — env-var driven so the same code supports either
  // Plausible (privacy-friendly, GDPR-compliant by default, no
  // cookie banner needed) or GA4. Set ONE of:
  //   NEXT_PUBLIC_PLAUSIBLE_DOMAIN  e.g. shop.meterbolic.com
  //   NEXT_PUBLIC_GA_ID             e.g. G-XXXXXXXXXX
  // and the corresponding script tag lights up at next build.
  // Leaving both unset = no analytics tags, no third-party
  // requests = no cookie banner needed.
  const plausibleDomain = process.env.NEXT_PUBLIC_PLAUSIBLE_DOMAIN;
  const gaId = process.env.NEXT_PUBLIC_GA_ID;
  const clarityId = process.env.NEXT_PUBLIC_CLARITY_PROJECT_ID;

  return (
    <html lang="en">
      <head>
        {/* Privacy-friendly analytics. Defer + async means it never
            blocks LCP. Plausible is the recommended choice for an
            EU-customer audience because it doesn't drop any tracking
            cookies and exempts the site from cookie-banner law. */}
        {plausibleDomain && (
          <script
            defer
            data-domain={plausibleDomain}
            src="https://plausible.io/js/script.js"
          />
        )}
        {gaId && (
          <>
            <script
              async
              src={`https://www.googletagmanager.com/gtag/js?id=${gaId}`}
            />
            <script
              dangerouslySetInnerHTML={{
                __html: `
                  window.dataLayer = window.dataLayer || [];
                  function gtag(){dataLayer.push(arguments);}
                  gtag('js', new Date());
                  gtag('config', '${gaId}', { anonymize_ip: true });
                `,
              }}
            />
          </>
        )}
        {/* Typography — single-face Manrope (Google Fonts, OFL). Used
            for both body and headings via the --font-sans/--font-serif
            CSS variables in globals.css. */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,400;12..96,500;12..96,600;12..96,700;12..96,800&display=swap"
        />

        {/* Microsoft Clarity — async heatmaps + session replay. */}
        {clarityId && (
          <script
            dangerouslySetInnerHTML={{
              __html: `(function(c,l,a,r,i,t,y){c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);})(window, document, "clarity", "script", "${clarityId}");`,
            }}
          />
        )}

        {/* Meta Pixel — fires PageView on every navigation */}
        <script
          dangerouslySetInnerHTML={{
            __html: `
              !function(f,b,e,v,n,t,s)
              {if(f.fbq)return;n=f.fbq=function(){n.callMethod?
              n.callMethod.apply(n,arguments):n.queue.push(arguments)};
              if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
              n.queue=[];t=b.createElement(e);t.async=!0;
              t.src=v;s=b.getElementsByTagName(e)[0];
              s.parentNode.insertBefore(t,s)}(window, document,'script',
              'https://connect.facebook.net/en_US/fbevents.js');
              fbq('init', '639378155283159');
              fbq('init', '2136626027239460');
              fbq('track', 'PageView');
            `,
          }}
        />
        <noscript>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            height="1"
            width="1"
            style={{ display: "none" }}
            src="https://www.facebook.com/tr?id=639378155283159&ev=PageView&noscript=1"
            alt=""
          />
        </noscript>
        <noscript>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            height="1"
            width="1"
            style={{ display: "none" }}
            src="https://www.facebook.com/tr?id=2136626027239460&ev=PageView&noscript=1"
            alt=""
          />
        </noscript>

        {/* Inject JSON-LD as inline scripts so Google can ingest at first paint. */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(ORG_LD) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(WEBSITE_LD) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(PRODUCT_LD) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(IOS_APP_LD) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(ANDROID_APP_LD) }}
        />
      </head>
      <body
        className={`${geist.variable} ${geistMono.variable} antialiased`}
      >
        <ExitIntentModal />
        {children}
      </body>
    </html>
  );
}
