'use client';

import Image from 'next/image';
import { motion } from 'framer-motion';
import { ArrowRight, Sparkles } from 'lucide-react';
import { ButtonLink } from '@/components/ui/button';

export default function Hero() {
  return (
    <section className="relative overflow-hidden pt-32 pb-16 sm:pt-40 sm:pb-24">
      {/* Background — radial spotlight, gradient mesh, grid floor */}
      <div className="spotlight" aria-hidden />
      <div className="grid-floor" aria-hidden />
      <div className="glow-floor" aria-hidden />

      {/* Floating ambient particles */}
      <FloatingDots />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <div className="mx-auto max-w-4xl text-center">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-3.5 py-1.5 text-xs sm:text-[0.78rem] text-white/75 backdrop-blur-sm"
          >
            <Sparkles size={13} className="text-accent" />
            <span className="uppercase tracking-[0.16em]">
              White-label LMS infrastructure
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="mt-6 text-display-xl font-display"
          >
            <span className="gradient-text">Launch Your Branded</span>
            <br />
            <span className="gradient-accent-text">Learning Platform</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="mx-auto mt-6 max-w-2xl text-base sm:text-lg leading-relaxed text-white/65"
          >
            A fully customizable, white-label LMS with the depth of an enterprise platform and
            the deployment speed of a startup launch. Your brand. Your domain. Your rules.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="mt-9 flex flex-col sm:flex-row items-center justify-center gap-3"
          >
            <ButtonLink href="/contact" variant="primary" size="lg">
              Book a Demo
              <ArrowRight size={16} />
            </ButtonLink>
            <ButtonLink href="/features" variant="ghost" size="lg">
              Explore Features
            </ButtonLink>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.7, delay: 0.55 }}
            className="mt-6 text-xs text-white/45"
          >
            No credit card required · Live walkthrough in 30 minutes
          </motion.div>
        </div>

        {/* Hero image — floating perspective dashboard mock */}
        <motion.div
          initial={{ opacity: 0, y: 60, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 1.1, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="relative mx-auto mt-14 sm:mt-20 max-w-5xl"
        >
          <motion.div
            animate={{ y: [0, -8, 0] }}
            transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
            className="relative"
          >
            {/* Glow under image */}
            <div className="absolute inset-x-10 -bottom-6 h-24 bg-[radial-gradient(50%_50%_at_50%_50%,rgba(139,92,246,0.5)_0%,transparent_70%)] blur-2xl" />

            <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-white/[0.02] shadow-glow-lg">
              <Image
                src="/assets/hero.png"
                alt="Comet LMS dashboard preview"
                width={2400}
                height={1400}
                priority
                className="w-full h-auto"
              />
              {/* Subtle gradient veneer on top of image */}
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-bg/40 via-transparent to-transparent" />
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

function FloatingDots() {
  // 8 animated ambient dots scattered around the hero
  const dots = [
    { top: '14%', left: '8%', delay: 0, size: 4 },
    { top: '22%', left: '88%', delay: 1.2, size: 3 },
    { top: '38%', left: '12%', delay: 2.4, size: 5 },
    { top: '46%', left: '92%', delay: 0.8, size: 3 },
    { top: '8%', left: '50%', delay: 1.8, size: 3 },
    { top: '64%', left: '6%', delay: 0.5, size: 4 },
    { top: '70%', left: '94%', delay: 2.2, size: 4 },
    { top: '30%', left: '48%', delay: 1.5, size: 2 },
  ];
  return (
    <div className="pointer-events-none absolute inset-0" aria-hidden>
      {dots.map((d, i) => (
        <motion.span
          key={i}
          className="absolute rounded-full bg-accent shadow-[0_0_16px_rgba(139,92,246,0.9)]"
          style={{ top: d.top, left: d.left, width: d.size, height: d.size }}
          animate={{ opacity: [0.2, 0.9, 0.2], scale: [1, 1.4, 1] }}
          transition={{ duration: 3.5, delay: d.delay, repeat: Infinity, ease: 'easeInOut' }}
        />
      ))}
    </div>
  );
}
