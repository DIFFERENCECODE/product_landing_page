// ─────────────────────────────────────────────────────────────────────
// /app — the Meo AI app, screen by screen.
//
// The one page that explains what the app does, how it does it and what
// Meterbolic's role is, with real screenshots (demo account, synthetic
// data) in CSS phone frames. Written so that a person, a search engine
// and an answer engine all get the same facts: visible copy, a feature
// list, a measurement table, FAQ, and matching JSON-LD
// (SoftwareApplication + BreadcrumbList + WebPage + FAQPage).
// ─────────────────────────────────────────────────────────────────────
import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import Link from 'next/link';
import {
  ArrowRight,
  ArrowLeft,
  Activity,
  Brain,
  Camera,
  Check,
  FileText,
  HeartPulse,
  Ruler,
  ShieldCheck,
  Smartphone,
  Stethoscope,
  Watch,
} from 'lucide-react';
import { C, FONT_SERIF } from '@/lib/design-tokens';
import { Navbar, Footer } from '@/components/MarketingLandingPage';
import { NewsletterSection } from '@/components/NewsletterForm';
import { FaqSection } from '@/components/FaqSection';
import { JsonLd } from '@/components/JsonLd';
import { PhoneFrame } from '@/components/PhoneFrame';
import { breadcrumbLd, webPageLd, SITE_URL, ORG_ID } from '@/lib/seo';
import { SHOP_URL, MEO_APP_URL, PORTAL_URL, APP_STORE_URL, PLAY_STORE_URL } from '@/lib/siteLinks';

const PAGE_TITLE = 'Meo AI: biological age app using your blood test | Meterbolic';
const PAGE_DESCRIPTION =
  'Import a blood test and get a Biological Age Score, trends and plain-English answers from Meo AI. A wellness app for iPhone, Android and the web.';

export const metadata: Metadata = {
  title: { absolute: PAGE_TITLE },
  description: PAGE_DESCRIPTION,
  keywords: [
    'Meo AI app',
    'metabolic health app',
    'cholesterol tracking app',
    'biological age score',
    'insulin resistance app',
    'lab report import',
    'triglyceride HDL ratio',
    'waist to height ratio',
    'Meterbolic',
  ],
  alternates: { canonical: '/app' },
  // Safari's install banner for the App Store listing.
  itunes: { appId: '6762066841' },
  openGraph: {
    type: 'website',
    url: '/app',
    siteName: 'Meterbolic',
    locale: 'en_GB',
    title: PAGE_TITLE,
    description: PAGE_DESCRIPTION,
  },
  twitter: { card: 'summary_large_image', title: PAGE_TITLE, description: PAGE_DESCRIPTION },
};

// ─── Content ─────────────────────────────────────────────────────────
// Every claim below is something the app shows on screen or the site
// already states on /how-it-works, /services or /trust.

type Shot = { src: string; alt: string };

const SHOT = {
  home: { src: '/app/home.webp', alt: 'Meo AI home screen: greeting, today at a glance with steps, sleep, water and activity, and a calorie guide' },
  bioage: { src: '/app/biological-age.webp', alt: 'Biological Age screen: a gauge reading 47.2 years against a chronological age of 42, with the biomarkers that feed it' },
  chat: { src: '/app/meo-ai-chat.webp', alt: 'Meo AI chat answering a question about a triglyceride to HDL ratio in plain English' },
  measurements: { src: '/app/measurements.webp', alt: 'All measurements screen listing blood glucose, triglycerides, HDL, total and LDL cholesterol with reference ranges' },
  trend: { src: '/app/triglycerides-trend.webp', alt: 'Triglycerides detail screen with the latest value, its reference range and a chart of readings over time' },
  healthHub: { src: '/app/health-hub.webp', alt: 'Health hub: Biological Age, KRAFT Deep Fat Score, trends, timeline, waist measurement, reports and the library' },
  labImport: { src: '/app/lab-report-import.webp', alt: 'Import a lab report: take a photo, choose from photos, upload a PDF or paste the text' },
  waist: { src: '/app/waist-measurement.webp', alt: 'Waist measurement screen with height entered and the options to measure with the camera or enter manually' },
  foodLog: { src: '/app/food-log.webp', alt: 'Log Food screen: snap a photo of a meal and Meo estimates calories and items' },
  myPlan: { src: '/app/my-plan.webp', alt: 'My Plan: daily nutrition targets for calories, protein, carbohydrates, fat and fibre, each with a sources link' },
  connected: { src: '/app/connected-health.webp', alt: 'Connected Health: Apple Health and the device step counter, with nothing synced until you tap Connect' },
  timeline: { src: '/app/health-timeline.webp', alt: 'Health Timeline listing each entry and calculation for the day, from waist index to Biological Age Score' },
  sources: { src: '/app/sources-and-methods.webp', alt: 'Sources and methods screen explaining how daily calories are calculated, with the published references' },
  library: { src: '/app/library.webp', alt: 'Meo Library with The Thin Guide to Fat and the Biological Age Score Guide, each with questions to ask Meo' },
  marketplace: { src: '/app/marketplace.webp', alt: 'Marketplace: consult with health experts, filter by specialism and book a consultation' },
  addData: { src: '/app/add-data.webp', alt: 'Add Data screen: log food, water, vitals or lab measurements' },
  you: { src: '/app/you.webp', alt: 'You tab: profile, saved posts, invite friends, and the settings that customise Meo' },
  pro: { src: '/app/meo-ai-pro.webp', alt: 'Meo Pro: unlimited AI conversations, Biological Age and KRAFT curve analysis, personalised recommendations, full message history and priority support' },
  insights: { src: '/app/insights.webp', alt: 'Insights: weight, sleep, heart rate, nutrition and blood sugar trends from connected health data' },
} satisfies Record<string, Shot>;

