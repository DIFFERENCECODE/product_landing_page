// Dedicated device pages: /products/cgm, /products/clm, /products/lipid-meter.
// Content lives in lib/deviceProducts.ts; buying happens on the shop.
import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowRight, Check } from 'lucide-react';
import { C, FONT_SERIF } from '@/lib/design-tokens';
import { Navbar, Footer } from '@/components/MarketingLandingPage';
import { FaqSection } from '@/components/FaqSection';
import { JsonLd } from '@/components/JsonLd';
import { breadcrumbLd, SITE_URL, ORG_ID, LIPID_KIT_PRODUCT_LD } from '@/lib/seo';
import ProductViewer3D from '@/components/ProductViewer3D';
import { LocalPriceText, TradePriceLine } from '@/components/LocalPrice';
import { DEVICE_PRODUCTS, getDeviceProduct } from '@/lib/deviceProducts';

export function generateStaticParams() {
  return DEVICE_PRODUCTS.map((p) => ({ slug: p.slug }));
}
export const dynamicParams = false;

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const p = getDeviceProduct((await params).slug);
  if (!p) return {};
  const title = `${p.navLabel} | Meo by Meterbolic`;
  return {
    title: { absolute: title },
    description: p.summary,
    alternates: { canonical: `/products/${p.slug}` },
    openGraph: { type: 'website', url: `/products/${p.slug}`, title, description: p.summary, images: [p.images[0].src] },
  };
}

const card = { background: C.bgCard, border: `1px solid ${C.border}` } as const;
const h2 = { color: C.fg, fontFamily: FONT_SERIF, fontSize: 'clamp(28px, 4vw, 38px)', textWrap: 'balance' } as const;

