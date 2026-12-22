// ─────────────────────────────────────────────────────────────────────
// blog.ts — the blog's content layer.
//
// Posts are Markdown files in src/content/blog/<slug>.md with a small
// YAML-like frontmatter block. Scalars (`title: …`) and two list shapes:
//
//   takeaways:            faq:
//     - first point         - q: Question?
//     - second point          a: Answer.
//
// Files are read with `fs` at build time only: /blog, /blog/[slug], the
// per-post share image, the RSS feed and llms.txt are all static, so
// adding a post is "drop a file in, rebuild". No CMS, no database.
// ─────────────────────────────────────────────────────────────────────
import fs from 'node:fs';
import path from 'node:path';
import { slugifyHeading } from '@/lib/blog-slug';

import type { Faq, TocEntry } from '@/lib/blog-types';

export type { Faq, TocEntry };

export type Post = {
  slug: string;
  title: string;
  description: string;
  /** ISO date, YYYY-MM-DD. */
  date: string;
  /** ISO date of the last substantive edit; defaults to `date`. */
  updated: string;
  author: string;
  /** Editorial category shown as the kicker; defaults to the first tag. */
  category: string;
  tags: string[];
  /** Optional cover image path under /public. Falls back to the generated share card. */
  image?: string;
  /** Optional interactive block rendered above the body (see BlogEmbed). */
  embed?: string;
  /** Optional free download promoted at the top of the post. */
  download?: { href: string; label: string; note?: string };
  takeaways: string[];
  faq: Faq[];
  toc: TocEntry[];
  readingMinutes: number;
  wordCount: number;
  /** Markdown body, frontmatter stripped. */
  body: string;
};

const CONTENT_DIR = path.join(process.cwd(), 'src', 'content', 'blog');

export { slugifyHeading };

type Frontmatter = { scalars: Record<string, string>; lists: Record<string, string[]>; faq: Faq[] };

function unquote(v: string): string {
  return v.trim().replace(/^["']|["']$/g, '');
}

function parseFrontmatter(raw: string): { fm: Frontmatter; body: string } {
  const fm: Frontmatter = { scalars: {}, lists: {}, faq: [] };
  const m = raw.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?([\s\S]*)$/);
  if (!m) return { fm, body: raw };
  let listKey: string | null = null;
  for (const line of m[1].split(/\r?\n/)) {
    if (!line.trim()) continue;
    const top = line.match(/^([A-Za-z_][\w-]*):\s*(.*)$/);
    if (top) {
      const [, key, value] = top;
      if (value.trim() === '') {
        listKey = key;
        if (key !== 'faq') fm.lists[key] = [];
      } else {
        listKey = null;
        fm.scalars[key] = unquote(value);
      }
      continue;
    }
    if (!listKey) continue;
    const item = line.match(/^\s+-\s+(.*)$/);
    if (item) {
      const content = item[1];
      if (listKey === 'faq') {
        const q = content.match(/^q:\s*(.*)$/);
        fm.faq.push({ q: unquote(q ? q[1] : content), a: '' });
      } else {
        fm.lists[listKey].push(unquote(content));
      }
      continue;
    }
    const answer = line.match(/^\s+a:\s*(.*)$/);
    if (answer && listKey === 'faq' && fm.faq.length) {
      fm.faq[fm.faq.length - 1].a = unquote(answer[1]);
    }
  }
  return { fm, body: m[2].trim() };
}

function extractToc(body: string): TocEntry[] {
  const toc: TocEntry[] = [];
  const seen = new Map<string, number>();
  for (const line of body.split(/\r?\n/)) {
    const h = line.match(/^##\s+(.+?)\s*$/);
    if (!h) continue;
    const text = h[1].replace(/[*_`]/g, '');
    let id = slugifyHeading(text) || 'section';
    const n = seen.get(id) ?? 0;
    seen.set(id, n + 1);
    if (n) id = `${id}-${n + 1}`;
    toc.push({ id, text });
  }
  return toc;
}

let cache: Post[] | null = null;

export function getAllPosts(): Post[] {
  if (cache) return cache;
  if (!fs.existsSync(CONTENT_DIR)) return (cache = []);
  const posts = fs
    .readdirSync(CONTENT_DIR)
    // Skip dotfiles: macOS archives ship `._name.md` resource forks.
    .filter((f) => f.endsWith('.md') && !f.startsWith('.'))
    .map((file): Post => {
      const raw = fs.readFileSync(path.join(CONTENT_DIR, file), 'utf8');
      const { fm, body } = parseFrontmatter(raw);
      const s = fm.scalars;
      const words = body.split(/\s+/).filter(Boolean).length;
      const tags = (s.tags ?? '')
        .split(',')
        .map((t) => t.trim())
        .filter(Boolean);
      const date = s.date ?? '1970-01-01';
      return {
        slug: file.replace(/\.md$/, ''),
        title: s.title ?? file,
        description: s.description ?? '',
        date,
        updated: s.updated ?? date,
        author: s.author ?? 'Meterbolic Team',
        category: s.category ?? tags[0] ?? 'Guide',
        tags,
        image: s.image,
        embed: s.embed,
        download: s.download
          ? { href: s.download, label: s.downloadLabel ?? 'Download', note: s.downloadNote }
          : undefined,
        takeaways: fm.lists.takeaways ?? [],
        faq: fm.faq.filter((f) => f.q && f.a),
        toc: extractToc(body),
        readingMinutes: Math.max(1, Math.round(words / 220)),
        wordCount: words,
        body,
      };
    })
    // Newest first; ties broken by title so the order is stable.
    .sort((a, b) => (a.date === b.date ? a.title.localeCompare(b.title) : a.date < b.date ? 1 : -1));
  return (cache = posts);
}

export function getPost(slug: string): Post | null {
  return getAllPosts().find((p) => p.slug === slug) ?? null;
}

/** Other posts sharing the most tags, newest first; pads with the newest posts. */
export function getRelatedPosts(post: Post, limit = 3): Post[] {
  const others = getAllPosts().filter((p) => p.slug !== post.slug);
  const score = (p: Post) => p.tags.filter((t) => post.tags.includes(t)).length;
  return [...others].sort((a, b) => score(b) - score(a)).slice(0, limit);
}

/** "5 November 2026" from "2026-11-05", independent of server locale/timezone. */
export function formatDate(iso: string): string {
  return new Date(`${iso}T00:00:00Z`).toLocaleDateString('en-GB', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: 'UTC',
  });
}
