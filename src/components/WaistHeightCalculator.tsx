'use client';

// Waist-to-height ratio calculator, embedded via frontmatter
// `embed: waist-height-calculator`. Bands follow NICE's adult guidance
// (keep your waist under half your height); wording stays hedged.
import { useState } from 'react';
import { C, FONT_SERIF } from '@/lib/design-tokens';

type Units = 'cm' | 'in';

export function WaistHeightCalculator() {
  const [units, setUnits] = useState<Units>('cm');
  const [waist, setWaist] = useState('');
  const [height, setHeight] = useState('');

  const num = (s: string) => {
    const v = parseFloat(s.replace(',', '.'));
    return Number.isFinite(v) && v > 0 ? v : null;
  };
  const w = num(waist);
  const h = num(height);
  const ratio = w != null && h != null ? w / h : null;
  const half = h != null ? h / 2 : null;

  let band = '';
  if (ratio != null) {
    if (ratio < 0.4) band = 'Below 0.4. Low central fat; if weight is also low, that is worth a conversation with your GP.';
    else if (ratio < 0.5) band = '0.4 to 0.49. The range NICE describes as healthy central adiposity.';
    else if (ratio < 0.6) band = '0.5 to 0.59. Increased central adiposity; the direction of travel over the next few months matters most.';
    else band = '0.6 or above. Further increased central adiposity; worth discussing with your GP alongside your other numbers.';
  }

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

  return (
    <section
      aria-label="Waist to height ratio calculator"
      className="my-8 rounded-2xl p-5 sm:p-7"
      style={{ background: C.bgCard, border: `1px solid ${C.primary}` }}
    >
      <div className="flex flex-wrap items-start justify-between gap-3 mb-5">
        <div>
          <p className="text-xs font-semibold tracking-wide mb-1" style={{ color: C.pillFg }}>CALCULATOR</p>
          <h2 className="font-bold text-xl" style={{ color: C.fg, fontFamily: FONT_SERIF }}>
            Your waist to height ratio
          </h2>
        </div>
        <div className="inline-flex rounded-lg p-0.5 text-xs" style={{ border: `1px solid ${C.borderInteractive}` }} role="group" aria-label="Units">
          {(['cm', 'in'] as Units[]).map((u) => (
            <button
              key={u}
              type="button"
              onClick={() => setUnits(u)}
              aria-pressed={units === u}
              className="px-3 py-1.5 rounded-md font-semibold"
              style={{ background: units === u ? C.primary : 'transparent', color: units === u ? C.primaryFg : C.fg }}
            >
              {u === 'cm' ? 'Centimetres' : 'Inches'}
            </button>
          ))}
        </div>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-5">
        {field(`Waist (${units})`, waist, setWaist, units === 'cm' ? 'e.g. 86' : 'e.g. 34')}
        {field(`Height (${units})`, height, setHeight, units === 'cm' ? 'e.g. 175' : 'e.g. 69')}
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <div className="rounded-xl p-4" style={{ background: 'rgba(255,255,255,0.04)', border: `1px solid ${C.border}` }}>
          <p className="text-xs font-semibold tracking-wide mb-1" style={{ color: C.pillFg }}>WAIST ÷ HEIGHT</p>
          <p className="text-2xl font-bold tabular-nums" style={{ color: C.fg, fontFamily: FONT_SERIF }}>
            {ratio == null ? '—' : ratio.toFixed(2)}
          </p>
          <p className="text-xs mt-1 leading-relaxed" style={{ color: C.muted }}>{band || 'Enter your waist and height above.'}</p>
        </div>
        <div className="rounded-xl p-4" style={{ background: 'rgba(255,255,255,0.04)', border: `1px solid ${C.border}` }}>
          <p className="text-xs font-semibold tracking-wide mb-1" style={{ color: C.pillFg }}>HALF YOUR HEIGHT</p>
          <p className="text-2xl font-bold tabular-nums" style={{ color: C.fg, fontFamily: FONT_SERIF }}>
            {half == null ? '—' : `${half.toFixed(1)} ${units}`}
          </p>
          <p className="text-xs mt-1 leading-relaxed" style={{ color: C.muted }}>
            {w != null && half != null
              ? w <= half
                ? 'Your waist is at or under half your height.'
                : `Your waist is ${(w - half).toFixed(1)} ${units} over half your height.`
              : 'The waist measurement to aim for.'}
          </p>
        </div>
      </div>
      <p className="text-xs mt-4 leading-relaxed" style={{ color: C.muted }}>
        General information, not medical advice. Measure at the midpoint between your lowest rib and the top of your hip bone, at the end of a normal breath out.
      </p>
    </section>
  );
}
