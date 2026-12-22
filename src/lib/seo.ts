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
