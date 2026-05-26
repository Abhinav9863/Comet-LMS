'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { useSearchParams } from 'next/navigation';
import { useState, useEffect, type FormEvent } from 'react';
import { CheckCircle2, AlertCircle, Loader2, Mail, Clock, ArrowRight } from 'lucide-react';

type Status = 'idle' | 'submitting' | 'success' | 'error';

const PLAN_OPTIONS = [
  { value: '', label: 'Select an option' },
  { value: 'growth', label: 'Growth' },
  { value: 'enterprise', label: 'Enterprise' },
  { value: 'exploring', label: 'Just exploring' },
];

const LEARNER_OPTIONS = [
  { value: '', label: 'Select learner count' },
  { value: '<100', label: 'Under 100' },
  { value: '100-500', label: '100 – 500' },
  { value: '500-2000', label: '500 – 2,000' },
  { value: '2000-10000', label: '2,000 – 10,000' },
  { value: '10000+', label: '10,000+' },
];

export default function ContactContent() {
  const searchParams = useSearchParams();
  const planFromQuery = searchParams.get('plan') ?? '';

  const [status, setStatus] = useState<Status>('idle');
  const [errorMsg, setErrorMsg] = useState<string>('');
  const [plan, setPlan] = useState<string>('');

  useEffect(() => {
    if (planFromQuery && PLAN_OPTIONS.some((o) => o.value === planFromQuery)) {
      setPlan(planFromQuery);
    }
  }, [planFromQuery]);

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus('submitting');
    setErrorMsg('');

    const accessKey = process.env.NEXT_PUBLIC_WEB3FORMS_KEY ?? '';
    if (!accessKey || accessKey === 'YOUR_WEB3FORMS_ACCESS_KEY_HERE') {
      // Local dev fallback: show success without actually sending
      console.warn(
        'Web3Forms access key not configured. Set NEXT_PUBLIC_WEB3FORMS_KEY in .env.local to enable form submission.',
      );
      await new Promise((r) => setTimeout(r, 900));
      setStatus('success');
      return;
    }

    const form = e.currentTarget;
    const fd = new FormData(form);
    fd.append('access_key', accessKey);
    fd.append('subject', `New Comet LMS demo request from ${fd.get('name')?.toString() ?? 'unknown'}`);
    fd.append('from_name', 'Comet LMS Website');

    // Honeypot check — bots often fill this
    if (fd.get('botcheck')) {
      setStatus('success'); // silently drop
      return;
    }

    try {
      const res = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        body: fd,
      });
      const data = await res.json();
      if (data.success) {
        setStatus('success');
        form.reset();
        setPlan('');
      } else {
        setStatus('error');
        setErrorMsg(data.message ?? 'Something went wrong. Please try again or email us directly.');
      }
    } catch (err) {
      setStatus('error');
      setErrorMsg('Network error. Please try again or email hello@vexorant.com.');
    }
  }

  return (
    <>
      <section className="relative pt-32 sm:pt-40 pb-12 overflow-hidden">
        <div className="spotlight" aria-hidden />
        <div className="relative mx-auto max-w-3xl px-5 sm:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-3.5 py-1.5 text-xs uppercase tracking-[0.16em] text-white/75"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-accent shadow-[0_0_10px_rgba(139,92,246,0.9)]" />
            Talk to Sales
          </motion.div>
          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="mt-6 text-display-lg font-display"
          >
            <span className="gradient-text">Let&apos;s scope</span>{' '}
            <span className="gradient-accent-text">your platform</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.25 }}
            className="mx-auto mt-6 max-w-2xl text-base sm:text-lg leading-relaxed text-white/65"
          >
            Tell us about your training goals and team size — we&apos;ll show you exactly how Comet
            fits and schedule a walkthrough within one business day.
          </motion.p>
        </div>
      </section>

      <section className="relative py-12 pb-24">
        <div className="mx-auto max-w-2xl px-5 sm:px-8">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="relative rounded-3xl border border-white/[0.08] bg-white/[0.02] backdrop-blur-xl p-6 sm:p-10"
          >
            <AnimatePresence mode="wait">
              {status === 'success' ? (
                <SuccessState key="success" onReset={() => setStatus('idle')} />
              ) : (
                <motion.form
                  key="form"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  onSubmit={handleSubmit}
                  className="space-y-5"
                  noValidate
                >
                  {/* Honeypot — hidden from users, bots may fill it */}
                  <input
                    type="checkbox"
                    name="botcheck"
                    tabIndex={-1}
                    autoComplete="off"
                    className="hidden"
                  />

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <Field
                      label="Full name"
                      name="name"
                      type="text"
                      placeholder="Jane Doe"
                      required
                      autoComplete="name"
                    />
                    <Field
                      label="Work email"
                      name="email"
                      type="email"
                      placeholder="jane@company.com"
                      required
                      autoComplete="email"
                    />
                  </div>

                  <Field
                    label="Company"
                    name="company"
                    type="text"
                    placeholder="Your organization name"
                    required
                    autoComplete="organization"
                  />

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <Select
                      label="Interested in"
                      name="plan"
                      value={plan}
                      onChange={(v) => setPlan(v)}
                      options={PLAN_OPTIONS}
                      required
                    />
                    <Select
                      label="Estimated learners"
                      name="learners"
                      options={LEARNER_OPTIONS}
                      required
                    />
                  </div>

                  <TextArea
                    label="Message (optional)"
                    name="message"
                    placeholder="Tell us about your use case, timeline, or any specific requirements…"
                  />

                  {status === 'error' && (
                    <motion.div
                      initial={{ opacity: 0, y: -8 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="flex items-start gap-3 rounded-xl border border-red-500/30 bg-red-500/10 p-3.5 text-sm text-red-200"
                    >
                      <AlertCircle size={18} className="mt-0.5 shrink-0" />
                      <p>{errorMsg}</p>
                    </motion.div>
                  )}

                  <button
                    type="submit"
                    disabled={status === 'submitting'}
                    className="btn-pill btn-primary w-full px-7 py-3.5 text-base disabled:opacity-70 disabled:cursor-not-allowed"
                  >
                    {status === 'submitting' ? (
                      <>
                        <Loader2 size={16} className="animate-spin" />
                        Sending…
                      </>
                    ) : (
                      <>
                        Submit Request
                        <ArrowRight size={16} />
                      </>
                    )}
                  </button>

                  <p className="text-xs text-white/45 text-center">
                    By submitting, you agree to our terms. We&apos;ll never spam you.
                  </p>
                </motion.form>
              )}
            </AnimatePresence>
          </motion.div>

          {/* Below-form info */}
          <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-2xl mx-auto">
            <div className="flex items-start gap-3 rounded-xl border border-white/[0.06] bg-white/[0.02] p-5">
              <Clock size={18} className="mt-0.5 shrink-0 text-accent" />
              <div>
                <p className="text-sm font-medium text-white">Response time</p>
                <p className="text-xs text-white/55 mt-0.5">
                  Within one business day (Mon–Fri).
                </p>
              </div>
            </div>
            <div className="flex items-start gap-3 rounded-xl border border-white/[0.06] bg-white/[0.02] p-5">
              <Mail size={18} className="mt-0.5 shrink-0 text-accent" />
              <div>
                <p className="text-sm font-medium text-white">Prefer email?</p>
                <a
                  href="mailto:hello@vexorant.com"
                  className="text-xs text-accent hover:underline mt-0.5 block"
                >
                  hello@vexorant.com
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

function Field({
  label,
  name,
  type,
  placeholder,
  required,
  autoComplete,
}: {
  label: string;
  name: string;
  type: string;
  placeholder?: string;
  required?: boolean;
  autoComplete?: string;
}) {
  return (
    <label className="block">
      <span className="block text-sm font-medium text-white/85 mb-1.5">
        {label} {required && <span className="text-accent">*</span>}
      </span>
      <input
        type={type}
        name={name}
        placeholder={placeholder}
        required={required}
        autoComplete={autoComplete}
        className="w-full rounded-xl border border-white/[0.08] bg-white/[0.03] px-4 py-3 text-[0.95rem] text-white placeholder-white/35 outline-none transition-all focus:border-accent/50 focus:bg-white/[0.05] focus:ring-2 focus:ring-accent/15"
      />
    </label>
  );
}

function Select({
  label,
  name,
  options,
  required,
  value,
  onChange,
}: {
  label: string;
  name: string;
  options: { value: string; label: string }[];
  required?: boolean;
  value?: string;
  onChange?: (v: string) => void;
}) {
  return (
    <label className="block">
      <span className="block text-sm font-medium text-white/85 mb-1.5">
        {label} {required && <span className="text-accent">*</span>}
      </span>
      <select
        name={name}
        required={required}
        value={value}
        onChange={onChange ? (e) => onChange(e.target.value) : undefined}
        className="w-full rounded-xl border border-white/[0.08] bg-white/[0.03] px-4 py-3 text-[0.95rem] text-white outline-none transition-all focus:border-accent/50 focus:bg-white/[0.05] focus:ring-2 focus:ring-accent/15 appearance-none cursor-pointer"
        style={{
          backgroundImage: `url("data:image/svg+xml;charset=UTF-8,%3csvg xmlns='http://www.w3.org/2000/svg' width='14' height='14' viewBox='0 0 24 24' fill='none' stroke='rgba(255,255,255,0.5)' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3e%3cpolyline points='6 9 12 15 18 9'%3e%3c/polyline%3e%3c/svg%3e")`,
          backgroundRepeat: 'no-repeat',
          backgroundPosition: 'right 1rem center',
          paddingRight: '2.5rem',
        }}
      >
        {options.map((o) => (
          <option key={o.value} value={o.value} className="bg-bg-elevated text-white">
            {o.label}
          </option>
        ))}
      </select>
    </label>
  );
}

function TextArea({
  label,
  name,
  placeholder,
}: {
  label: string;
  name: string;
  placeholder?: string;
}) {
  return (
    <label className="block">
      <span className="block text-sm font-medium text-white/85 mb-1.5">{label}</span>
      <textarea
        name={name}
        rows={4}
        placeholder={placeholder}
        className="w-full rounded-xl border border-white/[0.08] bg-white/[0.03] px-4 py-3 text-[0.95rem] text-white placeholder-white/35 outline-none transition-all focus:border-accent/50 focus:bg-white/[0.05] focus:ring-2 focus:ring-accent/15 resize-none"
      />
    </label>
  );
}

function SuccessState({ onReset }: { onReset: () => void }) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.96 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      className="text-center py-6"
    >
      <motion.div
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ type: 'spring', stiffness: 300, damping: 20, delay: 0.1 }}
        className="mx-auto inline-flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-br from-accent/30 to-indigo2/20 border border-accent/40"
      >
        <CheckCircle2 size={32} className="text-accent" strokeWidth={2} />
      </motion.div>
      <h3 className="mt-6 text-2xl font-semibold text-white">We&apos;ve received your request</h3>
      <p className="mt-3 text-white/65 max-w-sm mx-auto leading-relaxed">
        A member of our team will reach out within one business day to schedule your personalized
        walkthrough. Check your inbox for a confirmation.
      </p>
      <button
        onClick={onReset}
        className="mt-6 text-sm text-accent hover:underline underline-offset-4"
      >
        Submit another request
      </button>
    </motion.div>
  );
}
