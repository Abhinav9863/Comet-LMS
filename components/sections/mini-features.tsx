'use client';

import { motion } from 'framer-motion';
import { Award, Globe, Plug, Smartphone, Trophy, Lock, type LucideIcon } from 'lucide-react';
import { SectionHeading } from '@/components/ui/section-heading';

const ITEMS: { icon: LucideIcon; title: string; description: string }[] = [
  { icon: Globe, title: 'Custom domains', description: 'Run on learn.yourcompany.com — never on ours.' },
  { icon: Award, title: 'Certifications & badges', description: 'Auto-issued, branded, sharable credentials.' },
  { icon: Trophy, title: 'Gamification engine', description: 'Points, leaderboards, streaks — without the cheese.' },
  { icon: Smartphone, title: 'Mobile learning', description: 'Responsive web + optional white-label native apps.' },
  { icon: Plug, title: 'REST API & webhooks', description: 'Integrate with anything — built developer-first.' },
  { icon: Lock, title: 'Role-based access control', description: 'Granular permissions for admins, instructors, and learners.' },
];

export default function MiniFeatures() {
  return (
    <section className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="And much more"
          title={<span className="gradient-text">Six more reasons to ship on Comet</span>}
          description="Every Growth-tier customer gets the full feature set — no add-on tax, no per-seat surprises as you scale."
        />

        <div className="mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {ITEMS.map(({ icon: Icon, title, description }, i) => (
            <motion.div
              key={title}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.55, delay: i * 0.05, ease: [0.22, 1, 0.36, 1] }}
              className="flex items-start gap-4 rounded-xl border border-white/[0.06] bg-white/[0.015] hover:bg-white/[0.03] hover:border-white/[0.12] transition-all duration-300 p-5"
            >
              <div className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br from-accent/20 to-indigo2/10 border border-white/[0.08] text-accent">
                <Icon size={18} strokeWidth={1.75} />
              </div>
              <div>
                <p className="text-base font-semibold text-white">{title}</p>
                <p className="mt-1 text-sm text-white/55 leading-relaxed">{description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
