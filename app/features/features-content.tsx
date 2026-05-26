'use client';

import { motion } from 'framer-motion';
import {
  Globe,
  LayoutTemplate,
  FileCheck,
  BarChart3,
  Award,
  Trophy,
  Plug,
  Smartphone,
  Building2,
  Lock,
  Library,
  Sparkles,
  ArrowRight,
  type LucideIcon,
} from 'lucide-react';
import { ButtonLink } from '@/components/ui/button';

type Feature = {
  icon: LucideIcon;
  title: string;
  description: string;
};

const FEATURES: Feature[] = [
  {
    icon: Globe,
    title: 'White-Label Branding & Custom Domains',
    description:
      "Apply your logo, color palette, and typography across every learner touchpoint. Connect your own domain — learners see learn.yourcompany.com, never ours.",
  },
  {
    icon: LayoutTemplate,
    title: 'Visual Course Builder',
    description:
      'Drag-and-drop course authoring with support for video, text, PDFs, embeds, quizzes, and assignments. Publish in minutes without writing code.',
  },
  {
    icon: FileCheck,
    title: 'SCORM & xAPI Compliance',
    description:
      'Import SCORM 1.2/2004 packages and track xAPI statements for granular analytics. Meet compliance requirements without custom development.',
  },
  {
    icon: BarChart3,
    title: 'Learner Analytics & Reporting',
    description:
      'Real-time dashboards showing completion rates, assessment scores, engagement heatmaps, and cohort comparisons. Export to CSV or push to your BI tools.',
  },
  {
    icon: Award,
    title: 'Certifications & Badges',
    description:
      'Auto-issue branded certificates on course completion. Configure expiry dates, renewal paths, and digital badge credentials learners can share.',
  },
  {
    icon: Trophy,
    title: 'Gamification Engine',
    description:
      'Points, leaderboards, streaks, and achievement badges that drive engagement without feeling gimmicky. Configure rules per course or org-wide.',
  },
  {
    icon: Plug,
    title: 'Integrations: Zoom, Slack, Salesforce, Zapier',
    description:
      'Native connectors for live sessions, team notifications, CRM sync, and workflow automation. Plus REST API and webhooks for anything custom.',
  },
  {
    icon: Smartphone,
    title: 'Mobile Learning',
    description:
      'Responsive web experience plus optional white-label native apps (iOS & Android). Learners access content offline and sync progress automatically.',
  },
  {
    icon: Building2,
    title: 'Multi-Tenant Organizations',
    description:
      'Spin up isolated sub-orgs with their own branding, user pools, and content libraries. Ideal for training companies serving multiple clients.',
  },
  {
    icon: Lock,
    title: 'Role-Based Access Control',
    description:
      'Granular permissions for admins, instructors, managers, and learners. Define custom roles and scope visibility by org, team, or content group.',
  },
  {
    icon: Library,
    title: 'Content Library & Marketplace',
    description:
      'Curate a shared content library across your org or sell courses through a built-in storefront with payment processing.',
  },
  {
    icon: Sparkles,
    title: 'AI Assist (Enterprise add-on)',
    description:
      'Generate course outlines, quiz questions, and learning objectives from your source material. Available as an Enterprise add-on — AI drafts the structure; you refine and publish.',
  },
];

export default function FeaturesContent() {
  return (
    <>
      {/* Hero */}
      <section className="relative pt-32 sm:pt-40 pb-16 overflow-hidden">
        <div className="spotlight" aria-hidden />
        <div className="relative mx-auto max-w-5xl px-5 sm:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-3.5 py-1.5 text-xs uppercase tracking-[0.16em] text-white/75"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-accent shadow-[0_0_10px_rgba(139,92,246,0.9)]" />
            Platform Capabilities
          </motion.div>
          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="mt-6 text-display-lg font-display"
          >
            <span className="gradient-text">Everything you need to run</span>
            <br />
            <span className="gradient-accent-text">a world-class learning platform</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="mx-auto mt-6 max-w-2xl text-base sm:text-lg leading-relaxed text-white/65"
          >
            Comet LMS ships with the full feature set — white-label branding, content authoring,
            compliance tooling, analytics, and integrations — so you can focus on what you teach,
            not what you build.
          </motion.p>
        </div>
      </section>

      {/* Features grid */}
      <section className="relative py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {FEATURES.map((feature, i) => (
              <FeatureCard key={feature.title} {...feature} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="relative py-24 sm:py-32 overflow-hidden">
        <div className="absolute inset-x-0 top-1/2 -translate-y-1/2 h-[500px] bg-[radial-gradient(50%_50%_at_50%_50%,rgba(139,92,246,0.28)_0%,rgba(99,102,241,0.12)_35%,transparent_70%)]" />
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="relative mx-auto max-w-3xl px-5 sm:px-8 text-center"
        >
          <h2 className="text-display-md font-display gradient-text">
            All of this — in your branded LMS.
          </h2>
          <p className="mx-auto mt-5 max-w-xl text-base sm:text-lg text-white/65">
            See how the full feature set comes together for your team in a personalized walkthrough.
          </p>
          <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3">
            <ButtonLink href="/contact" variant="primary" size="lg">
              Book a Demo
              <ArrowRight size={16} />
            </ButtonLink>
            <ButtonLink href="/pricing" variant="ghost" size="lg">
              See Pricing
            </ButtonLink>
          </div>
        </motion.div>
      </section>
    </>
  );
}

function FeatureCard({ icon: Icon, title, description, index }: Feature & { index: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.55, delay: (index % 3) * 0.06, ease: [0.22, 1, 0.36, 1] }}
      className="glass-card group relative overflow-hidden rounded-2xl p-6 sm:p-7 transition-all duration-300"
    >
      <div className="pointer-events-none absolute -top-12 -left-12 h-36 w-36 rounded-full bg-accent/20 blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
      <div className="relative inline-flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-accent/25 to-indigo2/15 border border-white/10 text-accent shadow-[0_0_24px_rgba(139,92,246,0.2)]">
        <Icon size={20} strokeWidth={1.75} />
      </div>
      <h3 className="relative mt-5 text-[1.05rem] font-semibold tracking-tight text-white leading-snug">
        {title}
      </h3>
      <p className="relative mt-2 text-[0.92rem] leading-relaxed text-white/60">{description}</p>
    </motion.div>
  );
}
