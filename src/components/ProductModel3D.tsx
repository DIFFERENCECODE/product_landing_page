'use client';

// ─────────────────────────────────────────────────────────────────────
// ProductModel3D — a compact interactive 3D viewer (rotate, zoom, reset,
// fullscreen, AR on supported phones) for the device line-up page.
//
// Built on Google's <model-viewer> web component, self-hosted from
// /vendor (no npm dependency, no third-party CDN at runtime); Draco
// decoding uses the decoder already served from /vendor/draco. The
// product pages use the bigger three.js hero viewer (ProductViewer3D);
// this one is for grids of several models on one page.
//
// Server-side this renders the poster <img>, so crawlers and the first
// paint get a picture; the viewer swaps in once its script has loaded.
// ─────────────────────────────────────────────────────────────────────
import { createElement, useCallback, useEffect, useRef, useState, type ReactNode } from 'react';
import { Expand, RotateCcw, Smartphone } from 'lucide-react';
import { C } from '@/lib/design-tokens';

const VIEWER_SRC = '/vendor/model-viewer-4.1.0.min.js';
const DRACO_LOCATION = '/vendor/draco/';

type ModelViewerElement = HTMLElement & {
  cameraOrbit: string;
  fieldOfView: string;
  cameraTarget: string;
  canActivateAR: boolean;
  activateAR: () => Promise<void>;
};

type PreconfiguredWindow = Window & { ModelViewerElement?: { dracoDecoderLocation?: string } };

let viewerPromise: Promise<boolean> | null = null;

/** Load the viewer script once per page; resolves false if it cannot load. */
function loadViewer(): Promise<boolean> {
  if (typeof window === 'undefined') return Promise.resolve(false);
  if (customElements.get('model-viewer')) return Promise.resolve(true);
  if (viewerPromise) return viewerPromise;
  // model-viewer reads this object before it defines the element, so the
  // decoder location is in place for the first Draco-compressed file.
  const w = window as PreconfiguredWindow;
  w.ModelViewerElement = { ...(w.ModelViewerElement ?? {}), dracoDecoderLocation: DRACO_LOCATION };
  viewerPromise = new Promise<boolean>((resolve) => {
    const script = document.createElement('script');
    script.type = 'module';
    script.src = VIEWER_SRC;
    script.onload = () => customElements.whenDefined('model-viewer').then(() => resolve(true), () => resolve(false));
    script.onerror = () => resolve(false);
    document.head.appendChild(script);
  });
  return viewerPromise;
}

const VIEWER_CSS = `model-viewer.m3d{width:100%;height:100%;--poster-color:transparent;--progress-bar-color:${C.primary};--progress-bar-height:3px;background:transparent;}`;

