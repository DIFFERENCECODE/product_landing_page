import Image from 'next/image';
import { C } from '@/lib/design-tokens';

// A CSS phone mockup around a real app screenshot (402×874 pt iPhone
// capture, supplied at 2× as 804×1748; the capture already carries the
// status bar and Dynamic Island, so the frame draws no notch of its own). The frame is pure CSS so it stays
// crisp at any size and adds no image weight; next/image optimises the
// screenshot itself (WebP/AVIF, responsive sizes).
export function PhoneFrame({
  src,
  alt,
  priority = false,
  className = '',
  width = 280,
}: {
  src: string;
  alt: string;
  priority?: boolean;
  className?: string;
  /** Rendered device width in CSS px (height follows the 402:874 ratio). */
  width?: number;
}) {
  const bezel = Math.round(width * 0.04);
  const radius = Math.round(width * 0.17);
  return (
    <div
      className={`relative shrink-0 ${className}`}
      style={{
        width,
        padding: bezel,
        borderRadius: radius,
        background: 'linear-gradient(160deg, #2b3a36 0%, #0d1a17 100%)',
        boxShadow: '0 30px 60px -20px rgba(0,0,0,0.6), inset 0 0 0 1px rgba(255,255,255,0.08)',
      }}
    >
      <div
        className="relative overflow-hidden"
        style={{ borderRadius: radius - bezel, background: '#0f2828', border: `1px solid ${C.border}` }}
      >
        <Image
          src={src}
          alt={alt}
          width={804}
          height={1748}
          priority={priority}
          sizes={`${width}px`}
          className="block w-full h-auto"
        />
      </div>
    </div>
  );
}
