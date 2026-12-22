// Server layout for this segment: the pages inside are client components
// and cannot export metadata themselves. Everything here is a sign-in,
// checkout or legacy surface, so it is kept out of the index.
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Signing you in',
  alternates: { canonical: '/auth-callback' },
  robots: { index: false, follow: false },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
