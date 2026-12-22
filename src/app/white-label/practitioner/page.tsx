import B2BPage, { b2bMetadata } from '@/components/B2BPage';

export const metadata = b2bMetadata('/white-label/practitioner');

export default function Page() {
  return <B2BPage path="/white-label/practitioner" />;
}
