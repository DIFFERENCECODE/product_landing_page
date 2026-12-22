'use client';
// Price that follows the visitor's currency (see lib/currency.ts).
// Renders pounds on the server, then switches after mount; the figure is
// hidden for that first frame so EU visitors never see a £ flash.
import { useEffect, useState } from 'react';
import { C } from '@/lib/design-tokens';
import { CURRENCY_EVENT, detectCurrency, saveCurrency, type Currency } from '@/lib/currency';
import type { LocalPrices } from '@/lib/deviceProducts';

export function useCurrency(): [Currency, boolean] {
  const [cur, setCur] = useState<Currency>('GBP');
  const [ready, setReady] = useState(false);
  useEffect(() => {
    setCur(detectCurrency());
    setReady(true);
    const on = (e: Event) => setCur((e as CustomEvent<Currency>).detail);
    window.addEventListener(CURRENCY_EVENT, on);
    return () => window.removeEventListener(CURRENCY_EVENT, on);
  }, []);
  return [cur, ready];
}

/** "£169" / "€199" — or a fixed string when the product has only one price. */
export function LocalPriceText({ prices, fallback, field = 'price' }: { prices?: LocalPrices; fallback: string; field?: 'price' | 'note' }) {
  const [cur, ready] = useCurrency();
  if (!prices) return <>{fallback}</>;
  return <span style={{ visibility: ready ? 'visible' : 'hidden' }}>{prices[cur][field]}</span>;
}

/** The small £ / € switch shown next to a multi-currency price. */
export function CurrencySwitch() {
  const [cur, ready] = useCurrency();
  const opts: { c: Currency; label: string }[] = [
    { c: 'GBP', label: '£ GBP' },
    { c: 'EUR', label: '€ EUR' },
  ];
  return (
    <span
      role="group"
      aria-label="Currency"
      className="inline-flex rounded-full p-0.5 text-xs font-semibold pointer-events-auto"
      style={{ border: `1px solid ${C.border}`, visibility: ready ? 'visible' : 'hidden' }}
    >
      {opts.map((o) => (
        <button
          key={o.c}
          type="button"
          aria-pressed={cur === o.c}
          onClick={() => saveCurrency(o.c)}
          className="rounded-full px-2.5 py-1 transition-colors"
          style={cur === o.c ? { background: C.primary, color: C.primaryFg } : { color: C.muted }}
        >
          {o.label}
        </button>
      ))}
    </span>
  );
}

/** Volume / team price line (e.g. coaches and clubs). */
export function TradePriceLine({ prices, className }: { prices?: LocalPrices; className?: string }) {
  const [cur, ready] = useCurrency();
  const t = prices?.[cur].trade;
  if (!t) return null;
  return (
    <p className={className} style={{ color: C.muted, visibility: ready ? 'visible' : 'hidden' }}>
      {t.label}{' '}
      <a href={t.href} className="font-semibold underline pointer-events-auto" style={{ color: C.primary }}>
        {t.cta}
      </a>
    </p>
  );
}
