'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { Check, Plus, Minus, ArrowRight, Sparkles } from 'lucide-react';
import { useState } from 'react';
import { ButtonLink } from '@/components/ui/button';

const GROWTH_FEATURES = [
  'Full white-label branding & custom domain',
  'Visual course builder with multimedia support',
  'SCORM & xAPI content import',
  'Learner analytics & reporting dashboards',
  'Certifications & digital badges',
  'Gamification (points, leaderboards, streaks)',
  '50+ native integrations (Zoom, Slack, Salesforce, Zapier)',
  'Mobile-responsive learning + PWA',
  'Multi-tenant org support (up to 5 sub-orgs)',
  'Role-based access control',
  'Email support with 24-hour response SLA',
];

const ENTERPRISE_ADDONS = [
  'Custom integrations built to your spec (SSO, HRIS, proprietary systems)',
  'Dedicated infrastructure (single-tenant deployment, region selection)',
  '99.9% uptime SLA with incident escalation',
  'Priority support with < 4-hour response time',
  'Custom feature development with roadmap influence',
  'Dedicated Customer Success Manager',
  'Security review & SOC 2 Type II compliance documentation',
  'White-glove onboarding (data migration, branding setup, training)',
  'AI Assist — course outlines, quiz generation, and learning objectives',
];

const FAQS = [
  {
    q: 'What exactly can I white-label?',
    a: 'Everything learner-facing — your domain, logo, color scheme, email templates, certificate designs, and optional native mobile apps. There is no Comet or Vexorant branding visible to your end users on any plan.',
  },
  {
    q: 'How does billing work? Are there long-term contracts?',
    a: "We offer annual agreements with monthly billing available on request. No multi-year lock-ins required. Pricing is based on your active learner count and tier — we'll scope this during your sales conversation.",
  },
  {
    q: 'How quickly can we go live?',
    a: 'Most Growth customers are live within 1-2 weeks. Enterprise deployments with custom integrations and data migration typically take 4-6 weeks, depending on scope. Your onboarding specialist manages the timeline.',
  },
  {
    q: 'Can you migrate our data from another LMS?',
    a: 'Yes. We support structured data imports (users, course progress, certificates) from most major platforms. Enterprise customers receive hands-on migration support including data mapping and validation.',
  },
  {
    q: 'What security and compliance standards do you meet?',
    a: 'Comet LMS runs on SOC 2 Type II audited infrastructure with AES-256 encryption at rest and in transit. We support SAML SSO, SCIM provisioning, and GDPR-compliant data handling. Enterprise customers receive dedicated security review documentation.',
  },
  {
    q: 'Can you build custom features for our use case?',
    a: 'Enterprise customers get access to custom feature development — from bespoke integrations to workflow-specific modules. We scope these collaboratively and deliver on agreed timelines with your dedicated CSM.',
  },
];

