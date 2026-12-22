// Visitor currency for the marketing site. EU visitors see euros, everyone
// else pounds. There is no geo-IP behind Caddy, so the browser's time zone
// decides (a visitor can override it with the £/€ switch; the choice is kept
// in localStorage). Prices themselves live with each product.

export type Currency = 'GBP' | 'EUR';

export const CURRENCY_STORAGE_KEY = 'meterbolic-currency';
export const CURRENCY_EVENT = 'meterbolic-currency-change';

// Time zones of EU member states (plus the euro micro-states).
const EUR_TIME_ZONES = new Set([
  'Europe/Vienna', 'Europe/Brussels', 'Europe/Sofia', 'Europe/Zagreb', 'Asia/Nicosia', 'Asia/Famagusta',
  'Europe/Nicosia', 'Europe/Prague', 'Europe/Copenhagen', 'Europe/Tallinn', 'Europe/Helsinki',
  'Europe/Mariehamn', 'Europe/Paris', 'Europe/Berlin', 'Europe/Busingen', 'Europe/Athens',
  'Europe/Budapest', 'Europe/Dublin', 'Europe/Rome', 'Europe/Riga', 'Europe/Vilnius',
  'Europe/Luxembourg', 'Europe/Malta', 'Europe/Amsterdam', 'Europe/Warsaw', 'Europe/Lisbon',
  'Atlantic/Madeira', 'Atlantic/Azores', 'Europe/Bucharest', 'Europe/Bratislava', 'Europe/Ljubljana',
  'Europe/Madrid', 'Africa/Ceuta', 'Atlantic/Canary', 'Europe/Stockholm', 'Europe/Monaco',
  'Europe/San_Marino', 'Europe/Vatican', 'Europe/Andorra',
]);

export function detectCurrency(): Currency {
  try {
    const saved = window.localStorage.getItem(CURRENCY_STORAGE_KEY);
    if (saved === 'GBP' || saved === 'EUR') return saved;
    const tz = Intl.DateTimeFormat().resolvedOptions().timeZone;
    if (tz && EUR_TIME_ZONES.has(tz)) return 'EUR';
  } catch {
    /* private mode / old browser: fall through */
  }
  return 'GBP';
}

export function saveCurrency(c: Currency) {
  try {
    window.localStorage.setItem(CURRENCY_STORAGE_KEY, c);
  } catch {
    /* ignore */
  }
  window.dispatchEvent(new CustomEvent(CURRENCY_EVENT, { detail: c }));
}