export function ProductModel3D({
  src,
  poster,
  alt,
  cameraOrbit = '-22deg 78deg auto',
  autoRotate = true,
  exposure = 0.85,
  aspect = '1 / 1',
  className = '',
  caption,
}: {
  src: string;
  poster?: string;
  alt: string;
  /** Initial "theta phi radius"; also what Reset returns to. */
  cameraOrbit?: string;
  autoRotate?: boolean;
  exposure?: number;
  /** CSS aspect-ratio of the stage. */
  aspect?: string;
  className?: string;
  /** Line under the stage; defaults to the interaction hint. */
  caption?: ReactNode;
}) {
  const [ready, setReady] = useState(false);
  const [loaded, setLoaded] = useState(false);
  const [progress, setProgress] = useState(0);
  const [canAR, setCanAR] = useState(false);
  const stageRef = useRef<HTMLDivElement>(null);
  const viewerRef = useRef<ModelViewerElement | null>(null);

  useEffect(() => {
    let alive = true;
    loadViewer().then((ok) => {
      if (alive && ok) setReady(true);
    });
    return () => {
      alive = false;
    };
  }, []);

  const attach = useCallback((el: ModelViewerElement | null) => {
    viewerRef.current = el;
    if (!el) return;
    el.addEventListener('load', () => {
      setLoaded(true);
      setCanAR(Boolean(el.canActivateAR));
    });
    el.addEventListener('progress', (e: Event) => {
      const detail = (e as CustomEvent<{ totalProgress: number }>).detail;
      if (detail) setProgress(detail.totalProgress);
    });
  }, []);

  const reset = () => {
    const el = viewerRef.current;
    if (!el) return;
    el.cameraOrbit = cameraOrbit;
    el.fieldOfView = 'auto';
    el.cameraTarget = 'auto auto auto';
  };

  const fullscreen = () => {
    const el = stageRef.current;
    if (!el) return;
    if (document.fullscreenElement) void document.exitFullscreen();
    else void el.requestFullscreen?.();
  };

  const viewer = ready
    ? createElement(
        'model-viewer',
        {
          ref: attach,
          class: 'm3d',
          src,
          poster,
          alt,
          'camera-controls': '',
          'touch-action': 'pan-y',
          'interaction-prompt': 'none',
          'auto-rotate': autoRotate ? '' : undefined,
          'auto-rotate-delay': '2500',
          'rotation-per-second': '16deg',
          'camera-orbit': cameraOrbit,
          'min-camera-orbit': 'auto auto 55%',
          'max-camera-orbit': 'auto auto 220%',
          'shadow-intensity': '0.8',
          'shadow-softness': '0.9',
          'environment-image': 'neutral',
          exposure: String(exposure),
          loading: 'lazy',
          reveal: 'auto',
          ar: '',
          'ar-modes': 'webxr scene-viewer quick-look',
        },
        // Hide model-viewer's own AR button; we draw ours.
        createElement('span', { slot: 'ar-button', style: { display: 'none' } }),
      )
    : null;

  const btn = (label: string, onClick: () => void, icon: ReactNode, accent = false) => (
    <button
      type="button"
      onClick={(e) => { e.stopPropagation(); onClick(); }}
      title={label}
      aria-label={label}
      className="h-9 w-9 rounded-full flex items-center justify-center hover:opacity-90"
      style={accent ? { background: C.primary, color: C.primaryFg } : { background: 'rgba(0,0,0,0.45)', color: C.fg, border: `1px solid ${C.border}` }}
    >
      {icon}
    </button>
  );

  return (
    <figure className={`m-0 ${className}`}>
      <style dangerouslySetInnerHTML={{ __html: VIEWER_CSS }} />
      <div
        ref={stageRef}
        className="relative w-full overflow-hidden rounded-2xl"
        style={{ aspectRatio: aspect, background: 'radial-gradient(80% 70% at 50% 40%, rgba(164,214,94,0.10), rgba(20,55,48,0.9))', border: `1px solid ${C.border}` }}
      >
        {poster && !loaded && (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={poster}
            alt={alt}
            className="absolute inset-0 w-full h-full object-contain p-6 pointer-events-none select-none"
            draggable={false}
          />
        )}
        <div className="absolute inset-0">{viewer}</div>
        {ready && !loaded && progress < 1 && (
          <div className="absolute left-3 bottom-3 text-[11px] px-2 py-1 rounded-full" style={{ background: 'rgba(0,0,0,0.45)', color: C.fg }}>
            Loading 3D… {Math.round(progress * 100)}%
          </div>
        )}
        <div className="absolute right-3 top-3 flex flex-col gap-2">
          {btn('Reset view', reset, <RotateCcw className="h-4 w-4" />)}
          {btn('Fullscreen', fullscreen, <Expand className="h-4 w-4" />)}
          {canAR && btn('View in your space (AR)', () => void viewerRef.current?.activateAR(), <Smartphone className="h-4 w-4" />, true)}
        </div>
      </div>
      <figcaption className="mt-2 text-[11px] text-center" style={{ color: C.muted }}>
        {caption ?? <>Drag to rotate · pinch or scroll to zoom{canAR ? ' · phone icon opens it in your room' : ''}</>}
      </figcaption>
    </figure>
  );
}