type Feature = {
  id: string;
  kicker: string;
  title: string;
  body: string;
  points: readonly string[];
  shot: Shot;
};

type FeatureGroup = {
  id: string;
  eyebrow: string;
  heading: string;
  intro: string;
  features: readonly Feature[];
};

const GROUPS: readonly FeatureGroup[] = [
  {
    id: 'measure',
    eyebrow: 'MEASURE',
    heading: 'Get your numbers in, from wherever they come from',
    intro:
      'Meo is built around the readings that move first when metabolic health slips: lipids, glucose, waist, weight and daily activity. There are four ways in, and none of them needs a clinic visit.',
    features: [
      {
        id: 'add-data',
        kicker: 'ADD DATA',
        title: 'Log a reading in seconds',
        body:
          'The Add Data screen is the quick route for anything you measure yourself: a finger-prick lipid panel from the Meterbolic meter, a glucose or ketone reading, water, vitals such as weight, heart rate, sleep and steps, or a meal.',
        points: [
          'Lab measurements feed your Biological Age Score directly',
          'Vitals cover weight, heart rate, sleep and steps',
          'Every entry is dated, so the trend is built from day one',
        ],
        shot: SHOT.addData,
      },
      {
        id: 'lab-import',
        kicker: 'LAB REPORT IMPORT',
        title: 'Photograph a lab report and Meo reads it',
        body:
          'Already have a blood test from your GP or a private lab? Take a photo, choose one from your library, upload the PDF or paste the text. Meo extracts the values and fills in the form for you to check before anything is saved.',
        points: [
          'Accepts mmol/L or mg/dL and converts between them',
          'You confirm every value before it is stored',
          'Works alongside home readings, so old results count too',
        ],
        shot: SHOT.labImport,
      },
      {
        id: 'waist',
        kicker: 'WAIST MEASUREMENT',
        title: 'Waist, measured with the camera or a tape',
        body:
          'Waist is the cheapest metabolic signal there is, and most apps ignore it. Meo asks for your height, then lets you measure with the camera or type in a tape reading. It feeds the waist-to-height ratio and the weight-adjusted waist index that sit on your timeline.',
        points: [
          'Camera-guided capture or manual entry',
          'Drives waist-to-height and the weight-adjusted waist index (WWI)',
          'Pairs with the KRAFT Deep Fat Score, an estimate of visceral fat',
        ],
        shot: SHOT.waist,
      },
      {
        id: 'connected',
        kicker: 'CONNECTED HEALTH',
        title: 'Your watch and scale, through one connection',
        body:
          'On iPhone, Meo reads from Apple Health, which brings in Apple Watch, Garmin, Oura, Withings, Polar and any app that writes to it. On Android the same happens through Health Connect with Samsung Health, Fitbit, Garmin, Oura and Withings. Nothing syncs until you tap Connect.',
        points: [
          'Steps, distance, active energy, workouts, sleep, resting heart rate and HRV',
          'The device step counter works with no account at all',
          'AI health insights from this data are off by default; you switch them on',
        ],
        shot: SHOT.connected,
      },
    ],
  },
  {
    id: 'understand',
    eyebrow: 'UNDERSTAND',
    heading: 'See what the numbers mean, and show your working',
    intro:
      'A reading on its own is a snapshot. Meo turns it into a reference range, a ratio, a trend and a score, and every one of those has a Sources link that shows the formula and the paper it came from.',
    features: [
      {
        id: 'biological-age',
        kicker: 'BIOLOGICAL AGE SCORE',
        title: 'One number that moves when your metabolism does',
        body:
          'The Biological Age Score is a composite wellness score. It is calculated from fasting glucose, triglycerides, HDL cholesterol and waist, together with your height, weight, age and sex. It is not a diagnosis. The gauge shows where you sit against your chronological age and which band you are in. It is a way to see direction over weeks and months.',
        points: [
          'Needs three fasting blood markers and your waist',
          'Updates every time a required marker is logged',
          'Open the BAS report for the biomarkers behind the number',
        ],
        shot: SHOT.bioage,
      },
      {
        id: 'measurements',
        kicker: 'ALL MEASUREMENTS',
        title: 'Every marker, with its reference range',
        body:
          'All measurements lists every blood, body and computed value on file: blood glucose, triglycerides, HDL, total and LDL cholesterol, weight, waist and the indices derived from them. Each shows its date, its reference range and where the latest value falls within it.',
        points: [
          'Reference ranges are shown next to the value, not hidden in a help page',
          'Search any marker by name',
          'Add new results or import a report from the same screen',
        ],
        shot: SHOT.measurements,
      },
      {
        id: 'trend',
        kicker: 'TRENDS',
        title: 'A chart for each marker, over any window',
        body:
          'Tap a marker to see it over time against its reference band, with three-month, six-month, one-year and all-time views and the full list of readings below. Six matched readings are the shortest window that counts as a trend; Meo makes that easy to see.',
        points: [
          'Reference band drawn on the chart',
          '3M, 6M, 1Y and all-time views',
          'Every reading is editable from the list',
        ],
        shot: SHOT.trend,
      },
      {
        id: 'timeline',
        kicker: 'HEALTH TIMELINE',
        title: 'Everything Meo knows about your day, in one place',
        body:
          'The timeline lists each entry and each calculation with its time and its origin, so you can always tell a value you typed from one Meo computed. Indices include the weight-adjusted waist index (WWI), lipid accumulation product (LAP), BMI, the Biological Age Score and the KRAFT Deep Fat Score.',
        points: [
          'Each row is labelled User entry or Meo calculation',
          'HOMA-IR appears when an insulin result is on file',
          'METS-IR and METS-VF are computed with the published formulas',
        ],
        shot: SHOT.timeline,
      },
      {
        id: 'sources',
        kicker: 'SOURCES AND METHODS',
        title: 'The formula and the citation behind every number',
        body:
          'Meo does not ask you to trust it. Sources and methods lists how each estimate is calculated, from daily calories (Mifflin-St Jeor, adjusted by activity) to the body-composition indices, with the published papers linked. Every card in the app carries a Sources link back here.',
        points: [
          'Named formulas with the papers they come from',
          'Plain-English explanation of each assumption',
          'Same page the AI uses when it explains a result',
        ],
        shot: SHOT.sources,
      },
    ],
  },
  {
    id: 'act',
    eyebrow: 'ACT',
    heading: 'Ask, plan, and log what you change',
    intro:
      'Understanding is only useful if it changes what you do on Tuesday. Meo AI reads your latest results, suggests what to focus on, and turns that into daily targets you can log against.',
    features: [
      {
        id: 'chat',
        kicker: 'MEO AI',
        title: 'Ask Meo what a result means, in your words',
        body:
          'Meo AI opens with your latest numbers and asks what you want to focus on. Ask about a ratio, a reading, a meal or a symptom and it answers in plain English with your own data in front of it, then suggests the next question. Type or talk; voice replies are built in.',
        points: [
          'Grounded in your readings, not generic advice',
          'Explains ratios such as triglycerides to HDL and non-HDL',
          'Points you to a GP or clinician when a reading warrants it',
        ],
        shot: SHOT.chat,
      },
      {
        id: 'my-plan',
        kicker: 'MY PLAN',
        title: 'Daily targets built from your goal',
        body:
          'My Plan turns your goal and your body into daily nutrition targets: calories, protein, carbohydrates, fat and fibre, each with a Sources link that shows how it was set. The home screen shows calories to maintain against your target, so the deficit or surplus is visible every morning.',
        points: [
          'Targets adjust as your weight and activity change',
          'Meals you log fill the bars through the day',
          'Goal set in onboarding, changeable any time',
        ],
        shot: SHOT.myPlan,
      },
      {
        id: 'food-log',
        kicker: 'FOOD LOG',
        title: 'Snap a photo and Meo does the rest',
        body:
          'Photograph a meal and Meo AI estimates the items and calories, which you can review or correct before saving. Prefer to type? Manual entry is a tap away. Photos are stored securely and used only for this analysis.',
        points: [
          'Photo or manual entry',
          'Estimates are editable before they count',
          'Feeds the calorie guide and My Plan automatically',
        ],
        shot: SHOT.foodLog,
      },
      {
        id: 'insights',
        kicker: 'INSIGHTS',
        title: 'Trends from the data you connect',
        body:
          'Insights brings the connected-health side together: weight, sleep, heart rate, nutrition and blood sugar trends, with the Biological Age and Reports tabs beside them. Each card tells you what to log or connect if the trend is empty, so there is never a dead end.',
        points: [
          'Weight, sleep, heart rate, nutrition and blood sugar',
          'Reports collect the BAS and KRAFT analyses you have run',
          'Seven, thirty and ninety-day windows',
        ],
        shot: SHOT.insights,
      },
    ],
  },
] as const;