export default function PricingContent() {
  return (
    <>
      {/* Hero */}
      <section className="relative pt-32 sm:pt-40 pb-12 overflow-hidden">
        <div className="spotlight" aria-hidden />
        <div className="relative mx-auto max-w-4xl px-5 sm:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-3.5 py-1.5 text-xs uppercase tracking-[0.16em] text-white/75"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-accent shadow-[0_0_10px_rgba(139,92,246,0.9)]" />
            Pricing
          </motion.div>
          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="mt-6 text-display-lg font-display"
          >
            <span className="gradient-text">Simple plans.</span>
            <br />
            <span className="gradient-accent-text">Serious platform.</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="mx-auto mt-6 max-w-2xl text-base sm:text-lg leading-relaxed text-white/65"
          >
            Two tiers, no hidden fees. Every plan includes the full Comet LMS feature set —
            pick the level of infrastructure and support your team needs.
          </motion.p>
        </div>
      </section>

      {/* Pricing cards */}
      <section className="relative py-12">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Growth */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              className="relative rounded-3xl border border-white/[0.08] bg-white/[0.02] backdrop-blur-xl p-8 sm:p-10"
            >
              <div className="flex items-baseline justify-between">
                <h2 className="text-2xl font-semibold text-white">Growth</h2>
                <span className="text-xs uppercase tracking-[0.18em] text-white/45">Standard</span>
              </div>
              <p className="mt-3 text-sm text-white/60 leading-relaxed">
                The full-featured white-label LMS for teams ready to launch and scale. For training companies,
                course creators, and L&D teams who need a production-ready platform without enterprise procurement cycles.
              </p>

              <div className="mt-7 mb-7 flex items-baseline gap-2">
                <span className="text-3xl font-semibold text-white">Custom</span>
                <span className="text-sm text-white/45">based on learners</span>
              </div>

              <ButtonLink href="/contact?plan=growth" variant="ghost" size="lg" className="w-full">
                Talk to Sales
                <ArrowRight size={16} />
              </ButtonLink>

              <div className="mt-8 pt-8 border-t border-white/[0.06]">
                <p className="text-xs uppercase tracking-[0.16em] text-white/45 mb-5">What&apos;s included</p>
                <ul className="space-y-3">
                  {GROWTH_FEATURES.map((f) => (
                    <li key={f} className="flex items-start gap-3 text-sm text-white/75">
                      <Check size={16} className="mt-0.5 shrink-0 text-accent" />
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>

            {/* Enterprise — featured */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 0.7, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
              className="relative rounded-3xl p-[1px] bg-gradient-to-br from-accent/60 via-indigo2/40 to-cyan2/40"
            >
              <div className="rounded-[calc(1.5rem-1px)] bg-bg/95 backdrop-blur-xl p-8 sm:p-10 h-full">
                <div className="flex items-baseline justify-between">
                  <h2 className="text-2xl font-semibold text-white flex items-center gap-2">
                    Enterprise
                    <Sparkles size={16} className="text-accent" />
                  </h2>
                  <span className="text-xs uppercase tracking-[0.18em] text-accent">Featured</span>
                </div>
                <p className="mt-3 text-sm text-white/60 leading-relaxed">
                  Dedicated infrastructure, hands-on support, and custom development for organizations
                  managing 2,000+ learners who need guaranteed uptime, security reviews, and a dedicated team.
                </p>

                <div className="mt-7 mb-7 flex items-baseline gap-2">
                  <span className="text-3xl font-semibold text-white">Custom</span>
                  <span className="text-sm text-white/45">tailored to your scope</span>
                </div>

                <ButtonLink href="/contact?plan=enterprise" variant="primary" size="lg" className="w-full">
                  Contact Enterprise Sales
                  <ArrowRight size={16} />
                </ButtonLink>

                <div className="mt-8 pt-8 border-t border-white/[0.06]">
                  <p className="text-xs uppercase tracking-[0.16em] text-white/45 mb-5">
                    Everything in Growth, plus:
                  </p>
                  <ul className="space-y-3">
                    {ENTERPRISE_ADDONS.map((f) => (
                      <li key={f} className="flex items-start gap-3 text-sm text-white/85">
                        <Check size={16} className="mt-0.5 shrink-0 text-accent" />
                        <span>{f}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </motion.div>
          </div>

          <p className="mt-8 text-center text-xs text-white/45">
            Pricing scales with your active learner count. We&apos;ll scope it during the sales conversation.
          </p>
        </div>
      </section>

      {/* FAQ */}
      <section className="relative py-24 sm:py-32">
        <div className="mx-auto max-w-5xl px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
            <div className="lg:col-span-5">
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.6 }}
              >
                <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-3 py-1 text-xs uppercase tracking-[0.18em] text-white/70">
                  <span className="h-1.5 w-1.5 rounded-full bg-accent shadow-[0_0_12px_rgba(139,92,246,0.7)]" />
                  FAQ
                </div>
                <h2 className="mt-5 text-display-md gradient-text">Frequently asked questions</h2>
                <p className="mt-5 text-white/65 leading-relaxed">
                  Haven&apos;t found what you&apos;re looking for?{' '}
                  <a href="/contact" className="text-accent underline-offset-4 hover:underline">
                    Contact us.
                  </a>
                </p>
              </motion.div>
            </div>
            <div className="lg:col-span-7">
              <FAQAccordion />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

function FAQAccordion() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="space-y-3">
      {FAQS.map((faq, i) => {
        const isOpen = openIndex === i;
        return (
          <motion.div
            key={faq.q}
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.5, delay: i * 0.05 }}
            className="rounded-2xl border border-white/[0.08] bg-white/[0.015] overflow-hidden"
          >
            <button
              onClick={() => setOpenIndex(isOpen ? null : i)}
              className="w-full flex items-center justify-between gap-4 px-5 sm:px-6 py-5 text-left hover:bg-white/[0.02] transition-colors"
              aria-expanded={isOpen}
            >
              <h3 className="text-[1.02rem] font-medium text-white pr-4">{faq.q}</h3>
              <span
                className={`inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/10 bg-white/[0.04] text-white/70 transition-transform ${
                  isOpen ? 'rotate-180' : ''
                }`}
              >
                {isOpen ? <Minus size={14} /> : <Plus size={14} />}
              </span>
            </button>
            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
                  className="overflow-hidden"
                >
                  <p className="px-5 sm:px-6 pb-5 -mt-1 text-sm text-white/65 leading-relaxed">
                    {faq.a}
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        );
      })}
    </div>
  );
}
