'use client';

import { motion } from 'framer-motion';
import { Palette, Blocks, BarChart3, ShieldCheck, Users, Zap, type LucideIcon } from 'lucide-react';
import { SectionHeading } from '@/components/ui/section-heading';

type Feature = {
  icon: LucideIcon;
  title: string;
  description: string;
};

const FEATURES: Feature[] = [
  {
    icon: Palette,
    title: 'Full White-Label',
    description:
      'Custom domains, branded themes, and zero vendor watermarks. Your platform looks like yours from day one.',
  },
  {
    icon: Blocks,
    title: 'Drag-and-Drop Builder',
    description:
      'Create courses with multimedia lessons, quizzes, and assignments — no developer required.',
  },
  {
    icon: BarChart3,
    title: 'Learner Analytics',
    description:
      'Track completion rates, engagement scores, and skill gaps with real-time dashboards.',
  },
  {
    icon: ShieldCheck,
    title: 'SCORM & xAPI Ready',
    description:
      'Import industry-standard content packages and track granular learning data across tools.',
  },
  {
    icon: Users,
    title: 'Multi-Tenant Orgs',
    description:
      'Serve multiple client organizations from one instance — each with isolated branding and data.',
  },
  {
    icon: Zap,
    title: '50+ Integrations',
    description:
      'Connect Zoom, Slack, Salesforce, Zapier, and your custom stack via webhooks and REST API.',
  },
];

export default function FeatureHighlights() {
  return (
    <section className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="What's included"
          title={
            <>
              <span className="gradient-text">Everything you need to run</span>
              <br />
              <span className="gradient-accent-text">a serious learning platform</span>
            </>
          }
          description="A full-stack LMS with the features your buyers expect — bundled, not bolted on. No upsell conversation every time you grow."
        />

        <div className="mt-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {FEATURES.map((feature, i) => (
            <FeatureCard key={feature.title} {...feature} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}

function FeatureCard({ icon: Icon, title, description, index }: Feature & { index: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.6, delay: index * 0.06, ease: [0.22, 1, 0.36, 1] }}
      className="glass-card group relative overflow-hidden rounded-2xl p-6 sm:p-7 transition-all duration-300"
    >
      {/* Top-left glow blob */}
      <div className="pointer-events-none absolute -top-12 -left-12 h-36 w-36 rounded-full bg-accent/20 blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

      <div className="relative inline-flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-accent/25 to-indigo2/15 border border-white/10 text-accent shadow-[0_0_24px_rgba(139,92,246,0.2)]">
        <Icon size={20} strokeWidth={1.75} />
      </div>
      <h3 className="relative mt-5 text-lg font-semibold tracking-tight text-white">{title}</h3>
      <p className="relative mt-2 text-[0.95rem] leading-relaxed text-white/60">{description}</p>
    </motion.div>
  );
}
