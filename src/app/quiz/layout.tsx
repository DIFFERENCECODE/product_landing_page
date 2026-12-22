// /quiz is a client component, so its metadata and JSON-LD live here.
import type { Metadata } from 'next';
import { JsonLd } from '@/components/JsonLd';
import { breadcrumbLd, webPageLd } from '@/lib/seo';

const PAGE_TITLE = 'Metabolic health quiz: find the right Meo kit | Meterbolic';
const PAGE_DESCRIPTION =
  'A two-minute metabolic health quiz that points you to the right Meo kit and explains which markers matter most for you.';

export const metadata: Metadata = {
  title: { absolute: PAGE_TITLE },
  description: PAGE_DESCRIPTION,
  alternates: { canonical: '/quiz' },
  openGraph: { type: 'website', url: '/quiz', siteName: 'Meterbolic', locale: 'en_GB', title: PAGE_TITLE, description: PAGE_DESCRIPTION },
  twitter: { card: 'summary_large_image', title: PAGE_TITLE, description: PAGE_DESCRIPTION },
};

export default function QuizLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <JsonLd data={[breadcrumbLd([{ name: 'Quiz', path: '/quiz' }]), webPageLd('WebPage', 'Metabolic health quiz', PAGE_DESCRIPTION, '/quiz')]} />
      {children}
    </>
  );
}
