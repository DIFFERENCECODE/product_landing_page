'use client';

// Renders a post's Markdown with the site's tokens. Client component so
// react-markdown's plugin pipeline never has to run inside the RSC
// renderer; the HTML is still server-rendered for crawlers. H2s get
// stable ids (same slug rule as lib/blog.ts) so the table of contents
// and deep links work.
import type { ReactNode } from 'react';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import { C, FONT_SERIF } from '@/lib/design-tokens';
import { slugifyHeading } from '@/lib/blog-slug';

function toText(node: ReactNode): string {
  if (node == null || typeof node === 'boolean') return '';
  if (typeof node === 'string' || typeof node === 'number') return String(node);
  if (Array.isArray(node)) return node.map(toText).join('');
  if (typeof node === 'object' && 'props' in node) {
    const props = (node as { props?: { children?: ReactNode } }).props;
    return toText(props?.children);
  }
  return '';
}

export function BlogBody({ markdown }: { markdown: string }) {
  const seen = new Map<string, number>();
  const headingId = (children: ReactNode) => {
    let id = slugifyHeading(toText(children)) || 'section';
    const n = seen.get(id) ?? 0;
    seen.set(id, n + 1);
    if (n) id = `${id}-${n + 1}`;
    return id;
  };
  return (
    <ReactMarkdown
      remarkPlugins={[remarkGfm]}
      components={{
        h2: ({ children }) => (
          <h2
            id={headingId(children)}
            className="font-bold mt-10 mb-3 leading-tight scroll-mt-24"
            style={{ color: C.fg, fontFamily: FONT_SERIF, fontSize: 'clamp(22px, 3vw, 28px)' }}
          >
            {children}
          </h2>
        ),
        h3: ({ children }) => (
          <h3 className="font-bold mt-7 mb-2 text-lg scroll-mt-24" style={{ color: C.fg, fontFamily: FONT_SERIF }}>
            {children}
          </h3>
        ),
        p: ({ children }) => (
          <p className="text-base leading-relaxed mb-5" style={{ color: C.muted }}>
            {children}
          </p>
        ),
        a: ({ href, children }) => {
          const external = typeof href === 'string' && /^https?:\/\//.test(href);
          return (
            <a
              href={href}
              className="underline underline-offset-2 hover:opacity-90"
              style={{ color: C.primary }}
              target={external ? '_blank' : undefined}
              rel={external ? 'noopener noreferrer' : undefined}
            >
              {children}
            </a>
          );
        },
        ul: ({ children }) => (
          <ul className="list-disc pl-6 mb-5 space-y-2" style={{ color: C.muted }}>
            {children}
          </ul>
        ),
        ol: ({ children }) => (
          <ol className="list-decimal pl-6 mb-5 space-y-2" style={{ color: C.muted }}>
            {children}
          </ol>
        ),
        li: ({ children }) => <li className="leading-relaxed">{children}</li>,
        strong: ({ children }) => <strong style={{ color: C.fg }}>{children}</strong>,
        em: ({ children }) => <em>{children}</em>,
        blockquote: ({ children }) => (
          <blockquote className="my-6 pl-4 border-l-2 italic" style={{ borderColor: C.primary, color: C.fg }}>
            {children}
          </blockquote>
        ),
        table: ({ children }) => (
          <div className="overflow-x-auto my-6 rounded-xl" style={{ border: `1px solid ${C.border}` }}>
            <table className="w-full text-sm" style={{ color: C.muted }}>
              {children}
            </table>
          </div>
        ),
        thead: ({ children }) => <thead style={{ background: 'rgba(255,255,255,0.04)' }}>{children}</thead>,
        th: ({ children }) => (
          <th className="text-left py-2.5 px-3 font-semibold" style={{ color: C.fg, borderBottom: `1px solid ${C.border}` }}>
            {children}
          </th>
        ),
        td: ({ children }) => (
          <td className="py-2.5 px-3 align-top" style={{ borderBottom: `1px solid ${C.border}` }}>
            {children}
          </td>
        ),
        hr: () => <hr className="my-10" style={{ borderColor: C.border }} />,
        code: ({ children }) => (
          <code className="px-1 py-0.5 rounded text-sm" style={{ background: 'rgba(255,255,255,0.06)', color: C.fg }}>
            {children}
          </code>
        ),
      }}
    >
      {markdown}
    </ReactMarkdown>
  );
}
