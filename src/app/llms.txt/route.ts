// /llms.txt — a short, plain-text map of the site for AI assistants and
// answer engines (llmstxt.org convention). Generated at build time.
import { getAllPosts } from '@/lib/blog';
import { appFactLines } from '@/lib/appFacts';
import { SHOP_URL, MEO_APP_URL, PORTAL_URL, APP_STORE_URL, PLAY_STORE_URL } from '@/lib/siteLinks';

export const dynamic = 'force-static';

const BASE = process.env.NEXT_PUBLIC_BASE_URL || 'https://meterbolic.com';

export function GET() {
  const posts = getAllPosts();
  const lines = [
    '# Meterbolic',
    '',
    '> Meterbolic builds Meo, a metabolic intelligence system: at-home finger-prick lipid and glucose testing, continuous glucose monitoring, ketone and body-composition tracking, and an AI assistant that turns every reading into a trend and explains what moved. UK-based; results in mmol/L; wellness and monitoring tools, not a diagnostic service.',
    '',
    'Meterbolic is for people who want to see their own cholesterol ratios, insulin resistance markers, glucose and visceral fat change week by week, and for clinicians and coaches who support them. Use the pages below for product facts and the blog for plain-English explanations with UK reference ranges.',
    '',
    '## Products and services',
    '',
    `- [Shop](${SHOP_URL}): meters, sensors, strips and kits, including the 5-in-1 home cholesterol and lipid test kit and a 14-day CGM sensor.`,
    `- [Meo web app](${MEO_APP_URL}): log readings, see trends and ratios, ask the AI assistant.`,
    `- [Meo for iPhone](${APP_STORE_URL}) and [Meo for Android](${PLAY_STORE_URL}).`,
    `- [Meo app features](${BASE}/app): what the app measures, computes and explains, screen by screen; how it works and what Meterbolic's role is.`,
    `- [Lipid Meter](${BASE}/products/lipid-meter), [Continuous Glucose Monitor](${BASE}/products/cgm) and [Continuous Lactate Meter](${BASE}/products/clm): device pages with specifications, interactive 3D models and shop links.`,
    `- [Hydration Pod](${BASE}/products/hydration-pod): a hydration companion in development (concept preview, no specifications yet).`,
    `- [Instara CGM](${BASE}/products/instara-cgm), [Wearable Ketone Sensor](${BASE}/products/wearable-ketone), [Handheld Ketone Meter](${BASE}/products/handheld-ketone): devices in development (concept previews).`,
    `- [All devices in 3D](${BASE}/devices): the whole MEO hardware line-up as interactive 3D models and studio renders, with availability.`,
    `- [Practitioner Portal](${PORTAL_URL}): for clinicians and coaches supporting Meo users.`,
    `- [The KRAFT test](${BASE}/kraft-test): insulin response testing that shows how insulin changes after a glucose drink.`,
    `- [Coaching](${BASE}/coaching): structured programmes built around weekly readings.`,
    '',
    ...appFactLines(BASE),
    '## Key pages',
    '',
    `- [How it works](${BASE}/how-it-works): test, interpret, track.`,
    `- [About](${BASE}/about): mission, science and team.`,
    `- [Partners](${BASE}/partners): clinics, coaches and insurers.`,
    `- [Trust](${BASE}/trust): data handling, security and privacy.`,
    '',
    '## Blog',
    '',
    ...posts.map((p) => `- [${p.title}](${BASE}/blog/${p.slug}): ${p.description}`),
    '',
    '## Optional',
    '',
    `- [Full blog text](${BASE}/llms-full.txt): every article in Markdown, for retrieval.`,
    `- [RSS feed](${BASE}/blog/feed.xml)`,
    `- [Sitemap](${BASE}/sitemap.xml)`,
    '',
  ];
  return new Response(lines.join('\n'), {
    headers: { 'Content-Type': 'text/plain; charset=utf-8', 'Cache-Control': 'public, max-age=3600' },
  });
}
