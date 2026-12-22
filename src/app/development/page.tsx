import B2BPage, { b2bMetadata } from '@/components/B2BPage';

export const metadata = b2bMetadata('/development');

export default function Page() {
  return <B2BPage path="/development" />;
}
