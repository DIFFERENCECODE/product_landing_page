'use client';
import { CurrencySwitch, LocalPriceText, TradePriceLine } from '@/components/LocalPrice';
import type { LocalPrices } from '@/lib/deviceProducts';

// Interactive 3D product visual. Two sources:
//   1. `modelSrc` — a GLB/GLTF dropped under /public/models (the real
//      CAD/scan when we have one). It is centred, scaled to fit and
//      shown with the same lighting, variants and camera views.
//   2. No model — a Meo-branded illustration built in code from the
//      product's published dimensions. Labelled as an illustration.
// three.js is loaded only in the browser, and only when this mounts.
import { useEffect, useRef, useState } from 'react';
import { ArrowRight, Minus, Plus, RotateCw } from 'lucide-react';
import { C, FONT_SERIF } from '@/lib/design-tokens';
import type { DeviceShape } from '@/lib/deviceProducts';

type Variant = { name: string; body: string; accent: string; patch: string };
const VARIANTS: Variant[] = [
  { name: 'Meo Green', body: '#f3f1ea', accent: '#a4d65e', patch: '#e9e6dd' },
  { name: 'Forest', body: '#1c4a40', accent: '#a4d65e', patch: '#d9d5cb' },
  { name: 'Graphite', body: '#2b2f33', accent: '#cdf08a', patch: '#cfcbc2' },
];

type View = { name: string; dir: [number, number, number]; dist: number };
const VIEWS: View[] = [
  { name: 'Overview', dir: [0.55, 0.6, 0.75], dist: 8.2 },
  { name: 'Top', dir: [0.001, 1, 0.12], dist: 4.6 },
  { name: 'Side', dir: [1, 0.12, 0.25], dist: 4.4 },
  { name: 'Close-up', dir: [0.35, 0.45, 0.8], dist: 2.6 },
];
// Real models are already fitted to the stage in the Overview, so the other views only move the
// camera modestly (fractions of that distance) instead of using the illustration presets above.
const MODEL_DIST: Record<string, number> = { Overview: 8.2, Top: 7.4, Side: 7.4, 'Close-up': 5.3 };

interface Api {
  setVariant: (v: Variant) => void;
  setView: (v: View) => void;
  zoom: (factor: number) => void;
  setSpin: (on: boolean) => void;
}

