'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { C, FONT_SERIF } from '@/lib/design-tokens';

const INTERESTS = [
  ['development', 'Custom development'],
  ['automation', 'Clinical automation'],
  ['cgm', 'White label: CGM'],
  ['clm', 'White label: CLM'],
  ['metabolic-platform', 'White label: metabolic platform'],
  ['white-label', 'White label (general)'],
  ['enterprise', 'Enterprise'],
  ['partnership', 'Partnership'],
  ['research', 'Research'],
  ['other', 'Other'],
] as const;

const input = 'w-full rounded-xl px-4 py-3 text-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-[#a4d65e]';
const inputStyle = { background: 'rgba(255,255,255,0.08)', border: `1px solid ${C.borderInteractive}`, color: C.fg } as const;

export default function PartnerEnquiryForm() {
  const initial = useSearchParams().get('interest') ?? '';
  const [v, setV] = useState({
    name: '', email: '', organisation: '',
    interest: INTERESTS.some(([k]) => k === initial) ? initial : '',
    role: '', country: '', website: '', timeline: '', summary: '', _hp: '',
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [state, setState] = useState<'idle' | 'sending' | 'done'>('idle');
  const [formError, setFormError] = useState('');
  const set = (k: keyof typeof v) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) =>
    setV((p) => ({ ...p, [k]: e.target.value }));

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setState('sending');
    setErrors({});
    setFormError('');
    try {
      const r = await fetch('/api/partner-enquiry', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(v) });
      const j = await r.json();
      if (j.success) return setState('done');
      setErrors(j.errors ?? {});
      setFormError(j.error ?? 'Something went wrong.');
    } catch {
      setFormError('We could not send your enquiry. Please email partner@meterbolic.com.');
    }
    setState('idle');
  }

  if (state === 'done') {
    return (
      <div className="rounded-2xl p-8 sm:p-10" style={{ background: C.bgCard, border: `1px solid ${C.primary}` }} role="status">
        <CheckCircle2 className="h-8 w-8 mb-4" style={{ color: C.primary }} aria-hidden />
        <h2 className="font-bold text-2xl mb-2" style={{ color: C.fg, fontFamily: FONT_SERIF }}>We have received your enquiry.</h2>
        <p className="text-sm sm:text-base" style={{ color: C.muted }}>
          It has gone to the Meterbolic partnerships team, who will reply to the email address you gave.
        </p>
      </div>
    );
  }

  const field = (k: keyof typeof v, label: string, opts: { required?: boolean; type?: string; autoComplete?: string } = {}) => (
    <label className="block">
      <span className="block text-sm font-semibold mb-1.5" style={{ color: C.fg }}>
        {label} {!opts.required && <span className="font-normal" style={{ color: C.muted }}>(optional)</span>}
      </span>
      <input
        type={opts.type ?? 'text'}
        value={v[k]}
        onChange={set(k)}
        required={opts.required}
        autoComplete={opts.autoComplete}
        aria-invalid={!!errors[k]}
        aria-describedby={errors[k] ? `${k}-err` : undefined}
        className={input}
        style={inputStyle}
      />
      {errors[k] && <span id={`${k}-err`} className="block text-xs mt-1" style={{ color: C.danger }}>{errors[k]}</span>}
    </label>
  );

  return (
    <form onSubmit={submit} noValidate className="rounded-2xl p-6 sm:p-8 space-y-5" style={{ background: C.bgCard, border: `1px solid ${C.border}` }}>
      <input type="text" name="_hp" value={v._hp} onChange={set('_hp')} style={{ display: 'none' }} tabIndex={-1} autoComplete="off" aria-hidden="true" />
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        {field('name', 'Name', { required: true, autoComplete: 'name' })}
        {field('email', 'Work email', { required: true, type: 'email', autoComplete: 'email' })}
        {field('organisation', 'Organisation', { required: true, autoComplete: 'organization' })}
        <label className="block">
          <span className="block text-sm font-semibold mb-1.5" style={{ color: C.fg }}>What are you interested in?</span>
          <select value={v.interest} onChange={set('interest')} required aria-invalid={!!errors.interest} className={input} style={inputStyle}>
            <option value="" style={{ color: '#000' }}>Choose one</option>
            {INTERESTS.map(([k, l]) => <option key={k} value={k} style={{ color: '#000' }}>{l}</option>)}
          </select>
          {errors.interest && <span className="block text-xs mt-1" style={{ color: C.danger }}>{errors.interest}</span>}
        </label>
        {field('role', 'Your role')}
        {field('country', 'Country / region', { autoComplete: 'country-name' })}
        {field('website', 'Website', { autoComplete: 'url' })}
        {field('timeline', 'Timeline')}
      </div>
      <label className="block">
        <span className="block text-sm font-semibold mb-1.5" style={{ color: C.fg }}>
          Project summary <span className="font-normal" style={{ color: C.muted }}>(optional)</span>
        </span>
        <textarea value={v.summary} onChange={set('summary')} rows={5} maxLength={3000} className={input} style={inputStyle} aria-describedby="summary-help" />
        <span id="summary-help" className="block text-xs mt-1.5" style={{ color: C.muted }}>
          What you want to achieve and who it is for. Please do not include patient data, diagnoses or records.
        </span>
      </label>
      {formError && <p className="text-sm" role="alert" style={{ color: C.danger }}>{formError}</p>}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <p className="text-xs max-w-md" style={{ color: C.muted }}>
          We use these details only to respond to your enquiry. See our{' '}
          <Link href="/privacy" className="underline">Privacy Policy</Link>.
        </p>
        <button
          type="submit"
          disabled={state === 'sending'}
          className="inline-flex items-center justify-center gap-2 rounded-xl font-semibold px-8 py-4 text-base transition-opacity hover:opacity-90 disabled:opacity-60"
          style={{ background: C.primary, color: C.primaryFg }}
        >
          {state === 'sending' ? 'Sending…' : 'Send enquiry'} <ArrowRight className="h-4 w-4" />
        </button>
      </div>
    </form>
  );
}
