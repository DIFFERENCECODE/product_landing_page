// RSS 2.0 feed of the blog, generated at build time.
import { getAllPosts } from '@/lib/blog';

export const dynamic = 'force-static';

const BASE = process.env.NEXT_PUBLIC_BASE_URL || 'https://meterbolic.com';

const esc = (s: string) =>
  s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

export function GET() {
  const posts = getAllPosts();
  const items = posts
    .map((p) => {
      const url = `${BASE}/blog/${p.slug}`;
      return [
        '<item>',
        `<title>${esc(p.title)}</title>`,
        `<link>${url}</link>`,
        `<guid isPermaLink="true">${url}</guid>`,
        `<pubDate>${new Date(`${p.date}T09:00:00Z`).toUTCString()}</pubDate>`,
        `<description>${esc(p.description)}</description>`,
        ...p.tags.map((t) => `<category>${esc(t)}</category>`),
        `<enclosure url="${BASE}${p.image ?? `/blog/${p.slug}/opengraph-image`}" type="image/png" length="0"/>`,
        '</item>',
      ].join('');
    })
    .join('\n');
  const latest = posts[0] ? new Date(`${posts[0].updated}T09:00:00Z`) : new Date();
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
<channel>
<title>The Meterbolic blog</title>
<link>${BASE}/blog</link>
<atom:link href="${BASE}/blog/feed.xml" rel="self" type="application/rss+xml"/>
<description>Metabolic health, in plain English: cholesterol ratios, insulin resistance, HbA1c, glucose sensors, ketones and visceral fat, with UK ranges and free tools.</description>
<language>en-gb</language>
<lastBuildDate>${latest.toUTCString()}</lastBuildDate>
${items}
</channel>
</rss>`;
  return new Response(xml, {
    headers: { 'Content-Type': 'application/rss+xml; charset=utf-8', 'Cache-Control': 'public, max-age=3600' },
  });
}
