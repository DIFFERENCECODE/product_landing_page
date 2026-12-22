'use client';

// "In this article" list for the post sidebar. Highlights the heading
// currently in view; falls back to a plain list of anchors without JS.
import { useEffect, useState } from 'react';
import { C } from '@/lib/design-tokens';
import type { TocEntry } from '@/lib/blog-types';

export function BlogToc({ entries }: { entries: TocEntry[] }) {
  const [active, setActive] = useState<string | null>(null);

  useEffect(() => {
    if (typeof IntersectionObserver === 'undefined') return;
    const headings = entries
      .map((e) => document.getElementById(e.id))
      .filter((el): el is HTMLElement => el != null);
    if (!headings.length) return;
    const io = new IntersectionObserver(
      (observed) => {
        const visible = observed.filter((o) => o.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible[0]) setActive(visible[0].target.id);
      },
      { rootMargin: '-96px 0px -70% 0px', threshold: 0 },
    );
    headings.forEach((h) => io.observe(h));
    return () => io.disconnect();
  }, [entries]);

  if (!entries.length) return null;
  return (
    <nav aria-label="In this article">
      <p className="text-xs font-semibold tracking-wide mb-3" style={{ color: C.pillFg }}>IN THIS ARTICLE</p>
      <ol className="space-y-1.5 text-sm">
        {entries.map((e) => {
          const isActive = active === e.id;
          return (
            <li key={e.id}>
              <a
                href={`#${e.id}`}
                className="block pl-3 py-0.5 leading-snug transition-colors hover:text-white"
                style={{
                  color: isActive ? C.fg : C.muted,
                  borderLeft: `2px solid ${isActive ? C.primary : C.border}`,
                }}
              >
                {e.text}
              </a>
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
