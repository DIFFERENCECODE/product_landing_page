import type { MetadataRoute } from 'next';
import { getAllPosts } from '@/lib/blog';

const BASE = process.env.NEXT_PUBLIC_BASE_URL || 'https://meterbolic.com';

export default function sitemap(): MetadataRoute.Sitemap {
  // Public, indexable routes only. /admin, /chat, /auth-callback,
  // /profile, /personalize, /activity, /checkout/success are
  // disallowed in robots.ts and intentionally absent here; /pricing and
  // /checkout are noindex, so they are left out too.
  const routes: Array<{ path: string; freq: MetadataRoute.Sitemap[number]['changeFrequency']; priority: number }> = [
    { path: '/',                freq: 'weekly',  priority: 1.0 },
    { path: '/about',           freq: 'monthly', priority: 0.7 },
    { path: '/personal-health', freq: 'monthly', priority: 0.9 },
    { path: '/solutions', freq: 'monthly', priority: 0.8 },
    { path: '/solutions/clinical-automation', freq: 'monthly', priority: 0.7 },
    { path: '/solutions/healthcare-ai', freq: 'monthly', priority: 0.6 },
    { path: '/solutions/connected-health', freq: 'monthly', priority: 0.6 },
    { path: '/solutions/enterprise', freq: 'monthly', priority: 0.6 },
    { path: '/development', freq: 'monthly', priority: 0.8 },
    { path: '/white-label', freq: 'monthly', priority: 0.8 },
    { path: '/white-label/cgm', freq: 'monthly', priority: 0.7 },
    { path: '/white-label/clm', freq: 'monthly', priority: 0.7 },
    { path: '/white-label/metabolic-health', freq: 'monthly', priority: 0.7 },
    { path: '/white-label/practitioner', freq: 'monthly', priority: 0.7 },
    { path: '/industries', freq: 'monthly', priority: 0.6 },
    { path: '/partner-with-us', freq: 'monthly', priority: 0.7 },
    { path: '/how-it-works',    freq: 'monthly', priority: 0.7 },
    { path: '/app',             freq: 'monthly', priority: 0.8 },
    { path: '/kraft-test',      freq: 'monthly', priority: 0.7 },
    { path: '/products/cgm',         freq: 'monthly', priority: 0.7 },
    { path: '/products/clm',         freq: 'monthly', priority: 0.7 },
    { path: '/products/lipid-meter', freq: 'monthly', priority: 0.7 },
    { path: '/products/hydration-pod', freq: 'monthly', priority: 0.5 },
    { path: '/products/instara-cgm',   freq: 'monthly', priority: 0.5 },
    { path: '/products/wearable-ketone', freq: 'monthly', priority: 0.5 },
    { path: '/products/handheld-ketone', freq: 'monthly', priority: 0.5 },
    { path: '/devices',         freq: 'monthly', priority: 0.7 },
    // The coaching programmes. Only the canonical path is listed —
    // /eos serves the same page as an alias and canonicalises here, so
    // submitting both would offer the index a duplicate.
    { path: '/coaching',        freq: 'monthly', priority: 0.7 },
    { path: '/services',        freq: 'monthly', priority: 0.6 },
    { path: '/partners',        freq: 'monthly', priority: 0.6 },
    { path: '/research',        freq: 'monthly', priority: 0.6 },
    { path: '/quiz',            freq: 'monthly', priority: 0.6 },
    { path: '/blog',            freq: 'daily',   priority: 0.8 },
    // Trust hub — higher priority than the legal pages: it is a
    // destination we actively want found, not a compliance footnote.
    { path: '/trust',           freq: 'monthly', priority: 0.6 },
    { path: '/privacy',         freq: 'yearly',  priority: 0.3 },
    { path: '/terms',           freq: 'yearly',  priority: 0.3 },
    { path: '/cookies',         freq: 'yearly',  priority: 0.3 },
  ];
  const pages = routes.map((r) => ({
    url: `${BASE}${r.path}`,
    // No lastModified: these pages carry no real edit date, and stamping
    // the build time on all of them tells crawlers nothing.
    changeFrequency: r.freq,
    priority: r.priority,
  }));
  // One entry per post, dated from its frontmatter (`updated`, else `date`).
  const posts = getAllPosts().map((p) => ({
    url: `${BASE}/blog/${p.slug}`,
    lastModified: new Date(`${p.updated}T09:00:00Z`),
    changeFrequency: 'weekly' as const,
    priority: p.embed || p.download ? 0.8 : 0.7,
  }));
  return [...pages, ...posts];
}