const SUPPORT = [
  {
    id: 'health-hub',
    kicker: 'HEALTH HUB',
    title: 'Your scores, trends and reports on one tab',
    body: 'Biological Age, the KRAFT Deep Fat Score, trends, timeline, waist measurement and reports, plus the library and health categories.',
    shot: SHOT.healthHub,
  },
  {
    id: 'library',
    kicker: 'LIBRARY',
    title: 'Guides Meo can answer questions about',
    body: 'The Thin Guide to Fat and the Biological Age Score Guide, each with suggested questions so you can ask Meo about what you just read.',
    shot: SHOT.library,
  },
  {
    id: 'marketplace',
    kicker: 'MARKETPLACE',
    title: 'Book a consultation with a specialist',
    body: 'Browse clinicians and coaches by specialism, read their profile and book. Meo can suggest who to see based on your goal.',
    shot: SHOT.marketplace,
  },
  {
    id: 'pro',
    kicker: 'MEO PRO',
    title: 'More analysis when you want it',
    body: 'Unlimited AI conversations, Biological Age and KRAFT curve analysis, personalised recommendations, full message history and priority support.',
    shot: SHOT.pro,
  },
] as const;

const HOW = [
  {
    n: '1',
    icon: Smartphone,
    title: 'Test or import',
    body: 'A finger-prick lipid panel at home, a glucose or ketone reading, a tape measure, a photo of a lab report, or a watch connected through Apple Health or Health Connect.',
  },
  {
    n: '2',
    icon: Brain,
    title: 'Meo reads it',
    body: 'Each value gets its reference range, the ratios that matter (triglycerides to HDL, non-HDL, waist-to-height) and a plain-English explanation with the source shown.',
  },
  {
    n: '3',
    icon: Activity,
    title: 'Track the trend',
    body: 'Readings become charts, a Health Timeline and a Biological Age Score that moves as your metabolism does. Six matched readings make a trend.',
  },
  {
    n: '4',
    icon: Stethoscope,
    title: 'Act, with the right people',
    body: 'Ask Meo AI, follow My Plan, and share the same trend with a clinician or coach you choose through the Practitioner Portal.',
  },
] as const;

