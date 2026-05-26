'use client';

import { motion } from 'framer-motion';
import clsx from 'clsx';

type Props = {
  eyebrow?: string;
  title: React.ReactNode;
  description?: React.ReactNode;
  align?: 'left' | 'center';
  className?: string;
};

export function SectionHeading({ eyebrow, title, description, align = 'center', className }: Props) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      className={clsx(
        'mx-auto max-w-3xl',
        align === 'center' ? 'text-center' : 'text-left',
        className,
      )}
    >
      {eyebrow && (
        <div
          className={clsx(
            'mb-4 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-3 py-1 text-xs uppercase tracking-[0.18em] text-white/70',
          )}
        >
          <span className="h-1.5 w-1.5 rounded-full bg-accent shadow-[0_0_12px_rgba(139,92,246,0.7)]" />
          {eyebrow}
        </div>
      )}
      <h2 className="text-display-md gradient-text">{title}</h2>
      {description && (
        <p className="mt-5 text-base sm:text-lg text-white/65 leading-relaxed">{description}</p>
      )}
    </motion.div>
  );
}
