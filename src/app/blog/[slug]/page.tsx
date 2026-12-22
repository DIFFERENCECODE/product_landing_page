// /blog/[slug] — one post. Static for every file in src/content/blog;
// unknown slugs 404 (dynamicParams = false).
//
// Layout: breadcrumb → header (category, H1, dek, author, dates) → cover
// → two columns on desktop: sticky sidebar (table of contents, latest
// posts, CTA) and the article (key takeaways, optional download card,
// optional interactive embed, body, FAQ, disclaimer, CTA) → related →
// newsletter → footer. Structured data: BlogPosting, BreadcrumbList and
// FAQPage (when the post has FAQs) so search and answer engines can
// quote it accurately.
import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowRight, Clock, Download, ChevronRight, CalendarDays, RefreshCw } from 'lucide-react';
import { C, FONT_SERIF } from '@/lib/design-tokens';
import { Navbar, Footer } from '@/components/MarketingLandingPage';
import { NewsletterSection } from '@/components/NewsletterForm';
import { BlogBody } from '@/components/BlogBody';
import { BlogEmbed } from '@/components/BlogEmbed';
import { BlogToc } from '@/components/BlogToc';
import { getAllPosts, getPost, getRelatedPosts, formatDate } from '@/lib/blog';
import { SHOP_URL, MEO_APP_URL } from '@/lib/siteLinks';

const SITE_URL = process.env.NEXT_PUBLIC_BASE_URL || 'https://meterbolic.com';

type PageProps = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return getAllPosts().map((p) => ({ slug: p.slug }));
}

function coverFor(slug: string, image?: string) {
  return image ?? `/blog/${slug}/twitter-image`;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) return {};
  const url = `/blog/${post.slug}`;
  return {
    title: { absolute: `${post.title} | Meterbolic` },
    description: post.description,
    keywords: post.tags,
    authors: [{ name: post.author, url: `${SITE_URL}/about` }],
    alternates: { canonical: url },
    robots: {
      index: true,
      follow: true,
      'max-image-preview': 'large',
      'max-snippet': -1,
      'max-video-preview': -1,
    },
    openGraph: {
      type: 'article',
      title: post.title,
      description: post.description,
      url,
      siteName: 'Meterbolic',
      locale: 'en_GB',
      publishedTime: `${post.date}T09:00:00Z`,
      modifiedTime: `${post.updated}T09:00:00Z`,
      section: post.category,
      tags: post.tags,
      ...(post.image ? { images: [{ url: post.image, width: 1200, height: 630, alt: post.title }] } : {}),
    },
    twitter: {
      card: 'summary_large_image',
      title: post.title,
      description: post.description,
    },
  };
}

