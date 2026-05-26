'use client';

import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { ButtonLink } from '@/components/ui/button';

export default function FinalCta() {
  return (
    <section className="relative py-24 sm:py-32 overflow-hidden">
      <div className="absolute inset-0">
        <div className="absolute inset-x-0 top-1/2 -translate-y-1/2 h-[600px] bg-[radial-gradient(50%_50%_at_50%_50%,rgba(139,92,246,0.32)_0%,rgba(99,102,241,0.14)_35%,transparent_70%)]" />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-100px' }}
        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        className="relative mx-auto max-w-4xl px-5 sm:px-8 text-center"
      >
        <div className="inline-flex items-center gap-2 rounded-full border border-accent/30 bg-accent/10 px-4 py-1.5 text-xs uppercase tracking-[0.18em] text-accent">
          <span className="h-1.5 w-1.5 rounded-full bg-accent shadow-[0_0_10px_rgba(139,92,246,0.9)]" />
          Ready when you are
        </div>

        <h2 className="mt-6 text-display-lg font-display">
          <span className="gradient-text">Stop building.</span>
          <br />
          <span className="gradient-accent-text">Start launching.</span>
        </h2>

        <p className="mx-auto mt-6 max-w-xl text-base sm:text-lg text-white/65 leading-relaxed">
          Tell us about your training goals and learner count — we&apos;ll scope your platform and
          show you Comet in action within one business day.
        </p>

        <div className="mt-9 flex flex-col sm:flex-row items-center justify-center gap-3">
          <ButtonLink href="/contact" variant="primary" size="lg">
            Book a Demo
            <ArrowRight size={16} />
          </ButtonLink>
          <ButtonLink href="/pricing" variant="ghost" size="lg">
            See Plans
          </ButtonLink>
        </div>

        <p className="mt-6 text-xs text-white/40">
          Reply within one business day · Walkthrough takes 30 minutes
        </p>
      </motion.div>
    </section>
  );
}
