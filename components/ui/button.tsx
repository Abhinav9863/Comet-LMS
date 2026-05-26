'use client';

import Link from 'next/link';
import clsx from 'clsx';
import { forwardRef, type ButtonHTMLAttributes, type ReactNode } from 'react';

type Variant = 'primary' | 'ghost' | 'subtle';
type Size = 'sm' | 'md' | 'lg';

const variantClass: Record<Variant, string> = {
  primary: 'btn-primary',
  ghost: 'btn-ghost',
  subtle:
    'bg-white/[0.03] text-white/80 border border-white/10 hover:bg-white/[0.06] hover:text-white',
};

const sizeClass: Record<Size, string> = {
  sm: 'px-4 py-2 text-sm',
  md: 'px-6 py-3 text-[0.95rem]',
  lg: 'px-7 py-3.5 text-base',
};

type CommonProps = {
  variant?: Variant;
  size?: Size;
  className?: string;
  children: ReactNode;
};

type ButtonProps = CommonProps & ButtonHTMLAttributes<HTMLButtonElement> & { href?: undefined };
type LinkProps = CommonProps & { href: string; target?: string; rel?: string };

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(function Button(
  { variant = 'primary', size = 'md', className, children, ...rest },
  ref,
) {
  return (
    <button
      ref={ref}
      className={clsx('btn-pill', variantClass[variant], sizeClass[size], className)}
      {...rest}
    >
      {children}
    </button>
  );
});

export function ButtonLink({ variant = 'primary', size = 'md', className, href, children, target, rel }: LinkProps) {
  const isExternal = href.startsWith('http');
  const targetAttr = target ?? (isExternal ? '_blank' : undefined);
  const relAttr = rel ?? (isExternal ? 'noopener noreferrer' : undefined);
  return (
    <Link
      href={href}
      target={targetAttr}
      rel={relAttr}
      className={clsx('btn-pill', variantClass[variant], sizeClass[size], className)}
    >
      {children}
    </Link>
  );
}
