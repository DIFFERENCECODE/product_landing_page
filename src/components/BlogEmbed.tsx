// Maps a post's `embed:` frontmatter key to an interactive component.
// Server component: it only chooses which client component to render.
import { LipidRatioCalculator } from '@/components/LipidRatioCalculator';
import { WaistHeightCalculator } from '@/components/WaistHeightCalculator';

export function BlogEmbed({ name }: { name?: string }) {
  switch (name) {
    case 'lipid-ratio-calculator':
      return <LipidRatioCalculator />;
    case 'waist-height-calculator':
      return <WaistHeightCalculator />;
    default:
      return null;
  }
}
