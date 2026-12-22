// Device product pages (/products/[slug]). Facts are taken from the
// matching listing on shop.meterbolic.com — the shop stays the source
// of truth for price and stock, so every page links back to it.
import { SHOP_URL } from '@/lib/siteLinks';

/** Per-currency prices for products sold in more than one currency (see lib/currency.ts). */
export type LocalPrices = Record<'GBP' | 'EUR', {
  price: string;
  note: string;
  /** Volume price for coaches, trainers and clubs. */
  trade?: { label: string; cta: string; href: string };
}>;

export type DeviceShape = 'sensor-round' | 'sensor-oval' | 'meter';

export interface DeviceProduct {
  slug: string;
  /** Short name used in the nav and breadcrumbs. */
  navLabel: string;
  navHint: string;
  kicker: string;
  title: string;
  titleAccent: string;
  summary: string;
  price: string;
  priceNote: string;
  /** When set, the page shows the visitor's currency (EU → EUR) instead of price/priceNote. */
  prices?: LocalPrices;
  shopUrl: string;
  shape: DeviceShape;
  /** Optional GLB/GLTF under /public/models — replaces the built-in illustration. */
  modelSrc?: string;
  /** Still image shown while the 3D model loads, and instead of it without WebGL. */
  modelPoster?: string;
  /** Rotation (radians, XYZ) applied to the model so it sits like the illustration (face up). */
  modelRotation?: [number, number, number];
  /** Products still in development show "Register interest" instead of a buy button. */
  status?: 'available' | 'coming-soon';
  /** Hero visual for products without a 3D model yet: a cut-out render shown in the stage. */
  heroImage?: string;
  images: { src: string; alt: string }[];
  highlights: { value: string; label: string }[];
  why: { title: string; body: string }[];
  features: string[];
  steps: { title: string; body: string }[];
  specs: [string, string][];
  /** Zoomed call-outs shown on the 3D illustration. */
  details: { title: string; body: string }[];
  faq: { q: string; a: string }[];
  disclaimer: string;
}

