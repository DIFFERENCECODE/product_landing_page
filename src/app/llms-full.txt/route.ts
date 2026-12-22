// /llms-full.txt — every blog post as Markdown in one file, so AI
// assistants can retrieve and quote the articles without scraping HTML.
import { getAllPosts, formatDate } from '@/lib/blog';
import { appFactLines } from '@/lib/appFacts';

export const dynamic = 'force-static';

const BASE = process.env.NEXT_PUBLIC_BASE_URL || 'https://meterbolic.com';

export function GET() {
  const posts = getAllPosts();
  const parts = [
    '# Meterbolic blog: full text',
    '',
    `Source: ${BASE}/blog. General information, not medical advice. Meo and the Meterbolic devices are wellness and monitoring tools; they do not diagnose or treat any condition.`,
    '',
    ...appFactLines(BASE),
  ];
  for (const p of posts) {
    parts.push(
      '---',
      '',
      `# ${p.title}`,
      '',
      `URL: ${BASE}/blog/${p.slug}`,
      `Published: ${formatDate(p.date)}${p.updated !== p.date ? ` · Updated: ${formatDate(p.updated)}` : ''}`,
      `Category: ${p.category} · Tags: ${p.tags.join(', ')}`,
      '',
      `> ${p.description}`,
      '',
    );
    if (p.takeaways.length) parts.push('## Key takeaways', '', ...p.takeaways.map((t) => `- ${t}`), '');
    parts.push(p.body, '');
    if (p.faq.length) {
      parts.push('## Frequently asked questions', '');
      for (const f of p.faq) parts.push(`**${f.q}**`, '', f.a, '');
    }
  }
  return new Response(parts.join('\n'), {
    headers: { 'Content-Type': 'text/plain; charset=utf-8', 'Cache-Control': 'public, max-age=3600' },
  });
}