const ROLE = [
  {
    icon: Ruler,
    kicker: 'WHAT WE DO',
    title: 'Measure the earliest signals of metabolic trouble, at home',
    body:
      'Insulin can be raised for years while glucose stays normal. Meterbolic focuses on what moves first: the lipid panel and its ratios, waist, visceral fat estimates and the insulin response itself through the KRAFT test. Meo is the app that holds those readings and makes them readable.',
  },
  {
    icon: HeartPulse,
    kicker: 'HOW WE DO IT',
    title: 'Device, app, AI, trend, clinician',
    body:
      'A CE-marked home lipid meter and sensors from the shop, the Meo app on web, iPhone and Android, an AI assistant grounded in your own data, and a Practitioner Portal so the people who support you see the same trend. One account across all of it.',
  },
  {
    icon: ShieldCheck,
    kicker: 'OUR ROLE',
    title: 'We measure and interpret. Clinicians diagnose.',
    body:
      'Meo is a wellness and monitoring tool, not a diagnostic service. It does not diagnose, treat or prevent any condition. When a reading looks concerning it says so and points you to your GP. Meterbolic Health Ltd is a UK company and an ICO-registered data controller.',
  },
] as const;

const MEASURES = [
  { what: 'Blood glucose', from: 'Finger-prick, CGM or lab report', why: 'The number most people already know; Meo shows it against its range and over time.' },
  { what: 'Triglycerides', from: 'Finger-prick lipid panel or lab report', why: 'Rises early with insulin resistance; drives the triglyceride to HDL ratio and LAP.' },
  { what: 'HDL cholesterol', from: 'Finger-prick lipid panel or lab report', why: 'The denominator in both cholesterol ratios Meo tracks.' },
  { what: 'Total and LDL cholesterol', from: 'Finger-prick lipid panel or lab report', why: 'Give non-HDL cholesterol and the total to HDL ratio.' },
  { what: 'Waist', from: 'Camera or tape measure', why: 'Central fat, independent of weight; feeds waist-to-height and WWI.' },
  { what: 'Weight and height', from: 'Smart scale, Apple Health, Health Connect or typed', why: 'BMI, daily calorie estimate and the body-composition indices.' },
  { what: 'Steps, sleep, heart rate, HRV, workouts', from: 'Apple Health or Health Connect', why: 'Context for the metabolic numbers, shown on Home and in Insights.' },
  { what: 'Meals and water', from: 'Photo or manual log', why: 'Fill the daily targets in My Plan and the calorie guide.' },
  { what: 'Insulin (optional)', from: 'Lab report or KRAFT test', why: 'Unlocks HOMA-IR, and the KRAFT curve analysis in Meo Pro.' },
] as const;

const COMPUTED = [
  'Triglyceride to HDL ratio and total cholesterol to HDL ratio',
  'Non-HDL cholesterol',
  'Waist-to-height ratio and weight-adjusted waist index (WWI)',
  'Lipid accumulation product (LAP)',
  'METS-IR, and HOMA-IR when insulin is available',
  'KRAFT Deep Fat Score: an estimate of visceral (deep) fat from the published METS-VF score',
  'Biological Age Score (BAS), with its band and its distance from your age',
  'Daily calorie estimate (Mifflin-St Jeor, adjusted for activity) and macronutrient targets',
] as const;

const AUDIENCE = [
  {
    kicker: 'FOR YOU',
    title: 'People who want to see their numbers move',
    body: 'Anyone with a borderline cholesterol result, a family history, a waist that has crept up, or a reason to care about insulin before glucose moves. Weekly readings, read for you.',
    cta: { label: 'Get the kit', href: SHOP_URL },
  },
  {
    kicker: 'FOR CLINICIANS AND COACHES',
    title: 'Your patients, between consultations',
    body: 'A patient who logs in Meo can share the same trend with you in the Practitioner Portal. Meo checks in, reminds and summarises under your rules; anything that needs your judgement waits for you.',
    cta: { label: 'Open the Practitioner Portal', href: PORTAL_URL },
  },
  {
    kicker: 'FOR PARTNERS',
    title: 'Clinics, employers and insurers',
    body: 'Metabolic monitoring at scale, with the hardware, the app and the clinician view supplied together. Talk to us about programmes and white-label options.',
    cta: { label: 'Partner with Meterbolic', href: '/partners' },
  },
] as const;

const APP_FAQ = [
  {
    q: 'What is the Meo AI app?',
    a: 'Meo AI is the Meterbolic app for metabolic health. You log finger-prick lipid, glucose and ketone readings, waist and weight, or import a lab report; Meo shows each value against its reference range, computes the ratios and indices that matter, gives you a Biological Age Score, and answers questions about your results in plain English.',
  },
  {
    q: 'Is the Meo app free?',
    a: 'The app is free to download on iPhone and Android, and the web app at meo.meterbolic.com uses the same account. Meo Pro is an in-app subscription that adds unlimited AI conversations, Biological Age and KRAFT curve analysis, personalised recommendations, full message history and priority support; current prices are shown in the app. The Starter bundle in the shop includes six months of Meo AI.',
  },
  {
    q: 'Do I need the Meterbolic meter to use Meo?',
    a: 'No. You can import a blood test from your GP or a private lab by photo, PDF or pasted text, type values in by hand, and connect Apple Health or Health Connect for steps, sleep, heart rate and weight. The meter is what makes weekly readings practical at home.',
  },
  {
    q: 'Which devices and wearables work with Meo?',
    a: 'The Meterbolic 5-in-1 lipid meter, continuous glucose sensors, ketone meters and smart scales from the shop. On iPhone, anything that writes to Apple Health: Apple Watch, Garmin, Oura, Withings, Polar and more. On Android, anything that writes to Health Connect: Samsung Health, Fitbit, Garmin, Oura and Withings.',
  },
  {
    q: 'What is the Biological Age Score?',
    a: 'The Biological Age Score is a composite wellness score. It is calculated from fasting glucose, triglycerides, HDL cholesterol and waist, together with your height, weight, age and sex. It is not a diagnosis. Meo shows it on a gauge with the band you sit in and how far it is from your chronological age, and recalculates it whenever a required marker is logged. It is a way to see direction over time.',
  },
  {
    q: 'How do I calculate my biological age from a blood test?',
    a: 'Enter or import your fasting glucose, triglycerides and HDL cholesterol from a lab report, add your waist, height and weight, and Meo AI calculates your Biological Age Score. It is a wellness score, not a diagnosis.',
  },
  {
    q: 'What is metabolic age?',
    a: 'It describes how your metabolic health compares with your calendar age. Meo AI shows it as your Biological Age Score.',
  },
  {
    q: 'Can I import my lab results?',
    a: 'Yes. Use a photo or PDF of your report, or enter the values by hand. Check the imported values and units against your report.',
  },
  {
    q: 'What is KRAFT curve analysis?',
    a: 'It is a Meo Pro analysis of your insulin response to a glucose challenge, based on the response patterns described by Dr Joseph Kraft. It uses insulin values from a lab report or a KRAFT test.',
  },
  {
    q: 'Does Meo use mmol/L or mg/dL?',
    a: 'Both. Lab report import recognises either unit and converts, and reference ranges are shown in the unit of the reading. UK results are usually mmol/L; many home meters report mg/dL.',
  },
  {
    q: 'Does Meo diagnose anything?',
    a: 'No. Meo measures and interprets; it does not diagnose, treat or prevent any condition. If a reading looks concerning, Meo says so plainly and points you to your GP or clinician, who remain responsible for diagnosis and treatment.',
  },
  {
    q: 'Can my doctor or coach see my data?',
    a: 'Only if you choose to share it. A clinician or coach you invite can follow your trend in the Practitioner Portal. The Connected Health and AI health insights settings in the app are off until you turn them on.',
  },
  {
    q: 'Where is my data stored and can I delete it?',
    a: 'Your readings, profile and conversation history live in a managed database in Amazon Web Services’ London region, under UK GDPR. Meterbolic Health Ltd is registered with the ICO (ZC039400). You can clear what Meo remembers about you, clear chat sessions, and delete your account from Settings in the app. The Trust page explains the full picture.',
  },
] as const;

