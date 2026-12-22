// ─────────────────────────────────────────────────────────────────────
// /devices — the whole MEO hardware line-up on one page, every device as
// an interactive 3D model (or, where only a studio render exists yet, as
// a cut-out render). Each card links to its product page where one
// exists. Models and renders are illustrative concepts, and the page
// says so; prices and stock live in the shop.
// ─────────────────────────────────────────────────────────────────────
import type { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { C, FONT_SERIF } from '@/lib/design-tokens';
import { Navbar, Footer } from '@/components/MarketingLandingPage';
import { FaqSection } from '@/components/FaqSection';
import { JsonLd } from '@/components/JsonLd';
import { ProductModel3D } from '@/components/ProductModel3D';
import { breadcrumbLd, webPageLd, SITE_URL, ORG_ID } from '@/lib/seo';
import { SHOP_URL } from '@/lib/siteLinks';

const PAGE_TITLE = 'MEO devices: the whole line-up in interactive 3D | Meterbolic';
const PAGE_DESCRIPTION =
  'Every MEO device in one place: the 5-in-1 lipid meter, the Syai CGM kit, the Instara lactate sensor, the Instara CGM, ketone sensors and the Hydration Pod, as interactive 3D models you can rotate and zoom.';

export const metadata: Metadata = {
  title: { absolute: PAGE_TITLE },
  description: PAGE_DESCRIPTION,
  alternates: { canonical: '/devices' },
  openGraph: { type: 'website', url: '/devices', siteName: 'Meterbolic', locale: 'en_GB', title: PAGE_TITLE, description: PAGE_DESCRIPTION },
  twitter: { card: 'summary_large_image', title: PAGE_TITLE, description: PAGE_DESCRIPTION },
};

type Status = 'available' | 'development' | 'component';

type Device = {
  id: string;
  name: string;
  status: Status;
  blurb: string;
  href?: string;
  model?: { src: string; poster: string; orbit?: string };
  image?: { src: string; alt: string };
  alt: string;
};

const STATUS_LABEL: Record<Status, string> = {
  available: 'Available in the shop',
  development: 'In development',
  component: 'Part of a kit',
};

const DEVICES: readonly Device[] = [
  {
    id: 'lipid-meter',
    name: 'Lipid Meter',
    status: 'available',
    blurb: 'Total cholesterol, HDL, LDL and triglycerides from one finger-prick, read by Meo.',
    href: '/products/lipid-meter',
    model: { src: '/models/meo-lipid-meter-v2.glb', poster: '/models/meo-lipid-meter-poster.webp' },
    alt: '3D model of the MEO 5-in-1 lipid meter: blue and white handheld meter with display and test-strip port',
  },
  {
    id: 'cgm-set',
    name: 'Syai Ultra CGM kit',
    status: 'available',
    blurb: 'Applicator and 14-day sensor: glucose day and night, no finger pricks.',
    href: '/products/cgm',
    model: { src: '/models/meo-cgm-set-v2.glb', poster: '/models/meo-cgm-set-poster.webp' },
    alt: '3D model of the MEO continuous glucose monitor applicator with its round sensor',
  },
  {
    id: 'cgm-sensor',
    name: 'CGM sensor',
    status: 'component',
    blurb: 'The 14-day sensor on its adhesive patch, as worn on the upper arm.',
    href: '/products/cgm',
    model: { src: '/models/meo-cgm-sensor-v2.glb', poster: '/models/meo-cgm-sensor-poster.webp', orbit: '-20deg 60deg auto' },
    alt: '3D model of the round MEO continuous glucose sensor on its adhesive patch',
  },
  {
    id: 'cgm-applicator',
    name: 'CGM applicator',
    status: 'component',
    blurb: 'One-click applicator that places the sensor.',
    href: '/products/cgm',
    model: { src: '/models/meo-cgm-applicator-v2.glb', poster: '/models/meo-cgm-applicator-poster.webp' },
    alt: '3D model of the MEO CGM applicator, a white capsule with a violet ring',
  },
  {
    id: 'clm-set',
    name: 'Instara-L1 lactate kit',
    status: 'available',
    blurb: '7-day continuous lactate for training: sensor patch and reader.',
    href: '/products/clm',
    model: { src: '/models/meo-clm-set-v2.glb', poster: '/models/meo-clm-set-poster.webp' },
    alt: '3D model of the MEO continuous lactate meter: a sensor patch beside its cream reader',
  },
  {
    id: 'clm-sensor',
    name: 'Lactate sensor patch',
    status: 'component',
    blurb: 'The 7-day sensor patch worn on the back of the upper arm.',
    href: '/products/clm',
    model: { src: '/models/meo-clm-sensor-v2.glb', poster: '/models/meo-clm-sensor-poster.webp' },
    alt: '3D model of the MEO lactate sensor patch, a rounded rectangle on an adhesive',
  },
  {
    id: 'instara-cgm',
    name: 'Instara CGM',
    status: 'development',
    blurb: 'A reader-based continuous glucose monitor, in development.',
    href: '/products/instara-cgm',
    model: { src: '/models/meo-reader-v2.glb', poster: '/models/meo-reader-poster.webp' },
    alt: '3D model of the MEO reader: a cream pod with a round button and a sand-coloured base',
  },
  {
    id: 'hydration-pod',
    name: 'Hydration Pod',
    status: 'development',
    blurb: 'A bottle designed to log what you drink into Meo.',
    href: '/products/hydration-pod',
    model: { src: '/models/meterbolic-hydration-pod-v2.glb', poster: '/models/meterbolic-hydration-pod-poster.webp', orbit: '35deg 78deg auto' },
    alt: '3D model of the Meterbolic Hydration Pod: a teal capsule-shaped bottle with a removable lid',
  },
  {
    id: 'wearable-ketone',
    name: 'Wearable ketone sensor',
    status: 'development',
    blurb: 'Continuous ketones from a wearable, in development.',
    href: '/products/wearable-ketone',
    image: { src: '/products/studio/wearable-ketone-front-three-quarter.png', alt: 'Studio concept render of the MEO wearable ketone sensor and its capsule' },
    alt: 'Studio concept render of the MEO wearable ketone sensor',
  },
  {
    id: 'handheld-ketone',
    name: 'Handheld ketone meter',
    status: 'development',
    blurb: 'Blood ketones from a finger-prick strip, in development.',
    href: '/products/handheld-ketone',
    image: { src: '/products/studio/handheld-ketone-front-three-quarter.png', alt: 'Studio concept render of the MEO handheld ketone meter with a test strip' },
    alt: 'Studio concept render of the MEO handheld ketone meter',
  },
] as const;

const DEVICES_FAQ = [
  {
    q: 'Are these the exact devices I would receive?',
    a: 'They are illustrative 3D models and studio concept renders made to show the form of each device and the parts you interact with. Shipped units can differ in colour and detail, and anything marked in development may change before launch.',
  },
  {
    q: 'Which devices can I buy today?',
    a: 'The 5-in-1 lipid meter, the Syai Ultra continuous glucose monitor and the Instara-L1 continuous lactate meter are in the shop, which holds current prices and stock. The Instara CGM, the ketone devices and the Hydration Pod are in development.',
  },
  {
    q: 'Do all the devices work with the Meo app?',
    a: 'That is the point of the line-up: readings from every device land in the same Meo timeline, next to your steps, sleep and the markers Meo computes, and the AI explains what moved.',
  },
  {
    q: 'Can I see a device in augmented reality?',
    a: 'On a phone that supports AR, the phone icon on a model opens it in your own room at true scale. On other devices you can rotate, zoom and go fullscreen.',
  },
] as const;

const LD = [
  breadcrumbLd([{ name: 'Devices', path: '/devices' }]),
  webPageLd('CollectionPage', 'MEO devices', PAGE_DESCRIPTION, '/devices'),
  {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    '@id': `${SITE_URL}/devices#list`,
    name: 'MEO device line-up',
    itemListElement: DEVICES.map((d, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      item: d.model
        ? {
            '@type': '3DModel',
            name: `${d.name} (3D model)`,
            url: d.href ? `${SITE_URL}${d.href}` : `${SITE_URL}/devices#${d.id}`,
            image: `${SITE_URL}${d.model.poster}`,
            creator: { '@id': ORG_ID },
            encoding: [{ '@type': 'MediaObject', contentUrl: `${SITE_URL}${d.model.src}`, encodingFormat: 'model/gltf-binary' }],
          }
        : {
            '@type': 'ImageObject',
            name: d.name,
            url: d.href ? `${SITE_URL}${d.href}` : `${SITE_URL}/devices#${d.id}`,
            contentUrl: `${SITE_URL}${d.image?.src ?? ''}`,
            creator: { '@id': ORG_ID },
          },
    })),
  },
];

