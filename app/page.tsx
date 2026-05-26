import Hero from '@/components/sections/hero';
import FeatureHighlights from '@/components/sections/feature-highlights';
import Showcase from '@/components/sections/showcase';
import MiniFeatures from '@/components/sections/mini-features';
import FinalCta from '@/components/sections/final-cta';

export default function Home() {
  return (
    <>
      <Hero />
      <FeatureHighlights />
      <Showcase />
      <MiniFeatures />
      <FinalCta />
    </>
  );
}
