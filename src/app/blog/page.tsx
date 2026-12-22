// /blog — index of every post in src/content/blog. Static.
// Featured latest post, free-tools strip, then the full grid with
// generated cover images. Exposes the RSS feed and a Blog schema.
import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, Clock, Rss, Calculator, Download } from 'lucide-react';
import { C, FONT_SERIF } from '@/lib/design-tokens';
import { Navbar, Footer } from '@/components/MarketingLandingPage';
import { NewsletterSection } from '@/components/NewsletterForm';
import { getAllPosts, formatDate } from '@/lib/blog';

const SITE_URL = process.env.NEXT_PUBLIC_BASE_URL || 'https://meterbolic.com';

export const metadata: Metadata = {
  title: { absolute: 'Blog: metabolic health in plain English | Meterbolic' },
  description:
    'Plain-English guides to cholesterol ratios, insulin resistance, HbA1c, glucose sensors, ketones and visceral fat, with UK ranges, free calculators and a free tracker.',
  alternates: {
    canonical: '/blog',
    types: { 'application/rss+xml': '/blog/feed.xml' },
  },
  robots: { index: true, follow: true, 'max-image-preview': 'large', 'max-snippet': -1 },
  openGraph: {
    type: 'website',
    title: 'The Meterbolic blog',
    description: 'Metabolic health, in plain English. UK ranges, free calculators and what actually moves your numbers.',
    url: '/blog',
    siteName: 'Meterbolic',
    locale: 'en_GB',
  },
};

const cover = (slug: string, image?: string) => image ?? `/blog/${slug}/twitter-image`;