function StatusChip({ status }: { status: Status }) {
  const live = status === 'available';
  return (
    <span
      className="inline-flex items-center gap-1.5 text-[11px] font-semibold tracking-wide uppercase px-2.5 py-1 rounded-full"
      style={{ background: live ? C.pill : 'rgba(255,255,255,0.06)', color: live ? C.pillFg : C.muted, border: `1px solid ${live ? 'rgba(164,214,94,0.35)' : C.border}` }}
    >
      <span className="w-1.5 h-1.5 rounded-full" style={{ background: live ? C.primary : C.muted }} aria-hidden />
      {STATUS_LABEL[status]}
    </span>
  );
}

export default function DevicesPage() {
  return (
    <main className="min-h-screen" style={{ background: C.bg, color: C.fg }}>
      <JsonLd data={LD} />
      <Navbar />

      <div className="px-5 sm:px-6 pt-20 max-w-6xl mx-auto">
        <Link href="/" className="inline-flex items-center gap-2 text-sm hover:underline" style={{ color: C.muted }}>
          <ArrowLeft className="h-4 w-4" />
          Back to home
        </Link>
      </div>

      <section className="pt-8 pb-10 px-5 sm:px-6">
        <div className="max-w-3xl mx-auto text-center">
          <p className="text-xs font-semibold tracking-wide mb-3" style={{ color: C.pillFg }}>
            THE MEO HARDWARE LINE
          </p>
          <h1
            className="font-bold mb-5 leading-tight"
            style={{ color: C.fg, fontFamily: FONT_SERIF, fontSize: 'clamp(34px, 5vw, 56px)', textWrap: 'balance' }}
          >
            Every device, in 3D. Pick one up.
          </h1>
          <p className="text-lg leading-relaxed" style={{ color: C.muted }}>
            Meters, sensors and the devices we are building next, all feeding the same Meo timeline. Drag to rotate,
            pinch to zoom, tap the phone icon to see one in your room.
          </p>
        </div>
      </section>

      <section className="pb-16 sm:pb-24 px-5 sm:px-6">
        <div className="max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {DEVICES.map((d) => (
            <article key={d.id} id={d.id} className="rounded-2xl p-4 flex flex-col scroll-mt-24" style={{ background: C.bgCard, border: `1px solid ${C.border}` }}>
              {d.model ? (
                <ProductModel3D src={d.model.src} poster={d.model.poster} alt={d.alt} cameraOrbit={d.model.orbit} />
              ) : d.image ? (
                <figure className="m-0">
                  <div
                    className="relative w-full overflow-hidden rounded-2xl flex items-center justify-center"
                    style={{ aspectRatio: '1 / 1', background: 'radial-gradient(80% 70% at 50% 40%, rgba(164,214,94,0.10), rgba(20,55,48,0.9))', border: `1px solid ${C.border}` }}
                  >
                    <Image src={d.image.src} alt={d.image.alt} width={627} height={627} className="w-full h-full object-contain p-6" />
                  </div>
                  <figcaption className="mt-2 text-[11px] text-center" style={{ color: C.muted }}>
                    Studio concept render · 3D model to follow
                  </figcaption>
                </figure>
              ) : null}
              <div className="mt-4 flex items-start justify-between gap-3">
                <h2 className="font-bold text-lg leading-tight" style={{ color: C.fg, fontFamily: FONT_SERIF }}>
                  {d.name}
                </h2>
                <StatusChip status={d.status} />
              </div>
              <p className="text-sm leading-relaxed mt-2 flex-1" style={{ color: C.muted }}>
                {d.blurb}
              </p>
              {d.href && (
                <Link href={d.href} className="mt-4 inline-flex items-center gap-2 text-sm font-semibold hover:underline" style={{ color: C.primary }}>
                  {d.status === 'component' ? 'See the kit' : 'See the device'} <ArrowRight className="h-4 w-4" />
                </Link>
              )}
            </article>
          ))}
        </div>
        <p className="max-w-6xl mx-auto mt-8 text-xs leading-relaxed" style={{ color: C.muted }}>
          All models and renders are illustrative MEO studio concepts, not final product photographs. Shipped units can
          differ in colour and detail. Prices and stock are confirmed in the{' '}
          <a href={SHOP_URL} className="underline" style={{ color: C.primary }}>
            shop
          </a>
          .
        </p>
      </section>

      <FaqSection items={DEVICES_FAQ} heading="Devices: frequently asked questions" eyebrow="FAQ" deep />
      <Footer />
    </main>
  );
}