export default async function DeviceProductPage({ params }: { params: Promise<{ slug: string }> }) {
  const p = getDeviceProduct((await params).slug);
  if (!p) notFound();
  const others = DEVICE_PRODUCTS.filter((o) => o.slug !== p.slug);

  return (
    <main className="min-h-screen flex flex-col" style={{ background: C.bg, color: C.fg }}>
      <JsonLd
        data={[
          breadcrumbLd([{ name: p.navLabel, path: `/products/${p.slug}` }]),
          ...(p.slug === 'lipid-meter' ? [LIPID_KIT_PRODUCT_LD] : []),
          ...(p.modelSrc
            ? [
                {
                  '@context': 'https://schema.org',
                  '@type': '3DModel',
                  '@id': `${SITE_URL}/products/${p.slug}#model`,
                  name: `${p.navLabel} (interactive 3D model)`,
                  isPartOf: `${SITE_URL}/products/${p.slug}`,
                  creator: { '@id': ORG_ID },
                  ...(p.modelPoster ? { image: `${SITE_URL}${p.modelPoster}` } : {}),
                  encoding: [{ '@type': 'MediaObject', contentUrl: `${SITE_URL}${p.modelSrc}`, encodingFormat: 'model/gltf-binary' }],
                },
              ]
            : []),
        ]}
      />
      <Navbar />

      {/* Hero: full-bleed 3D stage with the copy and call-outs laid over it */}
      <ProductViewer3D
        shape={p.shape}
        modelSrc={p.modelSrc}
        label={p.navLabel}
        details={p.details}
        poster={p.modelPoster}
        rotation={p.modelRotation}
        heroImage={p.heroImage}
        hero={{
          mark: p.slug.split('-')[0].toUpperCase(),
          kicker: p.kicker,
          title: p.title,
          titleAccent: p.titleAccent,
          summary: p.summary,
          price: p.price,
          priceNote: p.priceNote,
          prices: p.prices,
          shopUrl: p.shopUrl,
          cta: p.status === 'coming-soon' ? 'Register interest' : undefined,
        }}
      />

      {/* Highlights */}
      <section className="px-5 sm:px-6 py-12 sm:py-16" style={{ background: C.bgDeep }}>
        <div className="max-w-6xl mx-auto grid grid-cols-2 lg:grid-cols-4 gap-4">
          {p.highlights.map((h) => (
            <div key={h.label} className="rounded-2xl p-6 text-center" style={card}>
              <div className="font-extrabold mb-1.5 leading-none" style={{ color: C.primary, fontFamily: FONT_SERIF, fontSize: 'clamp(26px, 3.4vw, 40px)' }}>
                {h.value}
              </div>
              <p className="text-sm" style={{ color: C.muted }}>{h.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Why + features */}
      <section className="px-5 sm:px-6 py-16 sm:py-24">
        <div className="max-w-6xl mx-auto">
          <h2 className="font-bold mb-10 leading-tight" style={h2}>Why use it.</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-10">
            {p.why.map((w) => (
              <div key={w.title} className="rounded-2xl p-7" style={card}>
                <h3 className="font-bold text-lg mb-2" style={{ color: C.fg, fontFamily: FONT_SERIF }}>{w.title}</h3>
                <p className="text-sm leading-relaxed" style={{ color: C.muted }}>{w.body}</p>
              </div>
            ))}
          </div>
          <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-3">
            {p.features.map((f) => (
              <li key={f} className="flex items-start gap-2.5 text-sm" style={{ color: C.fg }}>
                <Check className="h-4 w-4 mt-0.5 shrink-0" style={{ color: C.primary }} aria-hidden />
                {f}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Photos */}
      <section className="px-5 sm:px-6 py-16 sm:py-24" style={{ background: C.bgDeep }}>
        <div className="max-w-6xl mx-auto">
          <h2 className="font-bold mb-10 leading-tight" style={h2}>A closer look.</h2>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {p.images.map((img) => (
              <div key={img.src} className="rounded-2xl overflow-hidden aspect-square" style={{ ...card, background: '#fff' }}>
                <Image src={img.src} alt={img.alt} width={600} height={600} className="w-full h-full object-cover" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="px-5 sm:px-6 py-16 sm:py-24">
        <div className="max-w-6xl mx-auto">
          <h2 className="font-bold mb-10 leading-tight" style={h2}>How it works.</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {p.steps.map((s, i) => (
              <div key={s.title} className="rounded-2xl p-6" style={card}>
                <div className="w-10 h-10 rounded-xl flex items-center justify-center font-bold mb-4" style={{ background: C.primary, color: C.primaryFg }}>
                  {i + 1}
                </div>
                <h3 className="font-bold text-lg mb-1.5" style={{ color: C.fg, fontFamily: FONT_SERIF }}>{s.title}</h3>
                <p className="text-sm leading-relaxed" style={{ color: C.muted }}>{s.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Specs */}
      <section id="specs" className="scroll-mt-24 px-5 sm:px-6 py-16 sm:py-24" style={{ background: C.bgDeep }}>
        <div className="max-w-6xl mx-auto">
          <h2 className="font-bold mb-10 leading-tight" style={h2}>Specifications.</h2>
          <dl className="rounded-2xl overflow-hidden" style={card}>
            {p.specs.map(([k, v], i) => (
              <div
                key={k}
                className="grid grid-cols-[minmax(0,1fr)_minmax(0,1.6fr)] gap-4 px-6 py-4 text-sm"
                style={{ borderTop: i ? `1px solid ${C.border}` : undefined }}
              >
                <dt style={{ color: C.muted }}>{k}</dt>
                <dd className="font-semibold" style={{ color: C.fg }}>{v}</dd>
              </div>
            ))}
          </dl>
          <p className="text-xs mt-5" style={{ color: C.muted }}>{p.disclaimer}</p>
        </div>
      </section>

      <FaqSection items={p.faq} />

      {/* Buy + siblings */}
      <section className="px-5 sm:px-6 py-16 sm:py-24" style={{ background: C.bgDeep }}>
        <div className="max-w-6xl mx-auto">
          <div className="rounded-2xl p-8 sm:p-10 flex flex-col md:flex-row md:items-center md:justify-between gap-6 mb-6" style={{ ...card, border: `1px solid ${C.primary}` }}>
            <div>
              <h2 className="font-bold leading-tight mb-2" style={{ ...h2, fontSize: 'clamp(24px, 3vw, 32px)' }}>
                {p.navLabel} · <LocalPriceText prices={p.prices} fallback={p.price} />
              </h2>
              <p className="text-sm" style={{ color: C.muted }}>
                <LocalPriceText prices={p.prices} fallback={p.priceNote} field="note" />. {p.status === 'coming-soon' ? 'We will email you when there is something to order.' : 'Price and stock are confirmed in the shop.'}
              </p>
              <TradePriceLine prices={p.prices} className="text-sm mt-2" />
            </div>
            <a
              href={p.shopUrl}
              className="inline-flex items-center justify-center gap-2 rounded-xl font-semibold px-8 py-4 text-base transition-opacity hover:opacity-90 shrink-0"
              style={{ background: C.primary, color: C.primaryFg }}
            >
              {p.status === 'coming-soon' ? 'Register interest' : 'Buy in the shop'} <ArrowRight className="h-4 w-4" />
            </a>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {others.map((o) => (
              <Link key={o.slug} href={`/products/${o.slug}`} className="rounded-2xl p-5 flex items-center gap-5 transition-colors hover:bg-white/5" style={card}>
                <div className="w-20 h-20 rounded-xl overflow-hidden shrink-0" style={{ background: '#fff' }}>
                  <Image src={o.images[0].src} alt="" width={160} height={160} className="w-full h-full object-cover" />
                </div>
                <div className="min-w-0">
                  <p className="font-bold text-lg" style={{ color: C.fg, fontFamily: FONT_SERIF }}>{o.navLabel}</p>
                  <p className="text-sm" style={{ color: C.muted }}>{o.navHint}</p>
                </div>
                <ArrowRight className="h-5 w-5 ml-auto shrink-0" style={{ color: C.primary }} aria-hidden />
              </Link>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