// ─── JSON-LD ─────────────────────────────────────────────────────────

const APP_LD = {
  '@context': 'https://schema.org',
  '@type': ['SoftwareApplication', 'MobileApplication'],
  '@id': `${SITE_URL}/app#app`,
  // The one app entity for the whole site: same bundle identifier as both
  // store listings, which are linked through installUrl and sameAs.
  name: 'Meo AI',
  alternateName: ['MEO AI', 'Meo AI app', 'Meo by Meterbolic'],
  identifier: 'com.meo.meterbolic',
  url: `${SITE_URL}/app`,
  description: PAGE_DESCRIPTION,
  applicationCategory: 'HealthApplication',
  applicationSubCategory: 'Metabolic health tracking',
  operatingSystem: 'iOS, Android, Web',
  installUrl: [APP_STORE_URL, PLAY_STORE_URL],
  sameAs: [MEO_APP_URL, APP_STORE_URL, PLAY_STORE_URL],
  inLanguage: 'en-GB',
  isAccessibleForFree: true,
  offers: [
    { '@type': 'Offer', name: 'Meo AI (free)', price: 0, priceCurrency: 'GBP', availability: 'https://schema.org/InStock', url: APP_STORE_URL },
    { '@type': 'Offer', name: 'Meo Pro', category: 'subscription', description: 'In-app subscription: unlimited AI conversations, Biological Age and KRAFT curve analysis, personalised recommendations, full message history, priority support. Price shown in the app.', url: MEO_APP_URL },
  ],
  featureList: [
    'Log finger-prick lipid, glucose and ketone readings',
    'Import a lab report by photo, PDF or pasted text (mmol/L or mg/dL)',
    'Waist measurement by camera or tape',
    'Apple Health and Health Connect integration',
    'Reference ranges and per-marker trend charts',
    'Biological Age Score',
    'KRAFT Deep Fat Score (visceral fat estimate)',
    'Triglyceride to HDL ratio, non-HDL cholesterol, waist-to-height, WWI, LAP, METS-IR, HOMA-IR',
    'Meo AI assistant grounded in your own readings, text and voice',
    'My Plan daily nutrition targets and photo food logging',
    'Health Timeline and Sources and methods for every number',
    'Library, community and specialist marketplace',
    'Share your trend with a clinician through the Practitioner Portal',
  ],
  screenshot: Object.values(SHOT).map((s) => ({ '@type': 'ImageObject', url: `${SITE_URL}${s.src}`, caption: s.alt })),
  publisher: { '@id': ORG_ID },
  author: { '@id': ORG_ID },
};

// ─── Page ────────────────────────────────────────────────────────────

function StoreButtons({ center = false }: { center?: boolean }) {
  return (
    <div className={`flex flex-wrap gap-3 ${center ? 'justify-center' : ''}`}>
      <a
        href={APP_STORE_URL}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Download Meo AI on the App Store"
        className="inline-flex items-center gap-2 rounded-xl font-semibold px-5 py-3 text-sm transition-opacity hover:opacity-90"
        style={{ background: C.primary, color: C.primaryFg }}
      >
        App Store <ArrowRight className="h-4 w-4" />
      </a>
      <a
        href={PLAY_STORE_URL}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Download Meo AI on Google Play"
        className="inline-flex items-center gap-2 rounded-xl font-semibold px-5 py-3 text-sm transition-opacity hover:opacity-90"
        style={{ background: C.primary, color: C.primaryFg }}
      >
        Google Play <ArrowRight className="h-4 w-4" />
      </a>
      <a
        href={MEO_APP_URL}
        className="inline-flex items-center gap-2 rounded-xl font-semibold px-5 py-3 text-sm hover:underline"
        style={{ color: C.fg, border: `1px solid ${C.borderInteractive}` }}
      >
        Open the web app
      </a>
    </div>
  );
}

function Eyebrow({ children }: { children: ReactNode }) {
  return (
    <p className="text-xs font-semibold tracking-wide mb-3" style={{ color: C.pillFg }}>
      {children}
    </p>
  );
}

