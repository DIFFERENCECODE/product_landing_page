// Shared template for the B2B landing pages. Content: lib/b2bPages.ts.
// Structure per the blueprint: breadcrumb → H1 → sections → FAQ → enquiry.
import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, ChevronRight } from 'lucide-react';
import { C, FONT_SERIF } from '@/lib/design-tokens';
import { Navbar, Footer } from '@/components/MarketingLandingPage';
import { FaqSection } from '@/components/FaqSection';
import { JsonLd } from '@/components/JsonLd';
import { breadcrumbLd } from '@/lib/seo';
import { getB2BPage, type B2BSection } from '@/lib/b2bPages';

export function b2bMetadata(path: string): Metadata {
  const p = getB2BPage(path);
  return {
    title: { absolute: p.title },
    description: p.description,
    alternates: { canonical: p.path },
    openGraph: { type: 'website', url: p.path, siteName: 'Meterbolic', locale: 'en_GB', title: p.title, description: p.description },
    twitter: { card: 'summary_large_image', title: p.title, description: p.description },
  };
}

const card = { background: C.bgCard, border: `1px solid ${C.border}` } as const;
const h2 = { color: C.fg, fontFamily: FONT_SERIF, fontSize: 'clamp(28px, 4vw, 38px)', textWrap: 'balance' } as const;
const COLS = { 2: 'md:grid-cols-2', 3: 'md:grid-cols-2 lg:grid-cols-3', 4: 'sm:grid-cols-2 lg:grid-cols-4' } as const;

function SmartLink({ href, className, style, children }: { href: string; className?: string; style?: React.CSSProperties; children: React.ReactNode }) {
  return href.startsWith('/') ? (
    <Link href={href} className={className} style={style}>{children}</Link>
  ) : (
    <a href={href} className={className} style={style}>{children}</a>
  );
}

function SectionHead({ s }: { s: Exclude<B2BSection, { kind: 'note' }> }) {
  return (
    <div className="mb-10">
      {s.eyebrow && <p className="text-xs font-semibold tracking-wide mb-3" style={{ color: C.pillFg }}>{s.eyebrow}</p>}
      <h2 className="font-bold leading-tight" style={h2}>{s.heading}</h2>
      {s.intro && <p className="text-base sm:text-lg mt-4 max-w-3xl" style={{ color: C.muted }}>{s.intro}</p>}
    </div>
  );
}

function Section({ s, deep }: { s: B2BSection; deep: boolean }) {
  const bg = { background: deep ? C.bgDeep : C.bg };
  if (s.kind === 'note') {
    return (
      <section id={s.id} className="scroll-mt-24 px-5 sm:px-6 py-12 sm:py-16" style={bg}>
        <div className="max-w-6xl mx-auto rounded-2xl p-7 sm:p-9 flex flex-col md:flex-row md:items-center md:justify-between gap-6" style={card}>
          <div>
            <h2 className="font-bold text-xl sm:text-2xl mb-2" style={{ color: C.fg, fontFamily: FONT_SERIF }}>{s.heading}</h2>
            <p className="text-sm sm:text-base leading-relaxed max-w-3xl" style={{ color: C.muted }}>{s.body}</p>
          </div>
          {s.href && s.cta && (
            <SmartLink href={s.href} className="inline-flex items-center gap-2 text-sm font-semibold shrink-0 hover:underline" style={{ color: C.primary }}>
              {s.cta} <ArrowRight className="h-4 w-4" aria-hidden />
            </SmartLink>
          )}
        </div>
      </section>
    );
  }
  return (
    <section id={s.id} className="scroll-mt-24 px-5 sm:px-6 py-16 sm:py-24" style={bg}>
      <div className="max-w-6xl mx-auto">
        <SectionHead s={s} />
        {s.kind === 'cards' && (
          <div className={`grid grid-cols-1 ${COLS[s.cols ?? 3]} gap-5`}>
            {s.items.map((it) => {
              const inner = (
                <>
                  {it.tag && (
                    <span className="self-start text-[11px] font-semibold px-2.5 py-1 rounded-full mb-4" style={{ background: C.pill, color: C.pillFg }}>
                      {it.tag}
                    </span>
                  )}
                  <h3 className="font-bold text-xl mb-2" style={{ color: C.fg, fontFamily: FONT_SERIF }}>{it.title}</h3>
                  <p className="text-sm leading-relaxed flex-1" style={{ color: C.muted }}>{it.body}</p>
                  {it.href && (
                    <span className="inline-flex items-center gap-1.5 text-sm font-semibold mt-5" style={{ color: C.primary }}>
                      {it.cta ?? 'Learn more'} <ArrowRight className="h-4 w-4" aria-hidden />
                    </span>
                  )}
                </>
              );
              const cls = 'rounded-2xl p-7 flex flex-col scroll-mt-28';
              return it.href ? (
                <SmartLink key={it.title} href={it.href} className={`${cls} transition-colors hover:bg-white/5`} style={card}>{inner}</SmartLink>
              ) : (
                <div key={it.title} id={it.id} className={cls} style={card}>{inner}</div>
              );
            })}
          </div>
        )}
        {s.kind === 'steps' && (
          <ol className={`grid grid-cols-1 sm:grid-cols-2 ${s.items.length > 5 ? 'lg:grid-cols-3' : s.items.length === 5 ? 'lg:grid-cols-5' : 'lg:grid-cols-4'} gap-5`}>
            {s.items.map((it, i) => (
              <li key={it.title} className="rounded-2xl p-6" style={card}>
                <div className="w-10 h-10 rounded-xl flex items-center justify-center font-bold mb-4" style={{ background: C.primary, color: C.primaryFg }}>
                  {i + 1}
                </div>
                <h3 className="font-bold text-lg mb-1.5" style={{ color: C.fg, fontFamily: FONT_SERIF }}>{it.title}</h3>
                <p className="text-sm leading-relaxed" style={{ color: C.muted }}>{it.body}</p>
              </li>
            ))}
          </ol>
        )}
        {s.kind === 'rows' && (
          <dl className="rounded-2xl overflow-hidden" style={card}>
            {s.rows.map(([k, v], i) => (
              <div key={k} className="grid grid-cols-1 sm:grid-cols-[minmax(0,1fr)_minmax(0,2.2fr)] gap-1 sm:gap-6 px-6 py-4 text-sm" style={{ borderTop: i ? `1px solid ${C.border}` : undefined }}>
                <dt className="font-semibold" style={{ color: C.fg }}>{k}</dt>
                <dd style={{ color: C.muted }}>{v}</dd>
              </div>
            ))}
          </dl>
        )}
      </div>
    </section>
  );
}

