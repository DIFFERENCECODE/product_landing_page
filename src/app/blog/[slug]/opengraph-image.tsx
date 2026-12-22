import { ImageResponse } from 'next/og';
import { getAllPosts, getPost } from '@/lib/blog';

// Per-post share card (Open Graph / Twitter), generated at build time for
// every post. Doubles as the post's cover image on the page, so each
// article has a consistent on-brand visual without hand-made artwork.

export const alt = 'Meterbolic blog';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export function generateStaticParams() {
  return getAllPosts().map((p) => ({ slug: p.slug }));
}

export default async function OGImage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = getPost(slug);
  const title = post?.title ?? 'Metabolic health, in plain English';
  const category = post?.category ?? 'Blog';
  const minutes = post?.readingMinutes ?? 5;
  const fontSize = title.length > 80 ? 44 : title.length > 60 ? 50 : title.length > 40 ? 58 : 66;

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
            top: -180,
            right: -180,
            width: 520,
            height: 520,
            borderRadius: 520,
            background: 'radial-gradient(circle at 50% 50%, rgba(164,214,94,0.30) 0%, rgba(164,214,94,0) 70%)',
            display: 'flex',
          }}
        />
        <div style={{ display: 'flex', alignItems: 'center', gap: 14, fontSize: 26, fontWeight: 700 }}>
          <div style={{ display: 'flex', alignItems: 'center' }}>
            <span>Me</span>
            <svg width="26" height="26" viewBox="0 0 24 24" style={{ marginLeft: 3 }}>
              <path
                d="M12 2C12 2 5 10 5 15C5 19.4183 8.13401 23 12 23C15.866 23 19 19.4183 19 15C19 10 12 2 12 2Z"
                fill="#a4d65e"
              />
            </svg>
          </div>
          <div style={{ display: 'flex', width: 1, height: 22, background: 'rgba(255,255,255,0.25)' }} />
          <span style={{ fontSize: 14, letterSpacing: 2, color: 'rgba(255,255,255,0.6)', fontWeight: 600, textTransform: 'uppercase' }}>
            Meterbolic · Blog · {category}
          </span>
        </div>

        <div
          style={{
            display: 'flex',
            marginTop: 'auto',
            marginBottom: 'auto',
            fontSize,
            fontWeight: 700,
            lineHeight: 1.12,
            maxWidth: 1000,
            letterSpacing: -1,
          }}
        >
          {title}
        </div>

        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            fontSize: 20,
            color: 'rgba(255,255,255,0.62)',
          }}
        >
          <div style={{ display: 'flex', gap: 18 }}>
            <div style={{ display: 'flex' }}>meterbolic.com/blog</div>
            <div style={{ display: 'flex' }}>·</div>
            <div style={{ display: 'flex' }}>{minutes} min read</div>
          </div>
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              padding: '12px 24px',
              borderRadius: 14,
              background: '#a4d65e',
              color: '#1a3a2a',
              fontWeight: 700,
              fontSize: 20,
            }}
          >
            Plain-English metabolic health
          </div>
        </div>
      </div>
    ),
    { ...size },
  );
}