function H2({ children }: { children: ReactNode }) {
  return (
    <h2
      className="font-bold mb-4 leading-tight"
      style={{ color: C.fg, fontFamily: FONT_SERIF, fontSize: 'clamp(28px, 4vw, 40px)', textWrap: 'balance' }}
    >
      {children}
    </h2>
  );
}

function FeatureRow({ f, flip }: { f: Feature; flip: boolean }) {
  return (
    <article
      id={f.id}
      className="grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_300px] gap-8 lg:gap-14 items-center scroll-mt-24"
    >
      <div className={flip ? 'lg:order-2' : ''}>
        <Eyebrow>{f.kicker}</Eyebrow>
        <h3 className="font-bold mb-3 leading-tight" style={{ color: C.fg, fontFamily: FONT_SERIF, fontSize: 'clamp(22px, 3vw, 30px)' }}>
          {f.title}
        </h3>
        <p className="text-base leading-relaxed mb-5" style={{ color: C.muted }}>
          {f.body}
        </p>
        <ul className="space-y-2">
          {f.points.map((p) => (
            <li key={p} className="flex items-start gap-2.5 text-sm" style={{ color: C.fg }}>
              <Check className="h-4 w-4 mt-0.5 shrink-0" style={{ color: C.primary }} aria-hidden />
              <span>{p}</span>
            </li>
          ))}
        </ul>
      </div>
      <div className={`flex justify-center ${flip ? 'lg:order-1 lg:justify-start' : 'lg:justify-end'}`}>
        <PhoneFrame src={f.shot.src} alt={f.shot.alt} width={260} />
      </div>
    </article>
  );
}

