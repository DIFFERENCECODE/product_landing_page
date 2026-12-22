// ─────────────────────────────────────────────────────────────────────
// seo.ts — site identity and small schema.org builders shared by every
// public page. Page-level JSON-LD stays short and consistent; the
// Organization itself is declared once in app/layout.tsx under ORG_ID.
// ─────────────────────────────────────────────────────────────────────
export const SITE_URL = process.env.NEXT_PUBLIC_BASE_URL || 'https://meterbolic.com';
export const ORG_ID = `${SITE_URL}/#organization`;
export const WEBSITE_ID = `${SITE_URL}/#website`;

export type FaqItem = { readonly q: string; readonly a: string };
export type Crumb = { readonly name: string; readonly path: string };

const abs = (path: string) => (path.startsWith('http') ? path : `${SITE_URL}${path}`);

/** Home → … trail. Pass only the pages after Home. */
export function breadcrumbLd(trail: readonly Crumb[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [{ name: 'Home', path: '/' }, ...trail].map((c, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: c.name,
      item: abs(c.path),
    })),
  };
}

export function faqLd(items: readonly FaqItem[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: items.map((f) => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: { '@type': 'Answer', text: f.a },
    })),
  };
}

export function webPageLd(
  type: 'WebPage' | 'AboutPage' | 'ContactPage' | 'CollectionPage',
  name: string,
  description: string,
  path: string,
) {
  return {
    '@context': 'https://schema.org',
    '@type': type,
    '@id': `${abs(path)}#webpage`,
    name,
    description,
    url: abs(path),
    inLanguage: 'en-GB',
    isPartOf: { '@id': WEBSITE_ID },
    about: { '@id': ORG_ID },
  };
}

export function serviceLd(opts: {
  name: string;
  description: string;
  path: string;
  serviceType: string;
  offers?: readonly { name: string; priceGBP: number }[];
}) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    '@id': `${abs(opts.path)}#service`,
    name: opts.name,
    description: opts.description,
    url: abs(opts.path),
    serviceType: opts.serviceType,
    provider: { '@id': ORG_ID },
    areaServed: 'GB',
    ...(opts.offers?.length
      ? {
          offers: opts.offers.map((o) => ({
            '@type': 'Offer',
            name: o.name,
            price: o.priceGBP,
            priceCurrency: 'GBP',
            url: abs(opts.path),
            availability: 'https://schema.org/InStock',
          })),
        }
      : {}),
  };
}

/** The 5-in-1 lipid kit. Shown on /products/lipid-meter only: declared
 *  site-wide it marked every page, legal and B2B included, as a product. */
export const LIPID_KIT_PRODUCT_LD = {
  '@context': 'https://schema.org',
  '@type': 'Product',
  '@id': `${SITE_URL}/products/lipid-meter#product`,
  name: 'Metabolic Health Cholesterol Tracker',
  description:
    '6 months of Meo AI + Digital Lipid Meter (bundled free) + The Thin Book of Fat by Marina Young. At-home cholesterol monitoring with AI-powered interpretation, a Biological Age Score, and a free retest at 6 months.',
  image: [`${SITE_URL}/lipid-meter.png`],
  brand: { '@type': 'Brand', name: 'Meo' },
  manufacturer: { '@id': ORG_ID },
  category: 'Health & Wellness Monitoring Tools',
  offers: {
    '@type': 'Offer',
    priceCurrency: 'GBP',
    price: '149.00',
    availability: 'https://schema.org/InStock',
    // Purchasing lives on the Shopify store (moved 2026-12-02).
    url: 'https://shop.meterbolic.com/products/5-in-1-home-cholesterol-lipid-test-kit',
    shippingDetails: {
      '@type': 'OfferShippingDetails',
      shippingRate: { '@type': 'MonetaryAmount', value: '0', currency: 'GBP' },
      shippingDestination: [
        { '@type': 'DefinedRegion', addressCountry: 'GB' },
        { '@type': 'DefinedRegion', addressCountry: 'US' },
        { '@type': 'DefinedRegion', addressCountry: 'CA' },
        { '@type': 'DefinedRegion', addressCountry: 'AU' },
      ],
    },
  },
};