export const DEVICE_PRODUCTS: DeviceProduct[] = [
  {
    slug: 'cgm',
    navLabel: 'Continuous Glucose Monitor',
    navHint: '14-day sensor, no finger pricks',
    kicker: 'CGM · Syai Ultra',
    title: 'Your glucose curve,',
    titleAccent: 'day and night',
    summary:
      'A 14-day continuous glucose monitor. A small sensor on your upper arm sends real-time glucose readings and trends to your phone and compatible smartwatch, with no routine finger pricks and no calibration.',
    price: '£55',
    priceNote: 'per 14-day sensor · £45 on subscription',
    shopUrl: `${SHOP_URL}products/syai-ultra-continuous-glucose-monitor-14-day-sensor`,
    shape: 'sensor-round',
    modelSrc: '/models/meo-cgm-set-v2.glb',
    modelPoster: '/models/meo-cgm-set-poster.webp',
    images: [
      { src: '/products/cgm-1.jpg', alt: 'Syai Ultra continuous glucose monitor sensor' },
      { src: '/products/cgm-2.jpg', alt: 'Syai Ultra CGM in use' },
      { src: '/products/cgm-3.jpg', alt: 'Syai Ultra CGM app view' },
      { src: '/products/cgm-4.jpg', alt: 'Syai Ultra CGM kit contents' },
      { src: '/products/studio/syai-cgm-front-three-quarter.png', alt: 'MEO studio concept render of the Syai CGM applicator and sensor, front three-quarter view' },
      { src: '/products/studio/syai-cgm-front.png', alt: 'MEO studio concept render of the Syai CGM applicator and sensor, front view' },
      { src: '/products/studio/syai-cgm-profile.png', alt: 'MEO studio concept render of the Syai CGM applicator and sensor, profile view' },
      { src: '/products/studio/syai-cgm-rear-three-quarter.png', alt: 'MEO studio concept render of the Syai CGM applicator and sensor, rear three-quarter view' },
    ],
    highlights: [
      { value: '14 days', label: 'continuous data per sensor' },
      { value: '3.6 mm', label: 'thin, 19.3 mm across, 1.3 g' },
      { value: '30 min', label: 'warm-up after applying' },
      { value: 'IP28', label: 'water and dust protection' },
    ],
    why: [
      { title: 'See the whole curve', body: 'Every meal, workout and night of sleep, not one reading at one moment.' },
      { title: 'No finger pricks', body: 'Factory-calibrated, so there is nothing to calibrate during wear.' },
      { title: 'On your phone and wrist', body: 'Live glucose, trend arrows and alerts in the app, with smartwatch pairing.' },
    ],
    features: [
      'Real-time readings, trend arrows and alerts',
      'Works with iOS 13.0+ and Android 8.1+',
      'Smart Food Log and Voice Log in the companion app',
      'One-click applicator',
      'Shower-proof (IP28)',
      'Includes sensor, applicator, overpatch and alcohol wipe',
    ],
    steps: [
      { title: 'Apply', body: 'Place the sensor on clean, dry skin on your upper arm with the applicator.' },
      { title: 'Activate', body: 'Pair it in the companion app and wait for the 30-minute warm-up.' },
      { title: 'Wear', body: 'Glucose readings arrive continuously for up to 14 days.' },
      { title: 'Review', body: 'Follow trends and see how food, sleep, stress and exercise move your glucose.' },
    ],
    specs: [
      ['Wear time', 'Up to 14 days'],
      ['Calibration', 'Factory-calibrated'],
      ['Warm-up', '30 minutes'],
      ['Sensor size', '19.3 mm diameter × 3.6 mm'],
      ['Weight', '1.3 g'],
      ['Protection', 'IP28'],
      ['Phone support', 'iOS 13.0+, Android 8.1+'],
    ],
    details: [
      { title: 'Low profile', body: 'Only 3.6 mm thick, so it sits flat under a sleeve.' },
      { title: 'Sealed housing', body: 'IP28 protection for showers and training.' },
      { title: 'Skin adhesive', body: 'Worn on the upper arm, with an overpatch in the box.' },
    ],
    faq: [
      {
        q: 'Do I need a prescription?',
        a: 'No. You can order the sensor online from the Meterbolic shop without a prescription.',
      },
      {
        q: 'Will I still need finger-prick checks?',
        a: 'As with any continuous glucose monitor, a finger-prick check may still help when glucose is changing quickly, when your symptoms do not match the sensor reading, or whenever your healthcare provider advises one.',
      },
      {
        q: 'Can I return a sensor?',
        a: 'Because this is a single-use, skin-applied sensor, opened or applied sensors may not be eligible for the standard 30-day money-back guarantee. Contact us before returning one.',
      },
    ],
    disclaimer:
      'A monitoring tool, not a replacement for professional medical testing. Talk to your GP about any results that concern you.',
  },
  {
    slug: 'clm',
    navLabel: 'Continuous Lactate Meter',
    navHint: '7-day sensor for training',
    kicker: 'CLM · Instara-L1',
    title: 'Your lactate curve,',
    titleAccent: 'minute by minute',
    summary:
      'A 7-day continuous lactate meter for athletes and coaches. A small sensor on your upper arm records lactate every minute and sends it to your phone, so you see the full curve without finger pricks.',
    price: '£169',
    priceNote: 'per 7-day sensor',
    prices: {
      GBP: {
        price: '£169',
        note: 'per 7-day sensor',
        trade: { label: 'Coach, trainer or sports club? £104 per sensor on team and volume orders.', cta: 'Ask for team pricing', href: 'mailto:info@meterbolic.com?subject=CLM%20team%20and%20club%20pricing' },
      },
      EUR: {
        price: '€199',
        note: 'per 7-day sensor',
        trade: { label: 'Coach, trainer or sports club? €122 per sensor on team and volume orders.', cta: 'Ask for team pricing', href: 'mailto:info@meterbolic.com?subject=CLM%20team%20and%20club%20pricing' },
      },
    },
    shopUrl: `${SHOP_URL}products/continuous-lactate-monitor`,
    shape: 'sensor-oval',
    modelSrc: '/models/meo-clm-set-v2.glb',
    modelPoster: '/models/meo-clm-set-poster.webp',
    images: [
      { src: '/products/clm-1.jpg', alt: 'Instara-L1 continuous lactate meter' },
      { src: '/products/clm-2.jpg', alt: 'Instara-L1 sensor and applicator' },
      { src: '/products/clm-3.jpg', alt: 'Instara-L1 app showing real-time lactate' },
      { src: '/products/clm-4.jpg', alt: 'Runner training with the Instara-L1 sensor' },
      { src: '/products/studio/clm-front-three-quarter.png', alt: 'MEO studio concept render of the continuous lactate meter sensor and reader, front three-quarter view' },
      { src: '/products/studio/clm-front.png', alt: 'MEO studio concept render of the continuous lactate meter sensor and reader, front view' },
      { src: '/products/studio/clm-profile.png', alt: 'MEO studio concept render of the continuous lactate meter sensor and reader, profile view' },
      { src: '/products/studio/clm-rear-three-quarter.png', alt: 'MEO studio concept render of the continuous lactate meter sensor and reader, rear three-quarter view' },
    ],
    highlights: [
      { value: '7 days', label: 'continuous lactate per sensor' },
      { value: '1 min', label: 'between readings' },
      { value: '15 min', label: 'warm-up after applying' },
      { value: 'IPX8', label: 'waterproof' },
    ],
    why: [
      { title: 'Train in the right zone', body: 'See when intensity moves through your aerobic and threshold ranges.' },
      { title: 'Find your threshold', body: 'Spot the intensity where effort turns anaerobic and build sessions around it.' },
      { title: 'Recover with data', body: 'Watch lactate return to baseline so you know when you are ready to go again.' },
    ],
    features: [
      'Peak, AUC and Recovery Time for every session',
      '1H, 3H and 12H views',
      'No finger pricks during wear',
      'Pairs with your phone or smartwatch',
      'IPX8 waterproof for sweat, rain, showers and water sports',
      'CE certified',
    ],
    steps: [
      { title: 'Apply', body: 'Use the applicator to place the sensor on the back of your upper arm.' },
      { title: 'Pair', body: 'Connect the sensor to the Instara-L1 app on your phone or smartwatch.' },
      { title: 'Train', body: 'After a 15-minute warm-up, lactate is recorded every minute for up to 7 days.' },
      { title: 'Review', body: 'Check Peak, AUC and Recovery Time after each session and track changes over time.' },
    ],
    specs: [
      ['Measurement', 'Lactate trend (mmol/L)'],
      ['Wear time', 'Up to 7 days'],
      ['Data interval', 'Once every minute'],
      ['Warm-up', '15 minutes'],
      ['Sensor size', '27.5 × 20 × 4.5 mm'],
      ['Waterproof rating', 'IPX8'],
      ['Intended use', 'Sports science'],
      ['Certification', 'CE'],
    ],
    details: [
      { title: 'Compact housing', body: '27.5 × 20 × 4.5 mm on the back of the upper arm.' },
      { title: 'Waterproof seal', body: 'IPX8 for sweat, rain, showers and water sports.' },
      { title: 'Minute-level data', body: 'One reading every minute, sent wirelessly to your phone.' },
    ],
    faq: [
      {
        q: 'What is a continuous lactate meter?',
        a: 'A wearable sensor that measures lactate in the fluid just under your skin and sends readings to your phone continuously. The Instara-L1 records a reading every minute for up to 7 days.',
      },
      {
        q: 'How is it different from a finger-prick lactate meter?',
        a: 'A finger-prick meter gives one reading per test strip, so you only see snapshots. A continuous sensor shows how lactate rises during hard efforts and clears during recovery.',
      },
      {
        q: 'Who is it for?',
        a: 'Endurance athletes, coaches and trainers, sports scientists and clubs, and fitness enthusiasts who want to see how quickly they recover.',
      },
    ],
    disclaimer: 'Intended for sports science use. It is not a diagnostic device.',
  },
  {
    slug: 'lipid-meter',
    navLabel: 'Lipid Meter',
    navHint: '5-in-1 home cholesterol panel',
    kicker: 'Lipid meter · 5-in-1',
    title: 'Your lipid panel,',
    titleAccent: 'at home',
    summary:
      'A 5-in-1 home blood lipid monitor. One finger-prick sample measures total cholesterol, HDL cholesterol, LDL cholesterol and triglycerides, shown on a large digital display.',
    price: '£149',
    priceNote: 'meter with lipid test strips',
    shopUrl: `${SHOP_URL}products/5-in-1-home-cholesterol-lipid-test-kit`,
    shape: 'meter',
    modelSrc: '/models/meo-lipid-meter-v2.glb',
    modelPoster: '/models/meo-lipid-meter-poster.webp',
    // Exported standing up (screen facing +Z); lay it flat, screen up, strip port towards the viewer.
    modelRotation: [-Math.PI / 2, 0, 0],
    images: [
      { src: '/products/lipid-1.jpg', alt: '5-in-1 home lipid meter' },
      { src: '/products/lipid-2.jpg', alt: 'Lipid meter kit' },
      { src: '/products/lipid-3.jpg', alt: 'Lipid meter and test strips' },
      { src: '/products/lipid-4.jpg', alt: 'Lipid meter display' },
      { src: '/products/studio/lipid-meter-front-three-quarter.png', alt: 'MEO studio concept render of the lipid meter, front three-quarter view' },
      { src: '/products/studio/lipid-meter-front.png', alt: 'MEO studio concept render of the lipid meter, front view' },
      { src: '/products/studio/lipid-meter-profile.png', alt: 'MEO studio concept render of the lipid meter, profile view' },
      { src: '/products/studio/lipid-meter-rear-three-quarter.png', alt: 'MEO studio concept render of the lipid meter, rear three-quarter view' },
    ],
    highlights: [
      { value: '5-in-1', label: 'lipid panel from one sample' },
      { value: '1 drop', label: 'finger-prick blood sample' },
      { value: 'Memory', label: 'stores readings to track trends' },
      { value: 'Home', label: 'no lab visit needed' },
    ],
    why: [
      { title: 'More than total cholesterol', body: 'See HDL, LDL and triglycerides alongside the total.' },
      { title: 'Track between checks', body: 'Follow the effect of diet, exercise and lifestyle over time.' },
      { title: 'Read by Meo', body: 'Log each reading in the Meo app for a plain-English explanation and trend.' },
    ],
    features: [
      'Total cholesterol, HDL, LDL and triglycerides',
      'Large digital display',
      'Built-in memory',
      'Auto power-off',
      'Supplied with lipid test strips',
      'New in original retail packaging',
    ],
    steps: [
      { title: 'Prick', body: 'Prick your fingertip with the lancet.' },
      { title: 'Apply', body: 'Apply a drop of blood to the test strip.' },
      { title: 'Insert', body: 'Insert the strip into the meter.' },
      { title: 'Read', body: 'Your results appear on the display and are stored in memory.' },
    ],
    specs: [
      ['Markers', 'Total cholesterol, HDL, LDL, triglycerides'],
      ['Sample', 'Finger-prick capillary blood'],
      ['Display', 'Large digital display'],
      ['Memory', 'Built-in, stores readings'],
      ['Power', 'Auto power-off'],
    ],
    details: [
      { title: 'Large display', body: 'All values on one screen.' },
      { title: 'Strip port', body: 'Insert the test strip after applying the sample.' },
      { title: 'Simple controls', body: 'Scroll stored readings from memory.' },
    ],
    faq: [
      {
        q: 'What does this home cholesterol test measure?',
        a: 'Total cholesterol, HDL cholesterol, LDL cholesterol and triglycerides, all from a single finger-prick sample.',
      },
      {
        q: 'Do I need a GP appointment to check my cholesterol?',
        a: 'No. You can track your cholesterol and triglycerides at home between clinic checks. It does not replace a lab test, so talk to your GP about any results that concern you.',
      },
      {
        q: 'Is this a medical diagnostic device?',
        a: 'No. It is for wellness and lifestyle tracking only. Speak to your GP or a qualified healthcare professional about any medical concerns.',
      },
    ],
    disclaimer:
      'For wellness and lifestyle tracking only. It does not replace a lab test. The 3D model is an illustrative render; the shipped meter can differ in colour and detail.',
  },
  {
    slug: 'hydration-pod',
    navLabel: 'Hydration Pod',
    navHint: 'In development · water intake, logged',
    kicker: 'Hydration Pod · in development',
    title: 'Water you can see',
    titleAccent: 'in your data',
    summary:
      'A hydration companion in development. A bottle designed so that what you drink becomes a logged metric in the Meo app, next to your readings, steps and sleep, instead of a guess at the end of the day. Concept preview: the final product may differ.',
    price: 'Coming soon',
    priceNote: 'concept preview · price and availability to be announced',
    shopUrl: 'mailto:info@meterbolic.com?subject=Hydration%20Pod%20interest',
    status: 'coming-soon',
    shape: 'meter',
    modelSrc: '/models/meterbolic-hydration-pod-v2.glb',
    modelPoster: '/models/meterbolic-hydration-pod-poster.webp',
    images: [
      { src: '/products/hydration-pod-1.jpg', alt: 'Meterbolic Hydration Pod concept render, front' },
      { src: '/products/hydration-pod-2.jpg', alt: 'Meterbolic Hydration Pod concept render, rear with branding' },
      { src: '/products/hydration-pod-3.jpg', alt: 'Meterbolic Hydration Pod concept render, from above' },
      { src: '/products/hydration-pod-4.jpg', alt: 'Meterbolic Hydration Pod concept render, lid detail' },
    ],
    highlights: [
      { value: 'Concept', label: 'preview of the design direction' },
      { value: 'Water', label: 'intake logged into Meo' },
      { value: 'Meo', label: 'sits beside readings, steps and sleep' },
      { value: 'TBC', label: 'capacity, materials and sensing' },
    ],
    why: [
      { title: 'Hydration is a metric', body: 'Almost every metabolic conversation mentions water, and almost no data records it. The pod is built to change that.' },
      { title: 'One timeline', body: 'Water intake lands in the same Health Timeline as your lipid readings, glucose, steps and sleep.' },
      { title: 'Designed with Meo', body: 'The bottle is being designed around the Water log that already exists in the app, not the other way round.' },
    ],
    features: [
      'Designed to log water intake into the Meo app',
      'Capsule-shaped body with the Meterbolic mark',
      'Removable lid with a wide opening',
      'Capacity, materials and sensing to be confirmed',
      'Price and availability to be announced',
      'Concept render; the final design may change',
    ],
    steps: [
      { title: 'Fill', body: 'Lift the lid and fill the pod.' },
      { title: 'Drink', body: 'Carry it through the day like any bottle.' },
      { title: 'Log', body: 'Each refill is designed to land in the Meo water log.' },
      { title: 'Review', body: 'See hydration next to your readings, steps and sleep in Meo.' },
    ],
    specs: [
      ['Status', 'In development'],
      ['Purpose', 'Hydration tracking for the Meo app'],
      ['Logging', 'Water intake to the Meo water log (planned)'],
      ['Capacity', 'To be confirmed'],
      ['Materials', 'To be confirmed'],
    ],
    details: [
      { title: 'Insulated body', body: 'Capsule-shaped bottle with the Meterbolic mark.' },
      { title: 'Removable lid', body: 'Lifts off for filling and cleaning.' },
      { title: 'Wide opening', body: 'Room for ice and a brush.' },
    ],
    faq: [
      {
        q: 'What is the Meterbolic Hydration Pod?',
        a: 'A hydration companion in development: a bottle designed so that what you drink is logged into the Meo app rather than guessed. The model on this page is a concept render; materials, capacity, sensing, price and availability have not been finalised.',
      },
      {
        q: 'When can I buy it?',
        a: 'There is no launch date yet. Register your interest and we will email you when there is something to order.',
      },
      {
        q: 'Will it work with the Meo app I already use?',
        a: 'That is the intent: the pod is being designed around the Water log that already exists in Meo, so hydration sits beside your readings, steps and sleep in the Health Timeline.',
      },
    ],
    disclaimer:
      'Concept preview of a product in development. Nothing on this page is a specification, and the final product may differ from the render.',
  },
  {
    slug: 'instara-cgm',
    navLabel: 'Instara CGM',
    navHint: 'In development · reader-based CGM',
    kicker: 'Instara CGM · in development',
    title: 'Glucose, read',
    titleAccent: 'from a pod',
    summary:
      'A continuous glucose monitor in development: a small sensor on the arm and a MEO reader that collects the curve. Concept preview; the final product, its sensor and its wear time have not been finalised.',
    price: 'Coming soon',
    priceNote: 'concept preview · price and availability to be announced',
    shopUrl: 'mailto:info@meterbolic.com?subject=Instara%20CGM%20interest',
    status: 'coming-soon',
    shape: 'sensor-round',
    modelSrc: '/models/meo-reader-v2.glb',
    modelPoster: '/models/meo-reader-poster.webp',
    images: [
      { src: '/products/studio/instara-cgm-front-three-quarter.png', alt: 'MEO Instara CGM concept render: reader pod and sensor, front three-quarter view' },
      { src: '/products/studio/instara-cgm-front.png', alt: 'MEO Instara CGM concept render, front view' },
      { src: '/products/studio/instara-cgm-profile.png', alt: 'MEO Instara CGM concept render, profile view' },
      { src: '/products/studio/instara-cgm-rear-three-quarter.png', alt: 'MEO Instara CGM concept render, rear three-quarter view' },
    ],
    highlights: [
      { value: 'Concept', label: 'preview of the design direction' },
      { value: 'Reader', label: 'collects the curve from the sensor' },
      { value: 'Meo', label: 'readings land in the same timeline' },
      { value: 'TBC', label: 'wear time, sensor and pricing' },
    ],
    why: [
      { title: 'The curve, not a snapshot', body: 'Continuous readings show how meals, sleep and training move glucose.' },
      { title: 'A reader you can hand over', body: 'The pod is designed for people who would rather not pair a phone to a sensor.' },
      { title: 'One timeline', body: 'Glucose sits beside your lipids, steps and sleep in Meo.' },
    ],
    features: [
      'Sensor on the arm, reader pod in the pocket',
      'MEO reader with a single button',
      'Designed to sync with the Meo app',
      'Wear time, sensor chemistry and pricing to be confirmed',
      'Concept render; the final design may change',
    ],
    steps: [
      { title: 'Apply', body: 'Place the sensor on the back of the upper arm.' },
      { title: 'Pair', body: 'Hold the reader near the sensor to pair.' },
      { title: 'Wear', body: 'The reader collects glucose continuously.' },
      { title: 'Review', body: 'Sync to Meo and see the curve next to everything else.' },
    ],
    specs: [
      ['Status', 'In development'],
      ['Form', 'Arm sensor plus handheld reader'],
      ['Logging', 'Glucose curve to the Meo app (planned)'],
      ['Wear time', 'To be confirmed'],
      ['Sensor', 'To be confirmed'],
    ],
    details: [
      { title: 'Single button', body: 'Wake the reader and scan.' },
      { title: 'Pocket pod', body: 'Rounded cream body with a sand-coloured base.' },
      { title: 'Top edge', body: 'Where the sensor is read.' },
    ],
    faq: [
      {
        q: 'How is the Instara CGM different from the Syai Ultra CGM?',
        a: 'The Syai Ultra sends readings straight to your phone. The Instara CGM is being designed around a dedicated MEO reader, for people who prefer a device to a phone app. Both are meant to land in the same Meo timeline.',
      },
      {
        q: 'When can I buy it?',
        a: 'There is no launch date yet. Register your interest and we will email you when there is something to order.',
      },
      {
        q: 'Is the render the final product?',
        a: 'No. It is a MEO studio concept. Materials, dimensions, sensor and wear time are still being decided.',
      },
    ],
    disclaimer:
      'Concept preview of a product in development. Nothing on this page is a specification, and the final product may differ from the render.',
  },
  {
    slug: 'wearable-ketone',
    navLabel: 'Wearable Ketone Sensor',
    navHint: 'In development · continuous ketones',
    kicker: 'Wearable ketone sensor · in development',
    title: 'Ketones, continuously,',
    titleAccent: 'on your arm',
    summary:
      'A wearable ketone sensor in development, for fasting, low-carb and therapeutic ketogenic phases: a patch on the arm and a MEO capsule that keeps the readings. Concept preview; sensor, wear time and availability are not finalised.',
    price: 'Coming soon',
    priceNote: 'concept preview · price and availability to be announced',
    shopUrl: 'mailto:info@meterbolic.com?subject=Wearable%20ketone%20sensor%20interest',
    status: 'coming-soon',
    shape: 'sensor-oval',
    heroImage: '/products/studio/wearable-ketone-front-three-quarter.png',
    images: [
      { src: '/products/studio/wearable-ketone-front-three-quarter.png', alt: 'MEO wearable ketone sensor concept render: capsule and sensor patch, front three-quarter view' },
      { src: '/products/studio/wearable-ketone-front.png', alt: 'MEO wearable ketone sensor concept render, front view' },
      { src: '/products/studio/wearable-ketone-profile.png', alt: 'MEO wearable ketone sensor concept render, profile view' },
      { src: '/products/studio/wearable-ketone-rear-three-quarter.png', alt: 'MEO wearable ketone sensor concept render, rear three-quarter view' },
    ],
    highlights: [
      { value: 'Concept', label: 'preview of the design direction' },
      { value: 'Ketones', label: 'continuous, not one strip at a time' },
      { value: 'Meo', label: 'ketones next to glucose and lipids' },
      { value: 'TBC', label: 'wear time, sensor and pricing' },
    ],
    why: [
      { title: 'See ketosis start and stop', body: 'A curve shows when you enter and leave ketosis, not whether you happened to test at the right time.' },
      { title: 'Fewer strips', body: 'Designed to replace repeated finger-prick ketone tests during a fast or a ketogenic phase.' },
      { title: 'One timeline', body: 'Ketones sit beside glucose, lipids, steps and sleep in Meo.' },
    ],
    features: [
      'Sensor patch worn on the arm',
      'MEO capsule stores and relays readings',
      'Designed to sync with the Meo app',
      'Wear time, sensor chemistry and pricing to be confirmed',
      'Concept render; the final design may change',
    ],
    steps: [
      { title: 'Apply', body: 'Place the sensor patch on the back of the upper arm.' },
      { title: 'Pair', body: 'Pair the capsule with the patch.' },
      { title: 'Wear', body: 'Ketones are recorded continuously.' },
      { title: 'Review', body: 'See the ketone curve in Meo beside your glucose.' },
    ],
    specs: [
      ['Status', 'In development'],
      ['Form', 'Arm patch plus MEO capsule'],
      ['Logging', 'Ketone curve to the Meo app (planned)'],
      ['Wear time', 'To be confirmed'],
      ['Sensor', 'To be confirmed'],
    ],
    details: [
      { title: 'Capsule', body: 'Ribbed base, MEO mark on the body.' },
      { title: 'Sensor patch', body: 'Oval patch with the sensing element in the centre.' },
      { title: 'Top', body: 'Rounded cap of the capsule.' },
    ],
    faq: [
      {
        q: 'Who is a wearable ketone sensor for?',
        a: 'People doing extended fasts, low-carb or therapeutic ketogenic diets, and the clinicians and coaches supporting them, who want to see ketosis as a curve rather than guess from occasional strips.',
      },
      {
        q: 'When can I buy it?',
        a: 'There is no launch date yet. Register your interest and we will email you when there is something to order.',
      },
      {
        q: 'Is the render the final product?',
        a: 'No. It is a MEO studio concept. Materials, dimensions, sensor and wear time are still being decided.',
      },
    ],
    disclaimer:
      'Concept preview of a product in development. Nothing on this page is a specification, and the final product may differ from the render.',
  },
  {
    slug: 'handheld-ketone',
    navLabel: 'Handheld Ketone Meter',
    navHint: 'In development · blood ketone strips',
    kicker: 'Handheld ketone meter · in development',
    title: 'Blood ketones,',
    titleAccent: 'from one drop',
    summary:
      'A handheld blood ketone meter in development: a finger-prick on a strip gives a beta-hydroxybutyrate reading on a large display, logged into Meo. Concept preview; strips, range and availability are not finalised.',
    price: 'Coming soon',
    priceNote: 'concept preview · price and availability to be announced',
    shopUrl: 'mailto:info@meterbolic.com?subject=Handheld%20ketone%20meter%20interest',
    status: 'coming-soon',
    shape: 'meter',
    heroImage: '/products/studio/handheld-ketone-front-three-quarter.png',
    images: [
      { src: '/products/studio/handheld-ketone-front-three-quarter.png', alt: 'MEO handheld ketone meter concept render with a test strip, front three-quarter view' },
      { src: '/products/studio/handheld-ketone-front.png', alt: 'MEO handheld ketone meter concept render, front view' },
      { src: '/products/studio/handheld-ketone-profile.png', alt: 'MEO handheld ketone meter concept render, profile view' },
      { src: '/products/studio/handheld-ketone-rear-three-quarter.png', alt: 'MEO handheld ketone meter concept render, rear three-quarter view' },
    ],
    highlights: [
      { value: 'Concept', label: 'preview of the design direction' },
      { value: '1 drop', label: 'finger-prick blood sample' },
      { value: 'Meo', label: 'readings logged into the app' },
      { value: 'TBC', label: 'strips, range and pricing' },
    ],
    why: [
      { title: 'The reference measure', body: 'Blood beta-hydroxybutyrate is the standard way to confirm ketosis.' },
      { title: 'Spot checks that count', body: 'Each reading is dated and logged, so a fast or a ketogenic phase becomes a record.' },
      { title: 'One timeline', body: 'Ketones sit beside glucose, lipids, steps and sleep in Meo.' },
    ],
    features: [
      'Large colour display with a single button',
      'Strip port on the bottom edge',
      'Designed to log readings into the Meo app',
      'Strips, measuring range and pricing to be confirmed',
      'Concept render; the final design may change',
    ],
    steps: [
      { title: 'Prick', body: 'Prick your fingertip with the lancet.' },
      { title: 'Apply', body: 'Touch the strip to the drop.' },
      { title: 'Read', body: 'The result appears on the display.' },
      { title: 'Log', body: 'Send it to Meo, or type it in.' },
    ],
    specs: [
      ['Status', 'In development'],
      ['Measure', 'Blood ketones (beta-hydroxybutyrate)'],
      ['Sample', 'Finger-prick capillary blood'],
      ['Logging', 'To the Meo app (planned)'],
      ['Strips and range', 'To be confirmed'],
    ],
    details: [
      { title: 'Display', body: 'Large screen, one reading at a time.' },
      { title: 'Strip port', body: 'Insert the strip, then apply the drop.' },
      { title: 'Button', body: 'Single button below the screen.' },
    ],
    faq: [
      {
        q: 'How is this different from the lipid meter?',
        a: 'The lipid meter reads cholesterol and triglycerides. This meter is being designed for blood ketones, the measure used to confirm ketosis during fasting or a ketogenic diet.',
      },
      {
        q: 'When can I buy it?',
        a: 'There is no launch date yet. Register your interest and we will email you when there is something to order.',
      },
      {
        q: 'Is the render the final product?',
        a: 'No. It is a MEO studio concept. Materials, dimensions, strips and range are still being decided.',
      },
    ],
    disclaimer:
      'Concept preview of a product in development. Nothing on this page is a specification, and the final product may differ from the render.',
  },
];

export function getDeviceProduct(slug: string): DeviceProduct | undefined {
  return DEVICE_PRODUCTS.find((p) => p.slug === slug);
}
