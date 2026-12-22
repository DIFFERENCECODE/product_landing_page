import { ImageResponse } from 'next/og';
import { getAllPosts, getPost } from '@/lib/blog';

// Title-less cover art, one per post, generated at build time. Used as the
// hero on the post page and on the index/related cards, where the title
// already sits next to the image. Next also wires it up as the Twitter
// card; the share text carries the title there. The Open Graph image
// (opengraph-image.tsx) keeps the title for LinkedIn, Slack and iMessage.

export const alt = 'Meterbolic blog';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export function generateStaticParams() {
  return getAllPosts().map((p) => ({ slug: p.slug }));
}

// Per-category accent so a grid of cards reads as a set, not a repeat.
const ACCENT: Record<string, { tint: string; glyph: 'ratio' | 'wave' | 'tape' | 'drop' | 'grid' | 'flame' }> = {
  Cholesterol: { tint: '#a4d65e', glyph: 'ratio' },
  'Insulin & glucose': { tint: '#7fd1c6', glyph: 'wave' },
  'Body composition': { tint: '#f0b35e', glyph: 'tape' },
  Testing: { tint: '#c9a6f2', glyph: 'drop' },
  Tools: { tint: '#8ec8f2', glyph: 'grid' },
  Ketones: { tint: '#f28c7f', glyph: 'flame' },
};

function Glyph({ kind, tint }: { kind: string; tint: string }) {
  const stroke = { stroke: tint, strokeWidth: 10, fill: 'none', strokeLinecap: 'round' as const };
  switch (kind) {
    case 'ratio':
      return (
        <svg width="420" height="420" viewBox="0 0 420 420">
          <circle cx="210" cy="210" r="150" {...stroke} opacity="0.35" />
          <path d="M210 60 A150 150 0 0 1 356 240" {...stroke} />
          <circle cx="210" cy="210" r="16" fill={tint} />
        </svg>
      );
    case 'wave':
      return (
        <svg width="520" height="420" viewBox="0 0 520 420">
          <path d="M20 260 C 80 260, 100 120, 160 120 S 240 300, 300 300 S 380 150, 440 150 S 500 260, 520 260" {...stroke} />
          <path d="M20 330 L 520 330" {...stroke} opacity="0.3" strokeDasharray="14 18" />
        </svg>
      );
    case 'tape':
      return (
        <svg width="460" height="420" viewBox="0 0 460 420">
          <path d="M60 300 C 60 120, 400 120, 400 300" {...stroke} />
          {[100, 160, 220, 280, 340].map((x, i) => (
            <path key={x} d={`M${x} 150 L${x} ${i % 2 ? 190 : 205}`} {...stroke} strokeWidth={6} opacity="0.7" />
          ))}
        </svg>
      );
    case 'drop':
      return (
        <svg width="420" height="420" viewBox="0 0 24 24">
          <path d="M12 2C12 2 5 10 5 15C5 19.4183 8.13401 23 12 23C15.866 23 19 19.4183 19 15C19 10 12 2 12 2Z" fill={tint} opacity="0.9" />
        </svg>
      );
    case 'grid':
      return (
        <svg width="420" height="420" viewBox="0 0 420 420">
          {[0, 1, 2].map((r) =>
            [0, 1, 2].map((c) => (
              <rect key={`${r}${c}`} x={60 + c * 110} y={60 + r * 110} width="80" height="80" rx="16" fill={tint} opacity={0.25 + ((r + c) % 3) * 0.25} />
            )),
          )}
        </svg>
      );
    default:
      return (
        <svg width="420" height="420" viewBox="0 0 420 420">
          <path d="M210 40 C 260 120, 330 170, 330 260 A120 120 0 0 1 90 260 C 90 200, 140 170, 150 120 C 170 160, 190 170, 210 160 Z" fill={tint} opacity="0.85" />
        </svg>
      );
  }
}

export default async function CoverImage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = getPost(slug);
  const category = post?.category ?? 'Blog';
  const minutes = post?.readingMinutes ?? 5;
  const { tint, glyph } = ACCENT[category] ?? ACCENT.Cholesterol;

  return new ImageResponse(
    (
      <div
        style={{
          height: '100%',
          width: '100%',
          background: 'linear-gradient(135deg, #1c4a40 0%, #0f2a24 60%, #143730 100%)',
          color: '#ffffff',
          display: 'flex',
          flexDirection: 'column',
          padding: '60px 72px',
          fontFamily: 'sans-serif',
          position: 'relative',
        }}
      >
        <div
          style={{
            position: 'absolute',
            top: -200,
            right: -160,
            width: 620,
            height: 620,
            borderRadius: 620,
            background: `radial-gradient(circle at 50% 50%, ${tint}55 0%, ${tint}00 70%)`,
            display: 'flex',
          }}
        />
        <div style={{ position: 'absolute', right: 110, top: 105, display: 'flex' }}>
          <Glyph kind={glyph} tint={tint} />
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: 14, fontSize: 26, fontWeight: 700 }}>
          <div style={{ display: 'flex', alignItems: 'center' }}>
            <span>Me</span>
            <svg width="26" height="26" viewBox="0 0 24 24" style={{ marginLeft: 3 }}>
              <path d="M12 2C12 2 5 10 5 15C5 19.4183 8.13401 23 12 23C15.866 23 19 19.4183 19 15C19 10 12 2 12 2Z" fill="#a4d65e" />
            </svg>
          </div>
          <div style={{ display: 'flex', width: 1, height: 22, background: 'rgba(255,255,255,0.25)' }} />
          <span style={{ fontSize: 14, letterSpacing: 2, color: 'rgba(255,255,255,0.6)', fontWeight: 600, textTransform: 'uppercase' }}>
            Meterbolic · Blog
          </span>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', marginTop: 'auto', gap: 14 }}>
          <div style={{ display: 'flex', fontSize: 20, letterSpacing: 3, color: tint, fontWeight: 700, textTransform: 'uppercase' }}>
            {category}
          </div>
          <div style={{ display: 'flex', fontSize: 54, fontWeight: 700, lineHeight: 1.1, maxWidth: 640, letterSpacing: -1 }}>
            Metabolic health, in plain English.
          </div>
          <div style={{ display: 'flex', fontSize: 22, color: 'rgba(255,255,255,0.62)', marginTop: 10 }}>
            meterbolic.com/blog · {minutes} min read
          </div>
        </div>
      </div>
    ),
    { ...size },
  );
}
