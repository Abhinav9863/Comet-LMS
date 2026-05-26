import type { Metadata } from 'next';
import FeaturesContent from './features-content';

export const metadata: Metadata = {
  title: 'Features | Comet LMS — Full-Stack White-Label LMS',
  description:
    'Explore Comet LMS features: white-label branding, visual course builder, SCORM/xAPI, learner analytics, gamification, multi-tenant orgs, AI assist, and more.',
};

export default function FeaturesPage() {
  return <FeaturesContent />;
}