export default function ProductViewer3D({
  shape,
  modelSrc,
  label,
  details = [],
  hero,
  poster,
  rotation,
  heroImage,
}: {
  shape: DeviceShape;
  modelSrc?: string;
  /** Still image shown while the model loads, and instead of it without WebGL. */
  poster?: string;
  /** Euler rotation (radians, XYZ) applied to the loaded model, e.g. to lay a standing export flat. */
  rotation?: readonly [number, number, number];
  /** Cut-out render shown instead of a 3D scene (products with no model yet). */
  heroImage?: string;
  label: string;
  details?: { title: string; body: string }[];
  /** Copy laid over the stage. `mark` is the oversized word behind the model. */
  hero: { mark: string; kicker: string; title: string; titleAccent: string; summary: string; price: string; priceNote: string; prices?: LocalPrices; shopUrl: string; cta?: string };
}) {
  const mountRef = useRef<HTMLDivElement>(null);
  const apiRef = useRef<Api | null>(null);
  const [variant, setVariant] = useState(0);
  const [view, setView] = useState(0);
  const [spin, setSpin] = useState(true);
  const [ready, setReady] = useState(false);
  const [failed, setFailed] = useState(false);
  // Arrays are new on every render; key the effect on the values instead.
  const rotationKey = rotation ? rotation.join(',') : '';

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return;
    if (!modelSrc && heroImage) {
      // No scene to build: the render is the hero.
      setReady(true);
      return;
    }
    let disposed = false;
    let cleanup = () => {};
    const rot = rotationKey ? (rotationKey.split(',').map(Number) as [number, number, number]) : null;

    (async () => {
      try {
        const THREE = await import('three');
        const { OrbitControls } = await import('three/examples/jsm/controls/OrbitControls.js');
        const { RoomEnvironment } = await import('three/examples/jsm/environments/RoomEnvironment.js');
        if (disposed) return;

        const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
        renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
        renderer.toneMapping = THREE.ACESFilmicToneMapping;
        // Real models carry their own textures; keep them matte rather than showroom-glossy.
        renderer.toneMappingExposure = modelSrc ? 0.95 : 1.05;
        renderer.shadowMap.enabled = true;
        renderer.shadowMap.type = THREE.PCFSoftShadowMap;
        mount.appendChild(renderer.domElement);
        renderer.domElement.style.display = 'block';
        renderer.domElement.setAttribute('aria-label', `${label} — interactive 3D view`);

        const scene = new THREE.Scene();
        const pmrem = new THREE.PMREMGenerator(renderer);
        scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
        scene.environmentIntensity = modelSrc ? 0.65 : 1;

        const camera = new THREE.PerspectiveCamera(32, 1, 0.1, 100);
        const key = new THREE.DirectionalLight(0xffffff, modelSrc ? 1.5 : 2.2);
        key.position.set(3, 6, 4);
        key.castShadow = true;
        key.shadow.mapSize.set(1024, 1024);
        key.shadow.radius = 6;
        scene.add(key);
        const rim = new THREE.DirectionalLight(0xa4d65e, modelSrc ? 0.6 : 1.1);
        rim.position.set(-4, 2, -3);
        scene.add(rim);
        if (modelSrc) {
          // Gentle fill so the shadowed side of a textured model keeps its colour.
          scene.add(new THREE.HemisphereLight(0xf0ede6, 0x143730, 0.5));
        }

        // Soft contact shadow under the product.
        const ground = new THREE.Mesh(
          new THREE.CircleGeometry(4, 48),
          new THREE.ShadowMaterial({ opacity: 0.28 }),
        );
        ground.rotation.x = -Math.PI / 2;
        ground.receiveShadow = true;
        scene.add(ground);

        const product = new THREE.Group();
        scene.add(product);

        const bodyMat = new THREE.MeshPhysicalMaterial({ roughness: 0.32, clearcoat: 0.6, clearcoatRoughness: 0.25 });
        const accentMat = new THREE.MeshPhysicalMaterial({ roughness: 0.3, clearcoat: 0.8, metalness: 0.1 });
        const patchMat = new THREE.MeshStandardMaterial({ roughness: 0.95 });
        const darkMat = new THREE.MeshPhysicalMaterial({ color: '#0b1512', roughness: 0.15, clearcoat: 1 });

        // "Meo" wordmark, drawn to a canvas so it follows the variant.
        const brandCanvas = document.createElement('canvas');
        brandCanvas.width = 512;
        brandCanvas.height = 512;
        const brandTex = new THREE.CanvasTexture(brandCanvas);
        brandTex.colorSpace = THREE.SRGBColorSpace;
        brandTex.anisotropy = 8;
        const drawBrand = (v: Variant) => {
          const g = brandCanvas.getContext('2d')!;
          g.clearRect(0, 0, 512, 512);
          g.fillStyle = v.accent;
          g.font = '800 150px "Bricolage Grotesque", system-ui, sans-serif';
          g.textAlign = 'center';
          g.textBaseline = 'middle';
          g.fillText('Meo', 256, 262);
          brandTex.needsUpdate = true;
        };
        const brandMat = new THREE.MeshBasicMaterial({ map: brandTex, transparent: true, depthWrite: false });

        // Lipid-meter screen: sample panel values.
        const screenCanvas = document.createElement('canvas');
        screenCanvas.width = 512;
        screenCanvas.height = 512;
        const screenTex = new THREE.CanvasTexture(screenCanvas);
        screenTex.colorSpace = THREE.SRGBColorSpace;
        screenTex.anisotropy = 8;
        const drawScreen = (v: Variant) => {
          const g = screenCanvas.getContext('2d')!;
          g.fillStyle = '#07110e';
          g.fillRect(0, 0, 512, 512);
          g.fillStyle = v.accent;
          g.font = '800 54px "Bricolage Grotesque", system-ui, sans-serif';
          g.textAlign = 'left';
          g.fillText('Meo', 40, 78);
          g.font = '600 26px "Bricolage Grotesque", system-ui, sans-serif';
          g.fillStyle = 'rgba(240,237,230,0.6)';
          g.textAlign = 'right';
          g.fillText('mmol/L', 472, 76);
          const rows: [string, string][] = [['TC', '5.2'], ['HDL', '1.8'], ['LDL', '2.9'], ['TG', '1.1']];
          rows.forEach(([k, val], i) => {
            const y = 170 + i * 88;
            g.textAlign = 'left';
            g.font = '600 38px "Bricolage Grotesque", system-ui, sans-serif';
            g.fillStyle = 'rgba(240,237,230,0.7)';
            g.fillText(k, 40, y);
            g.textAlign = 'right';
            g.font = '800 68px "Bricolage Grotesque", system-ui, sans-serif';
            g.fillStyle = '#f0ede6';
            g.fillText(val, 472, y + 8);
          });
          screenTex.needsUpdate = true;
        };

        const shadowAll = (o: import('three').Object3D) =>
          o.traverse((m) => {
            if ((m as import('three').Mesh).isMesh) m.castShadow = true;
          });

        // A rounded puck from a lathe profile: flat base, radiused top edge.
        const puck = (r: number, h: number) => {
          const pts: import('three').Vector2[] = [new THREE.Vector2(0, 0), new THREE.Vector2(r - 0.04, 0)];
          const e = Math.min(h * 0.7, 0.3);
          for (let i = 0; i <= 14; i++) {
            const a = (i / 14) * (Math.PI / 2);
            pts.push(new THREE.Vector2(r - e + Math.sin(Math.PI / 2 - a) * e, h - e + Math.sin(a) * e));
          }
          pts.splice(2, 0, new THREE.Vector2(r, 0.04));
          pts.push(new THREE.Vector2(0, h));
          return new THREE.LatheGeometry(pts, 96);
        };

        let fitRadius = 1.6;
        let targetY = 0.25;
        if (modelSrc) {
          const { GLTFLoader } = await import('three/examples/jsm/loaders/GLTFLoader.js');
          const { DRACOLoader } = await import('three/examples/jsm/loaders/DRACOLoader.js');
          // Our GLBs are Draco-compressed; the decoder is three's own copy, served from /vendor/draco.
          const draco = new DRACOLoader();
          draco.setDecoderPath('/vendor/draco/');
          const loader = new GLTFLoader();
          loader.setDRACOLoader(draco);
          const gltf = await loader.loadAsync(modelSrc);
          draco.dispose();
          if (disposed) return;
          const model = gltf.scene;
          if (rot) model.rotation.set(rot[0], rot[1], rot[2]);
          model.updateMatrixWorld(true);
          const box = new THREE.Box3().setFromObject(model);
          const size = box.getSize(new THREE.Vector3());
          // Upright models (applicators, readers, bottles) are taller than wide; fit them a
          // little smaller so the hero does not run under the navbar.
          const tall = size.y > Math.max(size.x, size.z) * 1.15;
          const s = (tall ? 2.2 : 2.6) / Math.max(size.x, size.y, size.z);
          model.scale.setScalar(s);
          model.updateMatrixWorld(true);
          box.setFromObject(model);
          const c = box.getCenter(new THREE.Vector3());
          model.position.set(-c.x, -box.min.y, -c.z);
          shadowAll(model);
          product.add(model);
          // Camera distance from the model's footprint as seen from the Overview direction, so a
          // flat meter, a standing reader and a two-part kit all fill the stage to the same degree.
          model.updateMatrixWorld(true);
          box.setFromObject(model);
          const dims = box.getSize(new THREE.Vector3());
          targetY = box.min.y + dims.y / 2;
          const vDir = new THREE.Vector3(...VIEWS[0].dir).normalize();
          const vRight = new THREE.Vector3().crossVectors(new THREE.Vector3(0, 1, 0), vDir).normalize();
          const vUp = new THREE.Vector3().crossVectors(vDir, vRight).normalize();
          const projW = Math.abs(vRight.x) * dims.x + Math.abs(vRight.y) * dims.y + Math.abs(vRight.z) * dims.z;
          const projH = Math.abs(vUp.x) * dims.x + Math.abs(vUp.y) * dims.y + Math.abs(vUp.z) * dims.z;
          const wide = window.innerWidth >= 1024;
          const aspect0 = Math.max(mount.clientWidth / Math.max(mount.clientHeight, 1), 0.5);
          const visibleH = Math.max(projH / (wide ? 0.55 : 0.72), projW / ((wide ? 0.4 : 0.7) * aspect0));
          const dist = visibleH / (2 * Math.tan((camera.fov * Math.PI) / 360));
          fitRadius = (dist * 1.6) / VIEWS[0].dist;
        } else if (shape === 'meter') {
          const w = 1.5, d = 2.5, t = 0.42, rad = 0.32;
          const s = new THREE.Shape();
          s.moveTo(-w / 2 + rad, -d / 2);
          s.lineTo(w / 2 - rad, -d / 2);
          s.quadraticCurveTo(w / 2, -d / 2, w / 2, -d / 2 + rad);
          s.lineTo(w / 2, d / 2 - rad);
          s.quadraticCurveTo(w / 2, d / 2, w / 2 - rad, d / 2);
          s.lineTo(-w / 2 + rad, d / 2);
          s.quadraticCurveTo(-w / 2, d / 2, -w / 2, d / 2 - rad);
          s.lineTo(-w / 2, -d / 2 + rad);
          s.quadraticCurveTo(-w / 2, -d / 2, -w / 2 + rad, -d / 2);
          const geo = new THREE.ExtrudeGeometry(s, { depth: t, bevelEnabled: true, bevelSize: 0.07, bevelThickness: 0.07, bevelSegments: 8, curveSegments: 24 });
          const body = new THREE.Mesh(geo, bodyMat);
          body.rotation.x = -Math.PI / 2;
          body.position.y = 0.07;
          product.add(body);
          const top = t + 0.142;
          const bezel = new THREE.Mesh(new THREE.PlaneGeometry(1.2, 1.3), darkMat);
          bezel.rotation.x = -Math.PI / 2;
          bezel.position.set(0, top, -0.42);
          product.add(bezel);
          const screen = new THREE.Mesh(new THREE.PlaneGeometry(1.08, 1.08), new THREE.MeshBasicMaterial({ map: screenTex }));
          screen.rotation.x = -Math.PI / 2;
          screen.position.set(0, top + 0.002, -0.44);
          product.add(screen);
          const btn = new THREE.Mesh(new THREE.CylinderGeometry(0.17, 0.17, 0.05, 48), accentMat);
          btn.position.set(0, top + 0.012, 0.62);
          product.add(btn);
          const port = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.08, 0.1), darkMat);
          port.position.set(0, 0.07 + t / 2, d / 2 + 0.03);
          product.add(port);
          const strip = new THREE.Mesh(new THREE.BoxGeometry(0.36, 0.025, 0.9), patchMat);
          strip.position.set(0, 0.07 + t / 2, d / 2 + 0.45);
          product.add(strip);
          const stripTip = new THREE.Mesh(new THREE.BoxGeometry(0.36, 0.027, 0.14), accentMat);
          stripTip.position.set(0, 0.07 + t / 2, d / 2 + 0.83);
          product.add(stripTip);
          fitRadius = 2.1;
          shadowAll(product);
        } else {
          // Sensor proportions from the published dimensions:
          // CGM 19.3 mm × 3.6 mm; CLM 27.5 × 20 × 4.5 mm.
          const oval = shape === 'sensor-oval';
          const h = oval ? 0.45 : 0.37;
          const sx = oval ? 1.375 : 1;
          const patch = new THREE.Mesh(new THREE.CylinderGeometry(1.5, 1.5, 0.03, 96), patchMat);
          patch.scale.x = sx * 0.95;
          patch.position.y = 0.015;
          product.add(patch);
          const body = new THREE.Mesh(puck(1, h), bodyMat);
          body.scale.x = sx;
          body.position.y = 0.03;
          product.add(body);
          const ring = new THREE.Mesh(new THREE.TorusGeometry(0.985, 0.022, 16, 128), accentMat);
          ring.rotation.x = Math.PI / 2;
          ring.scale.x = sx;
          ring.position.y = 0.03 + h * 0.42;
          product.add(ring);
          const logo = new THREE.Mesh(new THREE.PlaneGeometry(1.25, 1.25), brandMat);
          logo.rotation.x = -Math.PI / 2;
          logo.position.y = 0.03 + h + 0.003;
          product.add(logo);
          const led = new THREE.Mesh(new THREE.CircleGeometry(0.035, 24), new THREE.MeshBasicMaterial({ color: '#a4d65e' }));
          led.rotation.x = -Math.PI / 2;
          led.position.set(0, 0.03 + h + 0.003, 0.52);
          product.add(led);
          fitRadius = oval ? 1.9 : 1.6;
          shadowAll(product);
          patch.castShadow = false;
          patch.receiveShadow = true;
        }

        const target = new THREE.Vector3(0, targetY, 0);
        const controls = new OrbitControls(camera, renderer.domElement);
        controls.target.copy(target);
        controls.enableDamping = true;
        controls.enablePan = false;
        controls.enableZoom = false; // page scroll stays page scroll; zoom is on the buttons
        controls.minPolarAngle = 0.05;
        controls.maxPolarAngle = Math.PI / 2 - 0.05;
        controls.autoRotate = true;
        controls.autoRotateSpeed = 1.1;
        // Vertical swipes scroll the page; horizontal ones rotate the model.
        renderer.domElement.style.touchAction = 'pan-y';

        const scale = fitRadius / 1.6;
        const goal = new THREE.Vector3();
        let moving = true;
        const aim = (v: View) => {
          const d = modelSrc ? (MODEL_DIST[v.name] ?? v.dist) : v.dist;
          goal.set(...v.dir).normalize().multiplyScalar(d * scale).add(target);
          moving = true;
        };
        aim(VIEWS[0]);
        camera.position.copy(goal);

        const applyVariant = (v: Variant) => {
          bodyMat.color.set(v.body);
          accentMat.color.set(v.accent);
          patchMat.color.set(v.patch);
          drawBrand(v);
          drawScreen(v);
        };
        applyVariant(VARIANTS[0]);
        // Redraw once the page font is in, so the wordmark uses it.
        document.fonts?.ready.then(() => !disposed && applyVariant(VARIANTS[0]));

        const resize = () => {
          const w = mount.clientWidth;
          const h = mount.clientHeight;
          renderer.setSize(w, h, false);
          renderer.domElement.style.width = '100%';
          renderer.domElement.style.height = '100%';
          camera.aspect = w / h;
          // From lg the copy sits on the left and the call-outs on the right, so the model is
          // drawn at ~60% of the content column (max-w-6xl) rather than the stage centre.
          if (window.innerWidth >= 1024) {
            const cw = Math.min(w - 48, 1152);
            const cx = (w - cw) / 2 + cw * 0.6;
            camera.setViewOffset(w, h, -(cx - w / 2), modelSrc ? 0 : h * 0.07, w, h);
            camera.zoom = 1;
          } else {
            // Narrow stages are width-limited, so bring the model closer.
            camera.clearViewOffset();
            camera.zoom = modelSrc ? 1 : w / h < 1.4 ? 1.35 : 1.15;
          }
          camera.updateProjectionMatrix();
        };
        resize();
        const ro = new ResizeObserver(resize);
        ro.observe(mount);

        controls.addEventListener('start', () => { moving = false; });

        let raf = 0;
        let visible = true;
        const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; });
        io.observe(mount);
        const tick = () => {
          raf = requestAnimationFrame(tick);
          if (!visible) return;
          if (moving) {
            camera.position.lerp(goal, 0.08);
            if (camera.position.distanceTo(goal) < 0.01) moving = false;
          }
          controls.update();
          renderer.render(scene, camera);
        };
        tick();

        const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        if (reduce) {
          controls.autoRotate = false;
          setSpin(false);
        }

        apiRef.current = {
          setVariant: applyVariant,
          setView: aim,
          zoom: (f) => {
            const dir = camera.position.clone().sub(target);
            const len = THREE.MathUtils.clamp(dir.length() * f, (modelSrc ? 4.1 : 1.8) * scale, 10 * scale);
            goal.copy(dir.setLength(len).add(target));
            moving = true;
          },
          setSpin: (on) => { controls.autoRotate = on; },
        };
        setReady(true);

        cleanup = () => {
          cancelAnimationFrame(raf);
          ro.disconnect();
          io.disconnect();
          controls.dispose();
          pmrem.dispose();
          renderer.dispose();
          renderer.domElement.remove();
        };
      } catch {
        if (!disposed) setFailed(true);
      }
    })();

    return () => {
      disposed = true;
      cleanup();
    };
  }, [shape, modelSrc, label, rotationKey, heroImage]);

  const chip = (active: boolean) => ({
    background: active ? C.primary : 'rgba(15,42,31,0.55)',
    color: active ? C.primaryFg : C.fg,
    border: `1px solid ${active ? C.primary : C.border}`,
  });
  // Call-out i jumps the camera to the view that shows it best.
  const CALLOUT_VIEW = [3, 2, 1];
  const goView = (i: number) => { setView(i); apiRef.current?.setView(VIEWS[i]); };

  return (
    <section
      className="relative overflow-hidden px-5 sm:px-6"
      style={{ background: 'radial-gradient(70% 80% at 68% 48%, #34705f 0%, #1c4a40 48%, #143730 100%)' }}
    >
      {/* Oversized product mark behind the model */}
      <div
        aria-hidden
        className="hidden lg:block absolute top-1/2 left-[58%] -translate-x-1/2 -translate-y-1/2 font-extrabold select-none pointer-events-none whitespace-nowrap"
        style={{ fontSize: `${Math.min(24, 58 / Math.max(hero.mark.length, 1))}vw`, lineHeight: 1, letterSpacing: '-0.04em', color: 'rgba(255,255,255,0.05)' }}
      >
        {hero.mark}
      </div>

      <div className="max-w-6xl mx-auto flex flex-col lg:min-h-[min(100svh,880px)] pt-24 sm:pt-28 pb-8">
        <div className="relative z-10 pointer-events-none lg:max-w-[44%]">
          <p className="text-xs font-semibold tracking-[0.18em] uppercase mb-4" style={{ color: C.pillFg }}>{hero.kicker}</p>
          <h1
            className="font-extrabold leading-[1.04]"
            style={{ color: C.fg, fontFamily: FONT_SERIF, fontSize: 'clamp(34px, 4.6vw, 56px)', textWrap: 'balance' }}
          >
            {hero.title} <span style={{ color: C.primary }}>{hero.titleAccent}</span>.
          </h1>
        </div>

        {/* The stage: in the flow on small screens, full-bleed behind the copy from lg */}
        <div className="relative -mx-5 sm:-mx-6 h-[40svh] min-h-[260px] max-h-[360px] sm:max-h-[440px] mt-2 lg:mt-0 lg:mx-0 lg:h-auto lg:min-h-0 lg:max-h-none lg:absolute lg:inset-0">
          {heroImage && !modelSrc && (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={heroImage}
              alt={label}
              className="absolute inset-0 lg:left-[16%] w-auto h-full max-w-full mx-auto object-contain p-6 pointer-events-none select-none"
              draggable={false}
            />
          )}
          {poster && failed && (
            // The still stands in only when WebGL is unavailable; otherwise the model fades in on its own.
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={poster}
              alt={label}
              className="absolute inset-0 lg:left-[16%] w-auto h-full max-w-full mx-auto object-contain p-6 pointer-events-none select-none"
              draggable={false}
            />
          )}
          <div
            ref={mountRef}
            className="absolute inset-0 cursor-grab active:cursor-grabbing"
            style={{ opacity: ready ? 1 : 0, transition: 'opacity 700ms ease' }}
          />
          {!ready && !failed && (
            <p className="absolute inset-0 flex items-center justify-center lg:pl-[20%] text-sm pointer-events-none" style={{ color: C.muted }}>
              Loading 3D view…
            </p>
          )}
          {failed && (
            <p className="absolute inset-0 flex items-center justify-center lg:pl-[20%] text-sm px-6 text-center pointer-events-none" style={{ color: C.muted }}>
              The 3D view is not available on this device. The photos below show the product.
            </p>
          )}
        </div>

        {/* Call-outs: a column beside the model from lg (never over it), a row beneath it below */}
        <div className="relative z-10 pointer-events-none order-last lg:order-none grid grid-cols-1 sm:grid-cols-3 gap-3 mt-8 lg:mt-0 lg:flex lg:flex-col lg:items-end lg:justify-center lg:flex-1 lg:min-h-[150px] lg:py-4">
          {details.slice(0, 3).map((d, i) => (
            <button
              key={d.title}
              type="button"
              onClick={() => goView(CALLOUT_VIEW[i])}
              aria-pressed={view === CALLOUT_VIEW[i]}
              className="pointer-events-auto text-left rounded-xl px-3.5 py-3 lg:w-[220px] backdrop-blur-sm transition-colors"
              style={{
                background: 'rgba(15,42,31,0.55)',
                border: `1px solid ${view === CALLOUT_VIEW[i] ? C.primary : C.border}`,
              }}
            >
              <span className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.14em]" style={{ color: C.fg }}>
                <span className="w-1.5 h-1.5 rounded-full shrink-0" style={{ background: C.primary }} aria-hidden />
                <Typed text={d.title} start={ready || failed} delay={300 + i * 450} />
              </span>
              <span className="block text-xs mt-1.5 leading-snug" style={{ color: C.muted }}>
                <Typed text={d.body} start={ready || failed} delay={700 + i * 450} speed={12} />
              </span>
            </button>
          ))}
        </div>

        <div className="relative z-10 pointer-events-none flex flex-col-reverse lg:flex-row lg:items-end lg:justify-between gap-7 lg:gap-6 mt-2 lg:mt-0">
          <div className="lg:max-w-[40%]">
            <p className="text-base mb-5" style={{ color: C.muted }}>{hero.summary}</p>
            <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1 mb-5">
              <span className="font-extrabold tabular-nums" style={{ color: C.fg, fontFamily: FONT_SERIF, fontSize: 34 }}><LocalPriceText prices={hero.prices} fallback={hero.price} /></span>
              <span className="text-sm" style={{ color: C.muted }}><LocalPriceText prices={hero.prices} fallback={hero.priceNote} field="note" /></span>
              {hero.prices && <CurrencySwitch />}
            </div>
            <TradePriceLine prices={hero.prices} className="text-sm -mt-2 mb-5" />
            <div className="flex flex-wrap items-center gap-x-5 gap-y-3 pointer-events-auto">
              <a
                href={hero.shopUrl}
                className="inline-flex items-center justify-center gap-2 rounded-xl font-semibold px-7 py-3.5 text-base transition-opacity hover:opacity-90"
                style={{ background: C.primary, color: C.primaryFg }}
              >
                {hero.cta ?? 'Buy in the shop'} <ArrowRight className="h-4 w-4" />
              </a>
              <a href="#specs" className="text-sm hover:underline" style={{ color: C.muted }}>
                See the specifications
              </a>
            </div>
          </div>

          {!heroImage && (
          <div className="pointer-events-auto flex flex-col gap-3 lg:items-end">
            <div className="grid grid-cols-4 gap-1.5 lg:flex" role="group" aria-label="Camera view">
              {VIEWS.map((v, i) => (
                <button key={v.name} type="button" aria-pressed={view === i} onClick={() => goView(i)} className="px-2 sm:px-3 py-2 lg:py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap" style={chip(view === i)}>
                  {v.name}
                </button>
              ))}
            </div>
            <div className="flex items-center justify-between gap-4 lg:justify-end">
              {!modelSrc && (
                <div className="flex items-center gap-2" role="group" aria-label="Colour variant">
                  {VARIANTS.map((v, i) => (
                    <button
                      key={v.name}
                      type="button"
                      aria-label={v.name}
                      aria-pressed={variant === i}
                      onClick={() => { setVariant(i); apiRef.current?.setVariant(v); }}
                      className="w-8 h-8 rounded-full"
                      style={{
                        background: `linear-gradient(135deg, ${v.body} 55%, ${v.accent} 55%)`,
                        border: `2px solid ${variant === i ? C.primary : C.borderInteractive}`,
                      }}
                    />
                  ))}
                  <span className="text-xs" style={{ color: C.muted }}>{VARIANTS[variant].name}</span>
                </div>
              )}
              <div className="flex items-center gap-1.5">
                <button type="button" aria-label="Zoom in" onClick={() => apiRef.current?.zoom(0.8)} className="w-9 h-9 rounded-lg flex items-center justify-center" style={chip(false)}>
                  <Plus className="h-4 w-4" />
                </button>
                <button type="button" aria-label="Zoom out" onClick={() => apiRef.current?.zoom(1.25)} className="w-9 h-9 rounded-lg flex items-center justify-center" style={chip(false)}>
                  <Minus className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  aria-label={spin ? 'Stop rotation' : 'Start rotation'}
                  aria-pressed={spin}
                  onClick={() => { apiRef.current?.setSpin(!spin); setSpin(!spin); }}
                  className="w-9 h-9 rounded-lg flex items-center justify-center"
                  style={chip(spin)}
                >
                  <RotateCw className="h-4 w-4" />
                </button>
              </div>
            </div>
            <p className="hidden lg:block text-[11px] tracking-wide" style={{ color: C.muted }}>
              {modelSrc ? '3D model' : '3D illustration'} · drag to rotate
            </p>
          </div>
          )}
        </div>
      </div>
    </section>
  );
}

// Text that types itself in once `start` flips. The untyped remainder is
// rendered invisibly so the box never changes size while it types.
function Typed({ text, start, delay = 0, speed = 26 }: { text: string; start: boolean; delay?: number; speed?: number }) {
  const [n, setN] = useState(0);
  useEffect(() => {
    if (!start) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setN(text.length);
      return;
    }
    let i = 0;
    let id: ReturnType<typeof setInterval> | undefined;
    const t = setTimeout(() => {
      id = setInterval(() => {
        i += 1;
        setN(i);
        if (i >= text.length) clearInterval(id);
      }, speed);
    }, delay);
    return () => {
      clearTimeout(t);
      if (id) clearInterval(id);
    };
  }, [start, text, delay, speed]);
  return (
    <span>
      <span className="sr-only">{text}</span>
      <span aria-hidden>{text.slice(0, n)}</span>
      <span aria-hidden className="invisible">{text.slice(n)}</span>
    </span>
  );
}
