import type { Metadata } from 'next';
import PricingContent from './pricing-content';

export const metadata: Metadata = {
  title: 'Pricing | Comet LMS — Growth & Enterprise Plans',
  description:
    'Two straightforward plans for white-label LMS teams. Full feature set on Growth, dedicated infrastructure and custom development on Enterprise. Talk to sales.',
};

export default function PricingPage() {
  return <PricingContent />;
}