export default function B2BPage({ path }: { path: string }) {
  const p = getB2BPage(path);
  return (
    <main className="min-h-screen flex flex-col" style={{ background: C.bg, color: C.fg }}>
      <JsonLd data={breadcrumbLd(p.crumbs)} />
      <Navbar />

      <section className="px-5 sm:px-6 pt-24 sm:pt-28 pb-16 sm:pb-20">
        <div className="max-w-6xl mx-auto">
          <nav aria-label="Breadcrumb" className="mb-8">
            <ol className="flex flex-wrap items-center gap-1 text-xs" style={{ color: C.muted }}>
              <li><Link href="/" className="hover:underline">Home</Link></li>
              {p.crumbs.map((c, i) => (
                <li key={c.path} className="flex items-center gap-1">
                  <ChevronRight className="h-3 w-3" aria-hidden />
                  {i === p.crumbs.length - 1 ? (
                    <span aria-current="page" style={{ color: C.fg }}>{c.name}</span>
                  ) : (
                    <Link href={c.path} className="hover:underline">{c.name}</Link>
                  )}
                </li>
              ))}
            </ol>
          </nav>
          <p className="text-xs font-semibold tracking-widest uppercase mb-4" style={{ color: C.pillFg }}>{p.kicker}</p>
          <h1 className="font-extrabold mb-6 leading-[1.08] max-w-4xl" style={{ color: C.fg, fontFamily: FONT_SERIF, fontSize: 'clamp(36px, 6vw, 64px)', textWrap: 'balance' }}>
            {p.h1}{p.h1Accent && <> <span style={{ color: C.primary }}>{p.h1Accent}</span></>}.
          </h1>
          <p className="text-base sm:text-lg max-w-3xl mb-8" style={{ color: C.muted }}>{p.intro}</p>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-3">
            <Link href={p.cta.href} className="inline-flex items-center justify-center gap-2 rounded-xl font-semibold px-8 py-4 text-base transition-opacity hover:opacity-90" style={{ background: C.primary, color: C.primaryFg }}>
              {p.cta.label} <ArrowRight className="h-4 w-4" />
            </Link>
            {p.secondary && (
              <Link href={p.secondary.href} className="text-sm font-semibold hover:underline" style={{ color: C.fg }}>
                {p.secondary.label} →
              </Link>
            )}
          </div>
        </div>
      </section>

      {p.sections.map((s, i) => <Section key={i} s={s} deep={i % 2 === 0} />)}

      {p.faq && <FaqSection items={p.faq} deep={p.sections.length % 2 === 0} />}

      <section className="px-5 sm:px-6 py-16 sm:py-24" style={{ background: C.bgDeep }}>
        <div className="max-w-6xl mx-auto rounded-2xl p-8 sm:p-10 flex flex-col md:flex-row md:items-center md:justify-between gap-6" style={{ ...card, border: `1px solid ${C.primary}` }}>
          <div>
            <h2 className="font-bold leading-tight mb-2" style={{ ...h2, fontSize: 'clamp(24px, 3vw, 32px)' }}>{p.closing.heading}</h2>
            <p className="text-sm sm:text-base max-w-2xl" style={{ color: C.muted }}>{p.closing.body}</p>
          </div>
          <Link href={p.closing.cta.href} className="inline-flex items-center justify-center gap-2 rounded-xl font-semibold px-8 py-4 text-base transition-opacity hover:opacity-90 shrink-0" style={{ background: C.primary, color: C.primaryFg }}>
            {p.closing.cta.label} <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>

      <Footer />
    </main>
  );
}
