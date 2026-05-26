import type { Metadata } from 'next';
import AboutContent from './about-content';

export const metadata: Metadata = {
  title: 'About Vexorant | The Team Behind Comet LMS',
  description:
    'Vexorant builds white-label learning infrastructure so training teams launch fast. Meet the team, our mission, and why we built Comet LMS.',
};

export default function AboutPage() {
  return <AboutContent />;
}
