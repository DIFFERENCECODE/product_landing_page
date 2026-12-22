// Visible FAQ (the site's <details>/<summary> treatment from the home
// page) plus the matching FAQPage JSON-LD, so answer engines can quote
// the page. Server component.
import { C, FONT_SERIF } from '@/lib/design-tokens';
import { JsonLd } from '@/components/JsonLd';
import { faqLd, type FaqItem } from '@/lib/seo';

export function FaqSection({
  items,
  heading = 'Frequently asked questions',
  eyebrow,
  deep = false,
  id = 'faq',
}: {
  items: readonly FaqItem[];
  heading?: string;
  eyebrow?: string;
  /** Use the deeper background band so the section alternates with its neighbours. */
  deep?: boolean;
  id?: string;
}) {
  if (!items.length) return null;
  return (
    <section id={id} className="py-16 sm:py-24 px-5 sm:px-6 scroll-mt-24" style={{ background: deep ? C.bgDeep : C.bg }}>
      <JsonLd data={faqLd(items)} />
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-10">
          {eyebrow && (
            <p className="text-xs font-semibold tracking-wide mb-3" style={{ color: C.pillFg }}>
              {eyebrow}
            </p>
          )}
          <h2
            className="font-bold leading-tight"
            style={{ color: C.fg, fontFamily: FONT_SERIF, fontSize: 'clamp(28px, 4vw, 38px)', textWrap: 'balance' }}
          >
            {heading}
          </h2>
        </div>
        <div className="space-y-3">
          {items.map((item) => (
            <details
              key={item.q}
              className="group rounded-2xl px-5 py-4 transition-colors"
              style={{ background: 'rgba(30,70,60,0.85)', border: `1px solid ${C.border}` }}
            >
              <summary className="cursor-pointer list-none flex items-center justify-between gap-4">
                <span className="font-semibold text-base" style={{ color: C.fg }}>
                  {item.q}
                </span>
                <span
                  className="shrink-0 transition-transform group-open:rotate-45 text-xl leading-none"
                  style={{ color: C.primary }}
                  aria-hidden
                >
                  +
                </span>
              </summary>
              <p className="mt-3 text-sm leading-relaxed" style={{ color: C.muted }}>
                {item.a}
              </p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