export default async function BlogPostPage({ params }: PageProps) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) notFound();
  const related = getRelatedPosts(post, 3);
  const latest = getAllPosts().filter((p) => p.slug !== post.slug).slice(0, 4);
  const cover = coverFor(post.slug, post.image);
  const absolute = (p: string) => (p.startsWith('http') ? p : `${SITE_URL}${p}`);

  const ld: Record<string, unknown>[] = [
    {
      '@context': 'https://schema.org',
      '@type': 'BlogPosting',
      '@id': `${SITE_URL}/blog/${post.slug}#article`,
      headline: post.title,
      description: post.description,
      image: [absolute(post.image ?? `/blog/${post.slug}/opengraph-image`), absolute(cover)],
      datePublished: `${post.date}T09:00:00Z`,
      dateModified: `${post.updated}T09:00:00Z`,
      author: { '@type': 'Organization', name: post.author, url: `${SITE_URL}/about` },
      publisher: {
        '@type': 'Organization',
        name: 'Meterbolic',
        url: SITE_URL,
        logo: { '@type': 'ImageObject', url: `${SITE_URL}/meterbolic-logo.png` },
      },
      mainEntityOfPage: { '@type': 'WebPage', '@id': `${SITE_URL}/blog/${post.slug}` },
      keywords: post.tags.join(', '),
      articleSection: post.category,
      wordCount: post.wordCount,
      timeRequired: `PT${post.readingMinutes}M`,
      inLanguage: 'en-GB',
      isAccessibleForFree: true,
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}/` },
        { '@type': 'ListItem', position: 2, name: 'Blog', item: `${SITE_URL}/blog` },
        { '@type': 'ListItem', position: 3, name: post.title, item: `${SITE_URL}/blog/${post.slug}` },
      ],
    },
  ];
  if (post.faq.length) {
    ld.push({
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: post.faq.map((f) => ({
        '@type': 'Question',
        name: f.q,
        acceptedAnswer: { '@type': 'Answer', text: f.a },
      })),
    });
  }

  const card = (extra?: string) => ({
    background: C.bgCard,
    border: `1px solid ${extra ?? C.border}`,
  });

  const ctaCard = (
    <div className="rounded-2xl p-5" style={card(C.primary)}>
      <p className="text-xs font-semibold tracking-wide mb-2" style={{ color: C.pillFg }}>
        TRACK IT, NOT JUST READ ABOUT IT
      </p>
      <p className="text-sm leading-relaxed mb-4" style={{ color: C.muted }}>
        Meo turns every finger-prick, sensor and tape-measure reading into a trend and explains what moved.
      </p>
      <div className="flex flex-col gap-2">
        <a
          href={SHOP_URL}
          className="inline-flex items-center justify-center gap-2 rounded-xl font-semibold px-4 py-2.5 text-sm transition-opacity hover:opacity-90"
          style={{ background: C.primary, color: C.primaryFg }}
        >
          Visit the shop <ArrowRight className="h-4 w-4" />
        </a>
        <a
          href={MEO_APP_URL}
          className="inline-flex items-center justify-center gap-2 rounded-xl font-semibold px-4 py-2.5 text-sm transition-colors hover:bg-white/5"
          style={{ color: C.fg, border: `1px solid ${C.borderInteractive}` }}
        >
          Open the Meo app
        </a>
        <Link href="/app" className="text-sm text-center hover:underline" style={{ color: C.muted }}>
          What the Meo AI app does
        </Link>
      </div>
    </div>
  );

  return (
    <main className="min-h-screen" style={{ background: C.bg, color: C.fg }}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
      <Navbar />

      <nav aria-label="Breadcrumb" className="px-5 sm:px-6 pt-20">
        <ol className="max-w-6xl mx-auto flex flex-wrap items-center gap-1 text-xs" style={{ color: C.muted }}>
          <li><Link href="/" className="hover:underline">Home</Link></li>
          <li aria-hidden><ChevronRight className="h-3 w-3" /></li>
          <li><Link href="/blog" className="hover:underline">Blog</Link></li>
          <li aria-hidden><ChevronRight className="h-3 w-3" /></li>
          <li aria-current="page" className="truncate max-w-[60vw]" style={{ color: C.fg }}>{post.category}</li>
        </ol>
      </nav>

      <article className="px-5 sm:px-6 pt-6 pb-16">
        <header className="max-w-6xl mx-auto mb-8">
          <div className="flex flex-wrap items-center gap-2 mb-4">
            <span
              className="text-[11px] font-bold tracking-wide px-2.5 py-1 rounded-full uppercase"
              style={{ background: C.primary, color: C.primaryFg }}
            >
              {post.category}
            </span>
            {post.tags
              .filter((t) => t !== post.category)
              .map((t) => (
                <span
                  key={t}
                  className="text-[11px] font-semibold tracking-wide px-2 py-0.5 rounded-full"
                  style={{ background: C.pill, color: C.pillFg }}
                >
                  {t}
                </span>
              ))}
          </div>
          <h1
            className="font-extrabold mb-4 leading-tight max-w-4xl"
            style={{ color: C.fg, fontFamily: FONT_SERIF, fontSize: 'clamp(30px, 4.6vw, 50px)', textWrap: 'balance' }}
          >
            {post.title}
          </h1>
          <p className="text-base sm:text-lg mb-6 max-w-3xl leading-relaxed" style={{ color: C.muted }}>
            {post.description}
          </p>

          <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
            <div className="flex items-center gap-3">
              <div
                aria-hidden
                className="h-10 w-10 rounded-full flex items-center justify-center font-bold"
                style={{ background: C.primary, color: C.primaryFg, fontFamily: FONT_SERIF }}
              >
                M
              </div>
              <div className="leading-tight">
                <p className="text-sm font-semibold" style={{ color: C.fg }}>{post.author}</p>
                <p className="text-xs" style={{ color: C.muted }}>Metabolic health, in plain English</p>
              </div>
            </div>
            <p className="text-xs inline-flex flex-wrap items-center gap-x-4 gap-y-1" style={{ color: C.muted }}>
              <span className="inline-flex items-center gap-1">
                <CalendarDays className="h-3.5 w-3.5" aria-hidden />
                <time dateTime={post.date}>{formatDate(post.date)}</time>
              </span>
              {post.updated !== post.date && (
                <span className="inline-flex items-center gap-1">
                  <RefreshCw className="h-3.5 w-3.5" aria-hidden />
                  Updated <time dateTime={post.updated}>{formatDate(post.updated)}</time>
                </span>
              )}
              <span className="inline-flex items-center gap-1">
                <Clock className="h-3.5 w-3.5" aria-hidden /> {post.readingMinutes} min read
              </span>
            </p>
          </div>
        </header>

        <div className="max-w-6xl mx-auto mb-10">
          {/* eslint-disable-next-line @next/next/no-img-element -- generated share card, served from this app */}
          <img
            src={cover}
            alt={post.title}
            width={1200}
            height={630}
            className="w-full h-auto rounded-2xl"
            style={{ border: `1px solid ${C.border}` }}
          />
        </div>

        <div className="max-w-6xl mx-auto lg:grid lg:grid-cols-[260px_minmax(0,1fr)] lg:gap-12">
          <aside className="hidden lg:block">
            <div className="sticky top-24 space-y-8">
              <BlogToc entries={post.toc} />
              {latest.length > 0 && (
                <div>
                  <p className="text-xs font-semibold tracking-wide mb-3" style={{ color: C.pillFg }}>LATEST ARTICLES</p>
                  <ul className="space-y-3">
                    {latest.map((p) => (
                      <li key={p.slug}>
                        <Link href={`/blog/${p.slug}`} className="block text-sm leading-snug hover:underline" style={{ color: C.fg }}>
                          {p.title}
                        </Link>
                        <span className="text-[11px]" style={{ color: C.muted }}>{formatDate(p.date)}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
              {ctaCard}
            </div>
          </aside>

          <div className="min-w-0">
            {post.toc.length > 0 && (
              <details className="lg:hidden mb-6 rounded-2xl p-4" style={card()}>
                <summary className="cursor-pointer text-sm font-semibold" style={{ color: C.fg }}>In this article</summary>
                <ol className="mt-3 space-y-2 text-sm list-decimal pl-5" style={{ color: C.muted }}>
                  {post.toc.map((e) => (
                    <li key={e.id}><a href={`#${e.id}`} className="hover:underline">{e.text}</a></li>
                  ))}
                </ol>
              </details>
            )}

            {post.takeaways.length > 0 && (
              <section aria-label="Key takeaways" className="mb-8 rounded-2xl p-5 sm:p-6" style={card()}>
                <p className="text-xs font-semibold tracking-wide mb-3" style={{ color: C.pillFg }}>KEY TAKEAWAYS</p>
                <ul className="space-y-2">
                  {post.takeaways.map((t) => (
                    <li key={t} className="flex gap-3 text-sm sm:text-base leading-relaxed" style={{ color: C.fg }}>
                      <span aria-hidden className="mt-2 h-1.5 w-1.5 rounded-full shrink-0" style={{ background: C.primary }} />
                      <span>{t}</span>
                    </li>
                  ))}
                </ul>
              </section>
            )}

            {post.download && (
              <section aria-label="Free download" className="mb-8 rounded-2xl p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center gap-4" style={card(C.primary)}>
                <div className="flex-1">
                  <p className="text-xs font-semibold tracking-wide mb-1" style={{ color: C.pillFg }}>FREE DOWNLOAD</p>
                  <p className="font-bold" style={{ color: C.fg, fontFamily: FONT_SERIF }}>{post.download.label}</p>
                  {post.download.note && <p className="text-xs mt-1" style={{ color: C.muted }}>{post.download.note}</p>}
                </div>
                <a
                  href={post.download.href}
                  download
                  className="inline-flex items-center justify-center gap-2 rounded-xl font-semibold px-5 py-3 text-sm transition-opacity hover:opacity-90"
                  style={{ background: C.primary, color: C.primaryFg }}
                >
                  <Download className="h-4 w-4" /> Download
                </a>
              </section>
            )}

            <BlogEmbed name={post.embed} />

            <BlogBody markdown={post.body} />

            {post.faq.length > 0 && (
              <section id="faq" aria-labelledby="faq-heading" className="mt-12 scroll-mt-24">
                <h2
                  id="faq-heading"
                  className="font-bold mb-5 leading-tight"
                  style={{ color: C.fg, fontFamily: FONT_SERIF, fontSize: 'clamp(22px, 3vw, 28px)' }}
                >
                  Frequently asked questions
                </h2>
                <div className="space-y-3">
                  {post.faq.map((f) => (
                    <details key={f.q} className="rounded-2xl p-5 group" style={card()}>
                      <summary className="cursor-pointer font-semibold text-base list-none flex items-start justify-between gap-4" style={{ color: C.fg }}>
                        <span>{f.q}</span>
                        <ChevronRight className="h-4 w-4 mt-1 shrink-0 transition-transform group-open:rotate-90" aria-hidden />
                      </summary>
                      <p className="mt-3 text-sm sm:text-base leading-relaxed" style={{ color: C.muted }}>{f.a}</p>
                    </details>
                  ))}
                </div>
              </section>
            )}

            <div className="mt-10 rounded-2xl p-5 text-sm leading-relaxed" style={{ ...card(), color: C.muted }}>
              <strong style={{ color: C.fg }}>A note on what this is.</strong> This article is general
              information, not medical advice. Meo and the Meterbolic devices are wellness and monitoring
              tools; they do not diagnose or treat any condition. Talk to your GP or clinician about your
              own results, especially before changing medication, diet or training.
            </div>

            <div className="mt-6 lg:hidden">{ctaCard}</div>
          </div>
        </div>
      </article>

      {related.length > 0 && (
        <section className="px-5 sm:px-6 py-14" style={{ background: C.bgDeep }}>
          <div className="max-w-6xl mx-auto">
            <h2 className="font-bold mb-6" style={{ color: C.fg, fontFamily: FONT_SERIF, fontSize: 'clamp(22px, 3vw, 28px)' }}>
              Keep reading
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {related.map((p) => (
                <Link
                  key={p.slug}
                  href={`/blog/${p.slug}`}
                  className="rounded-2xl overflow-hidden flex flex-col transition-colors hover:bg-white/5"
                  style={card()}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element -- generated share card */}
                  <img src={coverFor(p.slug, p.image)} alt="" width={1200} height={630} className="w-full h-auto" loading="lazy" />
                  <div className="p-5 flex flex-col flex-1">
                    <span className="text-[11px] font-semibold tracking-wide mb-2" style={{ color: C.pillFg }}>{p.category.toUpperCase()}</span>
                    <h3 className="font-bold mb-2 leading-snug" style={{ color: C.fg, fontFamily: FONT_SERIF }}>{p.title}</h3>
                    <p className="text-xs flex-1 mb-3" style={{ color: C.muted }}>{p.description}</p>
                    <span className="text-xs inline-flex items-center gap-1 font-semibold" style={{ color: C.primary }}>
                      Read <ArrowRight className="h-3.5 w-3.5" />
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      <NewsletterSection />
      <Footer />
    </main>
  );
}
