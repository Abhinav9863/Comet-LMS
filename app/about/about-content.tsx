'use client';

import { motion } from 'framer-motion';
import { Rocket, Eye, Heart, Layers, ArrowRight, type LucideIcon } from 'lucide-react';
import { ButtonLink } from '@/components/ui/button';

const VALUES: { icon: LucideIcon; title: string; description: string }[] = [
  {
    icon: Rocket,
    title: 'Ship Velocity',
    description:
      "Speed isn't recklessness — it's removing unnecessary friction. We optimize every workflow so your team launches in days, iterates in hours, and never waits on us.",
  },
  {
    icon: Eye,
    title: 'Brand Sovereignty',
    description:
      'Your platform should look like yours. We stay invisible so your brand stays front and center with every learner interaction.',
  },
  {
    icon: Heart,
    title: 'Learner-First',
    description:
      'Every feature decision passes through one filter: does this make the learning experience better? If it only helps admins but hurts learners, we redesign it.',
  },
  {
    icon: Layers,
    title: 'Built to Scale',
    description:
      "Architecture decisions made for 50 users should still hold at 50,000. We build for the growth you're planning, not just the load you have today.",
  },
];

const WHY = [
  {
    title: 'No rebuild required',
    description:
      'You get a production-grade LMS with your branding applied — not a toolkit that requires months of assembly.',
  },
  {
    title: 'Full feature set at every tier',
    description:
      "Gamification, analytics, SCORM, multi-tenant — it's all included. No feature-gating surprises as you grow.",
  },
  {
    title: 'Team that has built this before',
    description:
      "Vexorant's engineering team has shipped learning platforms at scale. We've solved the hard problems so you don't re-discover them.",
  },
];

export default function AboutContent() {
  return (
    <>
      {/* Hero */}
      <section className="relative pt-32 sm:pt-40 pb-16 overflow-hidden">
        <div className="spotlight" aria-hidden />
        <div className="relative mx-auto max-w-4xl px-5 sm:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-3.5 py-1.5 text-xs uppercase tracking-[0.16em] text-white/75"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-accent shadow-[0_0_10px_rgba(139,92,246,0.9)]" />
            About Vexorant
          </motion.div>
          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="mt-6 text-display-lg font-display"
          >
            <span className="gradient-text">The team behind</span>
            <br />
            <span className="gradient-accent-text">the launchpad</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.25 }}
            className="mx-auto mt-6 max-w-2xl text-base sm:text-lg leading-relaxed text-white/65"
          >
            Vexorant builds infrastructure so learning teams can move at the speed of their ideas.
          </motion.p>
        </div>
      </section>

      {/* Mission */}
      <section className="relative pt-16 pb-16 sm:pt-24 sm:pb-24 overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(60%_40%_at_50%_50%,rgba(139,92,246,0.15)_0%,transparent_70%)] pointer-events-none" />
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.8 }}
          className="relative mx-auto max-w-3xl px-5 sm:px-8 text-center"
        >
          <p className="text-xs uppercase tracking-[0.18em] text-accent">Our Mission</p>
          <p className="mt-5 text-2xl sm:text-3xl font-display text-white leading-snug">
            We build the infrastructure layer for learning — so organizations can focus on what
            they teach, not what they build.
          </p>
        </motion.div>
      </section>

      {/* Values grid */}
      <section className="relative py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <motion.h2
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.6 }}
            className="text-display-md gradient-text text-center"
          >
            What we stand on
          </motion.h2>
          <div className="mt-14 grid grid-cols-1 sm:grid-cols-2 gap-5 max-w-4xl mx-auto">
            {VALUES.map(({ icon: Icon, title, description }, i) => (
              <motion.div
                key={title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.55, delay: i * 0.06, ease: [0.22, 1, 0.36, 1] }}
                className="glass-card group relative overflow-hidden rounded-2xl p-7 transition-all duration-300"
              >
                <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-accent/25 to-indigo2/15 border border-white/10 text-accent">
                  <Icon size={20} strokeWidth={1.75} />
                </div>
                <h3 className="mt-5 text-lg font-semibold text-white">{title}</h3>
                <p className="mt-2 text-[0.95rem] leading-relaxed text-white/60">{description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Comet */}
      <section className="relative py-16 sm:py-24">
        <div className="mx-auto max-w-4xl px-5 sm:px-8">
          <motion.h2
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.6 }}
            className="text-display-md gradient-text text-center"
          >
            Why teams choose Comet
          </motion.h2>
          <div className="mt-12 space-y-4">
            {WHY.map(({ title, description }, i) => (
              <motion.div
                key={title}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.55, delay: i * 0.08 }}
                className="flex items-start gap-5 rounded-2xl border border-white/[0.06] bg-white/[0.02] p-6"
              >
                <div className="shrink-0 inline-flex h-10 w-10 items-center justify-center rounded-full bg-accent/15 text-accent text-sm font-semibold">
                  0{i + 1}
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-white">{title}</h3>
                  <p className="mt-1.5 text-[0.95rem] text-white/60 leading-relaxed">{description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="relative py-24 sm:py-32 overflow-hidden">
        <div className="absolute inset-x-0 top-1/2 -translate-y-1/2 h-[500px] bg-[radial-gradient(50%_50%_at_50%_50%,rgba(139,92,246,0.28)_0%,rgba(99,102,241,0.12)_35%,transparent_70%)]" />
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.8 }}
          className="relative mx-auto max-w-3xl px-5 sm:px-8 text-center"
        >
          <h2 className="text-display-md font-display gradient-text">
            Ready to launch your platform?
          </h2>
          <p className="mx-auto mt-5 max-w-xl text-base sm:text-lg text-white/65">
            See Comet LMS in action and we&apos;ll show you how the architecture fits your scale.
          </p>
          <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3">
            <ButtonLink href="/contact" variant="primary" size="lg">
              Book a Demo
              <ArrowRight size={16} />
            </ButtonLink>
            <ButtonLink href="/features" variant="ghost" size="lg">
              See the Platform
            </ButtonLink>
          </div>
        </motion.div>
      </section>
    </>
  );
}
