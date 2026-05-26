import Link from 'next/link';
import Image from 'next/image';
import { Github, Linkedin, Twitter, Youtube } from 'lucide-react';

const FOOTER_LINKS = [
  {
    heading: 'Product',
    links: [
      { label: 'Features', href: '/features' },
      { label: 'Pricing', href: '/pricing' },
      { label: 'Integrations', href: '/features#integrations' },
      { label: 'Changelog', href: '#' },
      { label: 'System Status', href: '#' },
    ],
  },
  {
    heading: 'Company',
    links: [
      { label: 'About', href: '/about' },
      { label: 'Contact', href: '/contact' },
      { label: 'Careers', href: '#' },
      { label: 'Blog', href: '#' },
    ],
  },
  {
    heading: 'Resources',
    links: [
      { label: 'Documentation', href: '#' },
      { label: 'API Reference', href: '#' },
      { label: 'Help Center', href: '#' },
      { label: 'Webinars', href: '#' },
    ],
  },
  {
    heading: 'Legal',
    links: [
      { label: 'Privacy Policy', href: '#' },
      { label: 'Terms of Service', href: '#' },
      { label: 'Security', href: '#' },
      { label: 'Cookie Settings', href: '#' },
    ],
  },
];

const SOCIALS = [
  { Icon: Twitter, href: 'https://twitter.com', label: 'Twitter' },
  { Icon: Linkedin, href: 'https://linkedin.com', label: 'LinkedIn' },
  { Icon: Youtube, href: 'https://youtube.com', label: 'YouTube' },
  { Icon: Github, href: 'https://github.com', label: 'GitHub' },
];

export default function Footer() {
  return (
    <footer className="relative mt-20 border-t border-white/[0.06] bg-bg">
      {/* Subtle top glow */}
      <div className="pointer-events-none absolute inset-x-0 -top-40 h-40 bg-[radial-gradient(50%_50%_at_50%_100%,rgba(139,92,246,0.15)_0%,transparent_70%)]" />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8 py-16">
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-10 lg:gap-12">
          <div className="col-span-2 lg:col-span-2">
            <Link href="/" className="inline-flex items-center gap-2.5">
              <div className="relative h-8 w-8 shrink-0">
                <Image src="/assets/logo-mark.png" alt="" fill sizes="32px" className="object-contain" />
              </div>
              <span className="font-semibold tracking-tight">
                Comet LMS<span className="text-white/45 font-normal"> by Vexorant</span>
              </span>
            </Link>
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-white/60">
              White-label learning infrastructure for teams that scale. Launch your branded platform without
              building from scratch.
            </p>
            <div className="mt-6 flex items-center gap-3">
              {SOCIALS.map(({ Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-white/[0.03] text-white/65 transition-all hover:border-accent/40 hover:bg-accent/10 hover:text-white"
                >
                  <Icon size={16} />
                </a>
              ))}
            </div>
          </div>

          {FOOTER_LINKS.map((col) => (
            <div key={col.heading}>
              <h3 className="text-xs uppercase tracking-[0.18em] text-white/45">{col.heading}</h3>
              <ul className="mt-4 space-y-2.5">
                {col.links.map((l) => (
                  <li key={l.label}>
                    <Link
                      href={l.href}
                      className="text-sm text-white/70 transition-colors hover:text-white"
                    >
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-14 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between border-t border-white/[0.06] pt-6">
          <p className="text-sm text-white/50">
            © 2026 Vexorant. Comet LMS is a product of Vexorant.
          </p>
          <p className="text-xs text-white/40">
            Built for learning teams that move at the speed of their ideas.
          </p>
        </div>
      </div>
    </footer>
  );
}
