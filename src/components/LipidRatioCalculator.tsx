'use client';

// Interactive cholesterol-ratio calculator embedded in blog posts
// (frontmatter `embed: lipid-ratio-calculator`). Pure client maths, no
// network. Bands are deliberately coarse and hedged: this is general
// information, and the copy says so.
import { useState } from 'react';
import { C, FONT_SERIF } from '@/lib/design-tokens';
import { MEO_APP_URL } from '@/lib/siteLinks';

type Units = 'mmol' | 'mgdl';

function band(value: number | null, cuts: [number, string][], fallback: string): string {
  if (value == null || !Number.isFinite(value)) return '';
  for (const [limit, label] of cuts) if (value < limit) return label;
  return fallback;
}

export function LipidRatioCalculator() {
  const [units, setUnits] = useState<Units>('mmol');
  const [tc, setTc] = useState('');
  const [hdl, setHdl] = useState('');
  const [tg, setTg] = useState('');

  const num = (s: string) => {
    const v = parseFloat(s.replace(',', '.'));
    return Number.isFinite(v) && v > 0 ? v : null;
  };
  // Work in mmol/L internally.
  const toMmolChol = (v: number | null) => (v == null ? null : units === 'mmol' ? v : v / 38.67);
  const toMmolTg = (v: number | null) => (v == null ? null : units === 'mmol' ? v : v / 88.57);
  const TC = toMmolChol(num(tc));
  const HDL = toMmolChol(num(hdl));
  const TG = toMmolTg(num(tg));

  const tcHdl = TC != null && HDL != null ? TC / HDL : null;
  const tgHdl = TG != null && HDL != null ? TG / HDL : null;
  const nonHdl = TC != null && HDL != null ? TC - HDL : null;

  const fmt = (v: number | null, dp = 2) => (v == null ? '—' : v.toFixed(dp));
  const nonHdlShown = nonHdl == null ? null : units === 'mmol' ? nonHdl : nonHdl * 38.67;

  const tcHdlBand = band(
    tcHdl,
    [
      [3.5, 'Lower end of the usual range'],
      [4.5, 'Typical; generally considered favourable below 4'],
      [6, 'Raised; worth watching and discussing'],
    ],
    'High; the NHS treats a ratio above 6 as high risk — talk to your GP',
  );
  const tgHdlBand = band(
    tgHdl,
    [
      [0.87, 'Low; the pattern associated with good insulin sensitivity'],
      [1.3, 'Borderline; a trend over several weeks matters more than one reading'],
    ],
    'Above the ~1.3 (mmol/L) / 3.0 (mg/dL) level linked with insulin resistance in research',
  );
  const nonHdlBand = band(nonHdl, [[4, 'At or below the NHS target of 4 mmol/L']], 'Above the NHS target of 4 mmol/L');

  const field = (label: string, value: string, set: (v: string) => void, placeholder: string) => (
    <label className="flex flex-col gap-1 text-sm" style={{ color: C.muted }}>
      <span>{label}</span>
      <input
        inputMode="decimal"
        value={value}
        onChange={(e) => set(e.target.value)}
        placeholder={placeholder}
        className="rounded-lg px-3 py-2 text-base outline-none focus:ring-2"
        style={{ background: 'rgba(255,255,255,0.06)', color: C.fg, border: `1px solid ${C.borderInteractive}` }}
      />
    </label>
  );

  const result = (label: string, value: string, note: string) => (
    <div className="rounded-xl p-4" style={{ background: 'rgba(255,255,255,0.04)', border: `1px solid ${C.border}` }}>
      <p className="text-xs font-semibold tracking-wide mb-1" style={{ color: C.pillFg }}>{label}</p>
      <p className="text-2xl font-bold tabular-nums" style={{ color: C.fg, fontFamily: FONT_SERIF }}>{value}</p>
      <p className="text-xs mt-1 leading-relaxed" style={{ color: C.muted }}>{note || 'Enter your numbers above.'}</p>
    </div>
  );

  return (
    <section
      aria-label="Cholesterol ratio calculator"
      className="my-8 rounded-2xl p-5 sm:p-7"
      style={{ background: C.bgCard, border: `1px solid ${C.primary}` }}
    >
      <div className="flex flex-wrap items-start justify-between gap-3 mb-5">
        <div>
          <p className="text-xs font-semibold tracking-wide mb-1" style={{ color: C.pillFg }}>CALCULATOR</p>
          <h2 className="font-bold text-xl" style={{ color: C.fg, fontFamily: FONT_SERIF }}>
            Your cholesterol ratios
          </h2>
        </div>
        <div className="inline-flex rounded-lg p-0.5 text-xs" style={{ border: `1px solid ${C.borderInteractive}` }} role="group" aria-label="Units">
          {(['mmol', 'mgdl'] as Units[]).map((u) => (
            <button
              key={u}
              type="button"
              onClick={() => setUnits(u)}
              aria-pressed={units === u}
              className="px-3 py-1.5 rounded-md font-semibold"
              style={{ background: units === u ? C.primary : 'transparent', color: units === u ? C.primaryFg : C.fg }}
            >
              {u === 'mmol' ? 'mmol/L (UK)' : 'mg/dL (US)'}
            </button>
          ))}
        </div>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-5">
        {field('Total cholesterol', tc, setTc, units === 'mmol' ? 'e.g. 5.2' : 'e.g. 200')}
        {field('HDL', hdl, setHdl, units === 'mmol' ? 'e.g. 1.3' : 'e.g. 50')}
        {field('Triglycerides', tg, setTg, units === 'mmol' ? 'e.g. 1.4' : 'e.g. 125')}
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        {result('TC ÷ HDL', fmt(tcHdl), tcHdlBand)}
        {result('TG ÷ HDL', fmt(tgHdl), tgHdlBand)}
        {result(`Non-HDL (${units === 'mmol' ? 'mmol/L' : 'mg/dL'})`, fmt(nonHdlShown, units === 'mmol' ? 2 : 0), nonHdlBand)}
      </div>
      <p className="text-xs mt-4 leading-relaxed" style={{ color: C.muted }}>
        General information, not medical advice. One reading is a snapshot; six matched readings are a trend.{' '}
        <a href={MEO_APP_URL} className="underline" style={{ color: C.primary }}>Meo</a> logs these ratios automatically from every finger-prick.
      </p>
    </section>
  );
}
