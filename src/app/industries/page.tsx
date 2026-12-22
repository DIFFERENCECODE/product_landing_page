import B2BPage, { b2bMetadata } from '@/components/B2BPage';

export const metadata = b2bMetadata('/industries');

export default function Page() {
  return <B2BPage path="/industries" />;
}
