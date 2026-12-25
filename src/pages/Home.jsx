
import { Hero } from '../components/Hero';
import { StatsStrip } from '../components/StatsStrip';
import { CapabilitiesDial } from '../components/CapabilitiesDial';
import { STUDIO_IMAGES } from '../data/images';

export function HomePage({ onBrowseCategory }) {
  return (
    <>
      <Hero heroImage={STUDIO_IMAGES.hero} />
      <StatsStrip />
      <CapabilitiesDial onBrowseCategory={onBrowseCategory} />
    </>
  );
}