export default function AppPage() {
  return (
    <main className="min-h-screen" style={{ background: C.bg, color: C.fg }}>
      <JsonLd
        data={[
          breadcrumbLd([{ name: 'Meo app', path: '/app' }]),
          webPageLd('WebPage', 'The Meo AI app', PAGE_DESCRIPTION, '/app'),
          APP_LD,
        ]}
      />
      <Navbar />

      {/* Breadcrumb */}
      <div className="px-5 sm:px-6 pt-20 max-w-6xl mx-auto">
        <Link href="/" className="inline-flex items-center gap-2 text-sm hover:underline" style={{ color: C.muted }}>
          <ArrowLeft className="h-4 w-4" />
          Back to home
        </Link>
      </div>

      {/* Hero */}
      <section className="pt-8 pb-16 sm:pb-24 px-5 sm:px-6">
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_auto] gap-12 items-center">
          <div>
            <Eyebrow>MEO AI APP · WEB, IPHONE AND ANDROID</Eyebrow>
            <h1
              className="font-bold mb-5 leading-tight"
              style={{ color: C.fg, fontFamily: FONT_SERIF, fontSize: 'clamp(34px, 5vw, 56px)', textWrap: 'balance' }}
            >
              See your biological age score from a blood test
            </h1>
            <p className="text-lg leading-relaxed mb-7 max-w-xl" style={{ color: C.muted }}>
              The Biological Age Score is a composite wellness score. It is calculated from fasting glucose, triglycerides, HDL cholesterol and waist, together with your height, weight, age and sex. It is not a diagnosis.
              Meo holds every reading you take: lipids, glucose, ketones, waist, weight and the data from your watch.
              It shows each one against its reference range, turns them into a Biological Age Score, and answers
              your questions with your own numbers in front of it.
            </p>
            <StoreButtons />
            <ul className="mt-7 flex flex-wrap gap-x-5 gap-y-2 text-sm" style={{ color: C.muted }}>
              {[
                'One account on web, iPhone and Android',
                'mmol/L and mg/dL',
                'UK GDPR, ICO-registered',
                'Measures and interprets; does not diagnose',
              ].map((t) => (
                <li key={t} className="flex items-center gap-1.5">
                  <Check className="h-3.5 w-3.5" style={{ color: C.primary }} aria-hidden />
                  {t}
                </li>
              ))}
            </ul>
          </div>
          <div className="flex items-end justify-center gap-4 lg:gap-5">
            <div className="hidden sm:block translate-y-6">
              <PhoneFrame src={SHOT.home.src} alt={SHOT.home.alt} width={200} />
            </div>
            <PhoneFrame src={SHOT.bioage.src} alt={SHOT.bioage.alt} width={260} priority />
            <div className="hidden sm:block translate-y-6">
              <PhoneFrame src={SHOT.chat.src} alt={SHOT.chat.alt} width={200} />
            </div>
          </div>
        </div>
      </section>

      {/* What we do / how / our role */}
      <section id="role" className="py-16 sm:py-24 px-5 sm:px-6 scroll-mt-24" style={{ background: C.bgDeep }}>
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12 max-w-3xl mx-auto">
            <Eyebrow>WHAT WE DO, HOW WE DO IT, AND WHERE WE STOP</Eyebrow>
            <H2>Meterbolic in three sentences</H2>
            <p className="text-base sm:text-lg" style={{ color: C.muted }}>
              The app is one part of a system. This is the whole of it, and the line we do not cross.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {ROLE.map((r) => {
              const Icon = r.icon;
              return (
                <div key={r.kicker} className="rounded-2xl p-7" style={{ background: C.bgCard, border: `1px solid ${C.border}` }}>
                  <div className="h-10 w-10 rounded-xl flex items-center justify-center mb-4" style={{ background: C.pill }}>
                    <Icon className="h-5 w-5" style={{ color: C.primary }} aria-hidden />
                  </div>
                  <Eyebrow>{r.kicker}</Eyebrow>
                  <h3 className="font-bold text-xl mb-3" style={{ color: C.fg, fontFamily: FONT_SERIF }}>
                    {r.title}
                  </h3>
                  <p className="text-sm leading-relaxed" style={{ color: C.muted }}>
                    {r.body}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* How it works in the app */}
      <section id="how-it-works" className="py-16 sm:py-24 px-5 sm:px-6 scroll-mt-24">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12 max-w-3xl mx-auto">
            <Eyebrow>HOW IT WORKS IN THE APP</Eyebrow>
            <H2>Four steps, repeated weekly</H2>
            <p className="text-base sm:text-lg" style={{ color: C.muted }}>
              The loop is the product. A single reading is a snapshot; six matched readings are a trend, and the trend is what
              tells you whether what you changed has worked.
            </p>
          </div>
          <ol className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {HOW.map((s) => {
              const Icon = s.icon;
              return (
                <li key={s.n} className="rounded-2xl p-6 flex flex-col" style={{ background: C.bgCard, border: `1px solid ${C.border}` }}>
                  <div className="flex items-center gap-3 mb-4">
                    <span
                      className="h-9 w-9 rounded-full flex items-center justify-center font-bold text-sm"
                      style={{ background: C.primary, color: C.primaryFg }}
                    >
                      {s.n}
                    </span>
                    <Icon className="h-5 w-5" style={{ color: C.primary }} aria-hidden />
                  </div>
                  <h3 className="font-bold text-lg mb-2" style={{ color: C.fg, fontFamily: FONT_SERIF }}>
                    {s.title}
                  </h3>
                  <p className="text-sm leading-relaxed" style={{ color: C.muted }}>
                    {s.body}
                  </p>
                </li>
              );
            })}
          </ol>
          <p className="text-center mt-8 text-sm" style={{ color: C.muted }}>
            Want the science behind the loop?{' '}
            <Link href="/how-it-works" className="font-semibold hover:underline" style={{ color: C.primary }}>
              Read how Meo works
            </Link>
            {' '}or{' '}
            <Link href="/kraft-test" className="font-semibold hover:underline" style={{ color: C.primary }}>
              the KRAFT test
            </Link>
            .
          </p>
        </div>
      </section>

      {/* Feature groups */}
      {GROUPS.map((g, gi) => (
        <section
          key={g.id}
          id={g.id}
          className="py-16 sm:py-24 px-5 sm:px-6 scroll-mt-24"
          style={{ background: gi % 2 === 0 ? C.bgDeep : C.bg }}
        >
          <div className="max-w-6xl mx-auto">
            <div className="max-w-3xl mb-14">
              <Eyebrow>{g.eyebrow}</Eyebrow>
              <H2>{g.heading}</H2>
              <p className="text-base sm:text-lg leading-relaxed" style={{ color: C.muted }}>
                {g.intro}
              </p>
            </div>
            <div className="space-y-20">
              {g.features.map((f, i) => (
                <FeatureRow key={f.id} f={f} flip={i % 2 === 1} />
              ))}
            </div>
          </div>
        </section>
      ))}

      {/* Support grid */}
      <section id="more" className="py-16 sm:py-24 px-5 sm:px-6 scroll-mt-24" style={{ background: C.bgDeep }}>
        <div className="max-w-6xl mx-auto">
          <div className="max-w-3xl mb-12">
            <Eyebrow>AND AROUND IT</Eyebrow>
            <H2>The rest of the app</H2>
            <p className="text-base sm:text-lg leading-relaxed" style={{ color: C.muted }}>
              A health hub that gathers your scores, a library Meo can discuss with you, a marketplace of specialists,
              a community tab for people on the same path, and a Pro tier for deeper analysis.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {SUPPORT.map((s) => (
              <article key={s.id} id={s.id} className="rounded-2xl p-5 flex flex-col items-center text-center scroll-mt-24" style={{ background: C.bgCard, border: `1px solid ${C.border}` }}>
                <PhoneFrame src={s.shot.src} alt={s.shot.alt} width={190} className="mb-5" />
                <Eyebrow>{s.kicker}</Eyebrow>
                <h3 className="font-bold text-lg mb-2" style={{ color: C.fg, fontFamily: FONT_SERIF }}>
                  {s.title}
                </h3>
                <p className="text-sm leading-relaxed" style={{ color: C.muted }}>
                  {s.body}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* What Meo measures and computes */}
      <section id="measures" className="py-16 sm:py-24 px-5 sm:px-6 scroll-mt-24">
        <div className="max-w-6xl mx-auto">
          <div className="max-w-3xl mb-10">
            <Eyebrow>WHAT MEO MEASURES AND COMPUTES</Eyebrow>
            <H2>The inputs, and what Meo makes of them</H2>
            <p className="text-base sm:text-lg leading-relaxed" style={{ color: C.muted }}>
              Every computed value is an estimate from a published formula, and the app shows which one. None of them is a
              diagnosis.
            </p>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,3fr)_minmax(0,2fr)] gap-8">
            <div className="overflow-x-auto rounded-2xl" style={{ border: `1px solid ${C.border}` }}>
              <table className="w-full text-sm" style={{ color: C.muted }}>
                <thead style={{ background: 'rgba(255,255,255,0.04)' }}>
                  <tr>
                    {['Measure', 'Where it comes from', 'Why it matters'].map((h) => (
                      <th key={h} className="text-left py-3 px-4 font-semibold" style={{ color: C.fg, borderBottom: `1px solid ${C.border}` }}>
                        {h}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {MEASURES.map((m) => (
                    <tr key={m.what}>
                      <td className="py-3 px-4 align-top font-semibold" style={{ color: C.fg, borderBottom: `1px solid ${C.border}` }}>{m.what}</td>
                      <td className="py-3 px-4 align-top" style={{ borderBottom: `1px solid ${C.border}` }}>{m.from}</td>
                      <td className="py-3 px-4 align-top" style={{ borderBottom: `1px solid ${C.border}` }}>{m.why}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="rounded-2xl p-6" style={{ background: C.bgCard, border: `1px solid ${C.primary}` }}>
              <Eyebrow>COMPUTED FOR YOU</Eyebrow>
              <h3 className="font-bold text-xl mb-4" style={{ color: C.fg, fontFamily: FONT_SERIF }}>
                Ratios, indices and scores
              </h3>
              <ul className="space-y-2.5">
                {COMPUTED.map((c) => (
                  <li key={c} className="flex items-start gap-2.5 text-sm" style={{ color: C.fg }}>
                    <Check className="h-4 w-4 mt-0.5 shrink-0" style={{ color: C.primary }} aria-hidden />
                    <span>{c}</span>
                  </li>
                ))}
              </ul>
              <p className="text-xs mt-5 leading-relaxed" style={{ color: C.muted }}>
                Curious what a ratio means before you download? Try the free{' '}
                <Link href="/blog/cholesterol-ratio-calculator" className="underline" style={{ color: C.primary }}>
                  cholesterol ratio calculator
                </Link>{' '}
                and{' '}
                <Link href="/blog/waist-to-height-ratio-calculator" className="underline" style={{ color: C.primary }}>
                  waist-to-height calculator
                </Link>{' '}
                on the blog.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Who it is for */}
      <section id="who" className="py-16 sm:py-24 px-5 sm:px-6 scroll-mt-24" style={{ background: C.bgDeep }}>
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12 max-w-3xl mx-auto">
            <Eyebrow>WHO IT IS FOR</Eyebrow>
            <H2>One system, three doors in</H2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {AUDIENCE.map((a) => {
              const external = a.cta.href.startsWith('http');
              return (
                <div key={a.kicker} className="rounded-2xl p-7 flex flex-col" style={{ background: C.bgCard, border: `1px solid ${C.border}` }}>
                  <Eyebrow>{a.kicker}</Eyebrow>
                  <h3 className="font-bold text-xl mb-2" style={{ color: C.fg, fontFamily: FONT_SERIF }}>
                    {a.title}
                  </h3>
                  <p className="text-sm leading-relaxed mb-5 flex-1" style={{ color: C.muted }}>
                    {a.body}
                  </p>
                  {external ? (
                    <a href={a.cta.href} className="inline-flex items-center gap-2 text-sm font-semibold hover:underline" style={{ color: C.primary }}>
                      {a.cta.label} <ArrowRight className="h-4 w-4" />
                    </a>
                  ) : (
                    <Link href={a.cta.href} className="inline-flex items-center gap-2 text-sm font-semibold hover:underline" style={{ color: C.primary }}>
                      {a.cta.label} <ArrowRight className="h-4 w-4" />
                    </Link>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Data and role */}
      <section id="data" className="py-16 sm:py-24 px-5 sm:px-6 scroll-mt-24">
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_260px] gap-10 items-center">
          <div>
            <Eyebrow>YOUR DATA, YOUR CALL</Eyebrow>
            <H2>Health data is special-category data. We treat it that way.</H2>
            <ul className="space-y-3 mb-6">
              {[
                'Readings, profile and conversation history are held in a managed database in the AWS London region (eu-west-2), under UK GDPR.',
                'Meterbolic Health Ltd is an ICO-registered data controller, reference ZC039400.',
                'Connected Health and AI health insights are off until you switch them on; nothing syncs until you tap Connect.',
                'You can see and clear what Meo remembers about you, clear chat sessions, and delete your account from Settings.',
                'Meo is a wellness and monitoring tool. It does not diagnose, treat or prevent any condition, and it says so when a result needs a clinician.',
              ].map((t) => (
                <li key={t} className="flex items-start gap-2.5 text-sm" style={{ color: C.fg }}>
                  <ShieldCheck className="h-4 w-4 mt-0.5 shrink-0" style={{ color: C.primary }} aria-hidden />
                  <span>{t}</span>
                </li>
              ))}
            </ul>
            <Link href="/trust" className="inline-flex items-center gap-2 text-sm font-semibold hover:underline" style={{ color: C.primary }}>
              Read the Trust page <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
          <div className="flex justify-center lg:justify-end">
            <PhoneFrame src={SHOT.you.src} alt={SHOT.you.alt} width={220} />
          </div>
        </div>
      </section>

      <FaqSection items={APP_FAQ} heading="Meo app: frequently asked questions" eyebrow="FAQ" deep />

      {/* CTA */}
      <section className="py-16 sm:py-24 px-5 sm:px-6">
        <div
          className="max-w-6xl mx-auto rounded-3xl p-8 sm:p-12 text-center"
          style={{ background: C.bgCard, border: `1px solid ${C.primary}` }}
        >
          <div className="flex justify-center gap-3 mb-5" aria-hidden>
            <Smartphone className="h-6 w-6" style={{ color: C.primary }} />
            <Watch className="h-6 w-6" style={{ color: C.primary }} />
            <Camera className="h-6 w-6" style={{ color: C.primary }} />
            <FileText className="h-6 w-6" style={{ color: C.primary }} />
          </div>
          <H2>Start with what you already have</H2>
          <p className="text-base sm:text-lg mb-7 max-w-2xl mx-auto" style={{ color: C.muted }}>
            Download Meo, import your last blood test, connect your watch, and see your first Biological Age Score today.
            Add the meter when you want weekly readings at home.
          </p>
          <StoreButtons center />
          <p className="mt-5 text-sm" style={{ color: C.muted }}>
            Want the meter and six months of Meo AI together?{' '}
            <a href={SHOP_URL} className="font-semibold hover:underline" style={{ color: C.primary }}>
              See the Starter bundle in the shop
            </a>
            .
          </p>
        </div>
      </section>

      <NewsletterSection />
      <Footer />
    </main>
  );
}