export default function BlogIndexPage() {
  const posts = getAllPosts();
  const [featured, ...rest] = posts;
  const tools = posts.filter((p) => p.embed || p.download);

  const blogLd = {
    '@context': 'https://schema.org',
    '@type': 'Blog',
    '@id': `${SITE_URL}/blog#blog`,
    name: 'The Meterbolic blog',
    url: `${SITE_URL}/blog`,
    description: metadata.description,
    inLanguage: 'en-GB',
    publisher: { '@type': 'Organization', name: 'Meterbolic', url: SITE_URL },
    blogPost: posts.map((p) => ({
      '@type': 'BlogPosting',
      headline: p.title,
      url: `${SITE_URL}/blog/${p.slug}`,
      datePublished: `${p.date}T09:00:00Z`,
      dateModified: `${p.updated}T09:00:00Z`,
      description: p.description,
      image: `${SITE_URL}${cover(p.slug, p.image)}`,
    })),
  };

  const card = { background: C.bgCard, border: `1px solid ${C.border}` };

  return (
    <main className="min-h-screen" style={{ background: C.bg, color: C.fg }}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(blogLd) }} />
      <Navbar />

      <section className="px-5 sm:px-6 pt-24 pb-10 text-center">
        <p className="text-xs font-semibold tracking-wide mb-4" style={{ color: C.pillFg }}>
          THE METERBOLIC BLOG
        </p>
        <h1
          className="font-extrabold mb-5 leading-tight max-w-3xl mx-auto"
          style={{ color: C.fg, fontFamily: FONT_SERIF, fontSize: 'clamp(36px, 6vw, 56px)', textWrap: 'balance' }}
        >
          Metabolic health, <span style={{ color: C.primary }}>in plain English</span>.
        </h1>
        <p className="text-base sm:text-lg max-w-2xl mx-auto" style={{ color: C.muted }}>
          What the numbers on a lipid panel, a glucose sensor or a tape measure actually mean in UK units,
          what tends to move them, and free tools to track your own.
        </p>
        <a
          href="/blog/feed.xml"
          className="inline-flex items-center gap-1.5 text-xs mt-5 hover:underline"
          style={{ color: C.muted }}
        >
          <Rss className="h-3.5 w-3.5" aria-hidden /> RSS feed
        </a>
      </section>

      {featured && (
        <section className="px-5 sm:px-6 pb-12">
          <Link
            href={`/blog/${featured.slug}`}
            className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 rounded-2xl overflow-hidden transition-colors hover:bg-white/5"
            style={card}
          >
            {/* eslint-disable-next-line @next/next/no-img-element -- generated share card */}
            <img src={cover(featured.slug, featured.image)} alt="" width={1200} height={630} className="w-full h-full object-cover" />
            <div className="p-7 sm:p-9 flex flex-col justify-center">
              <div className="flex items-center gap-2 mb-4">
                <span className="text-[11px] font-bold tracking-wide px-2.5 py-1 rounded-full uppercase" style={{ background: C.primary, color: C.primaryFg }}>
                  Latest
                </span>
                <span className="text-[11px] font-semibold tracking-wide" style={{ color: C.pillFg }}>{featured.category.toUpperCase()}</span>
              </div>
              <h2
                className="font-bold mb-3 leading-snug"
                style={{ color: C.fg, fontFamily: FONT_SERIF, fontSize: 'clamp(22px, 3vw, 32px)', textWrap: 'balance' }}
              >
                {featured.title}
              </h2>
              <p className="text-sm sm:text-base leading-relaxed mb-5" style={{ color: C.muted }}>{featured.description}</p>
              <div className="flex items-center justify-between gap-3 text-xs" style={{ color: C.muted }}>
                <span className="inline-flex items-center gap-3">
                  <span>{formatDate(featured.date)}</span>
                  <span className="inline-flex items-center gap-1"><Clock className="h-3 w-3" aria-hidden /> {featured.readingMinutes} min read</span>
                </span>
                <span className="inline-flex items-center gap-1 font-semibold" style={{ color: C.primary }}>
                  Read <ArrowRight className="h-3.5 w-3.5" />
                </span>
              </div>
            </div>
          </Link>
        </section>
      )}

      {tools.length > 0 && (
        <section className="px-5 sm:px-6 pb-12">
          <div className="max-w-6xl mx-auto">
            <p className="text-xs font-semibold tracking-wide mb-4" style={{ color: C.pillFg }}>FREE TOOLS</p>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {tools.map((p) => (
                <Link key={p.slug} href={`/blog/${p.slug}`} className="rounded-2xl p-5 flex gap-4 items-start transition-colors hover:bg-white/5" style={card}>
                  <span className="h-10 w-10 rounded-xl flex items-center justify-center shrink-0" style={{ background: C.pill, color: C.pillFg }}>
                    {p.download ? <Download className="h-5 w-5" aria-hidden /> : <Calculator className="h-5 w-5" aria-hidden />}
                  </span>
                  <span>
                    <span className="block font-semibold leading-snug mb-1" style={{ color: C.fg }}>{p.title}</span>
                    <span className="block text-xs" style={{ color: C.muted }}>{p.download ? 'Free download' : 'Interactive calculator'}</span>
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      <section className="px-5 sm:px-6 pb-16 sm:pb-24">
        <div className="max-w-6xl mx-auto">
          <p className="text-xs font-semibold tracking-wide mb-4" style={{ color: C.pillFg }}>ALL ARTICLES</p>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {rest.map((post) => (
              <Link
                key={post.slug}
                href={`/blog/${post.slug}`}
                className="rounded-2xl overflow-hidden flex flex-col transition-colors hover:bg-white/5"
                style={card}
              >
                {/* eslint-disable-next-line @next/next/no-img-element -- generated share card */}
                <img src={cover(post.slug, post.image)} alt="" width={1200} height={630} className="w-full h-auto" loading="lazy" />
                <div className="p-6 flex flex-col flex-1">
                  <span className="text-[11px] font-semibold tracking-wide mb-2" style={{ color: C.pillFg }}>{post.category.toUpperCase()}</span>
                  <h2
                    className="font-bold mb-2 leading-snug"
                    style={{ color: C.fg, fontFamily: FONT_SERIF, fontSize: 'clamp(18px, 2vw, 21px)', textWrap: 'balance' }}
                  >
                    {post.title}
                  </h2>
                  <p className="text-sm leading-relaxed mb-5 flex-1" style={{ color: C.muted }}>{post.description}</p>
                  <div className="flex items-center justify-between gap-3 text-xs" style={{ color: C.muted }}>
                    <span className="inline-flex items-center gap-3">
                      <span>{formatDate(post.date)}</span>
                      <span className="inline-flex items-center gap-1"><Clock className="h-3 w-3" aria-hidden /> {post.readingMinutes} min</span>
                    </span>
                    <span className="inline-flex items-center gap-1 font-semibold" style={{ color: C.primary }}>
                      Read <ArrowRight className="h-3.5 w-3.5" />
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <NewsletterSection />
      <Footer />
    </main>
  );
}
