import type { Metadata } from 'next';
import { Suspense } from 'react';
import ContactContent from './contact-content';

export const metadata: Metadata = {
  title: 'Contact Sales | Comet LMS by Vexorant',
  description:
    "Get in touch with the Comet LMS team. Tell us about your training goals and learner count — we'll scope your platform and schedule a walkthrough.",
};

export default function ContactPage() {
  return (
    <Suspense fallback={null}>
      <ContactContent />
    </Suspense>
  );
}
