// ─────────────────────────────────────────────────────────────────────
// (meo) route group layout — wraps every chatbot-area route in
// ThemeProvider so meo-frontend's vendor/practitioner theme system
// has its context available. Marketing routes (/, /about, /partners
// etc.) deliberately stay outside this group so they continue to use
// the master design tokens directly without theme-context overhead.
//
// Server component (2026-12-02) so the group can carry metadata: every
// route in here is a signed-in app surface, so it is noindex. A page
// may still override `robots` for itself (/chat keeps follow: true).
// ─────────────────────────────────────────────────────────────────────
import type { Metadata } from 'next';
import { ThemeProvider } from '@/theme/ThemeProvider';

export const metadata: Metadata = {
  robots: { index: false, follow: false },
};

export default function MeoGroupLayout({ children }: { children: React.ReactNode }) {
  return <ThemeProvider>{children}</ThemeProvider>;
}
