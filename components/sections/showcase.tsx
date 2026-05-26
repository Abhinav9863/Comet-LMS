'use client';

import { motion } from 'framer-motion';
import { Activity, BookOpen, GraduationCap, LineChart, Users2 } from 'lucide-react';
import { SectionHeading } from '@/components/ui/section-heading';

export default function Showcase() {
  return (
    <section className="relative py-20 sm:py-32 overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(60%_40%_at_50%_50%,rgba(99,102,241,0.18)_0%,transparent_70%)] pointer-events-none" />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="Operational clarity"
          title={
            <>
              <span className="gradient-text">See your dashboard</span>
              <br />
              <span className="gradient-accent-text">in action</span>
            </>
          }
          description="Watch how administrators build branded course catalogs, assign learning paths, and monitor real-time completion metrics — all from a single pane of glass."
        />

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="relative mx-auto mt-16 max-w-5xl"
        >
          {/* Soft glow under mockup */}
          <div className="absolute inset-x-12 -bottom-4 h-24 bg-[radial-gradient(50%_50%_at_50%_50%,rgba(139,92,246,0.45)_0%,transparent_70%)] blur-2xl" />

          <div className="relative rounded-2xl border border-white/10 bg-bg-elevated/80 backdrop-blur-xl shadow-glow-lg overflow-hidden">
            <DashboardMock />
          </div>
        </motion.div>

        {/* Feature points below */}
        <div className="mt-12 grid grid-cols-1 sm:grid-cols-3 gap-4 max-w-4xl mx-auto">
          {[
            { icon: BookOpen, label: 'Branded course catalog', sub: 'Visual builder, drag-and-drop' },
            { icon: Users2, label: 'Cohort management', sub: 'Assign paths at scale' },
            { icon: LineChart, label: 'Real-time completion', sub: 'Engagement & retention metrics' },
          ].map(({ icon: Icon, label, sub }, i) => (
            <motion.div
              key={label}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="flex items-start gap-3 rounded-xl border border-white/[0.06] bg-white/[0.02] px-4 py-4"
            >
              <div className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-accent/15 text-accent">
                <Icon size={18} strokeWidth={1.75} />
              </div>
              <div>
                <p className="text-sm font-medium text-white/95">{label}</p>
                <p className="text-xs text-white/55">{sub}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function DashboardMock() {
  // CSS dashboard mockup — no external image, fully animated
  return (
    <div className="grid grid-cols-12 min-h-[440px]">
      {/* Sidebar */}
      <aside className="col-span-3 lg:col-span-2 border-r border-white/[0.06] bg-bg/50 p-4">
        <div className="flex items-center gap-2 mb-5">
          <div className="h-7 w-7 rounded-lg bg-gradient-to-br from-accent to-indigo2" />
          <span className="text-xs font-semibold text-white/85">Acme Learn</span>
        </div>
        <nav className="space-y-1">
          {[
            { icon: Activity, label: 'Overview', active: true },
            { icon: BookOpen, label: 'Courses' },
            { icon: Users2, label: 'Learners' },
            { icon: GraduationCap, label: 'Certifications' },
            { icon: LineChart, label: 'Reports' },
          ].map(({ icon: I, label, active }) => (
            <div
              key={label}
              className={`flex items-center gap-2.5 px-2.5 py-1.5 rounded-md text-xs ${
                active
                  ? 'bg-white/[0.06] text-white border border-white/[0.06]'
                  : 'text-white/55'
              }`}
            >
              <I size={13} strokeWidth={1.75} />
              {label}
            </div>
          ))}
        </nav>
      </aside>

      {/* Main */}
      <div className="col-span-9 lg:col-span-10 p-5 sm:p-6">
        <div className="flex items-center justify-between mb-5">
          <div>
            <h4 className="text-sm font-semibold text-white/95">Learner Engagement</h4>
            <p className="text-xs text-white/45">Last 30 days · 2,847 active</p>
          </div>
          <div className="flex gap-1.5">
            {['Day', 'Week', 'Month'].map((t, i) => (
              <span
                key={t}
                className={`text-[10px] px-2 py-1 rounded-md ${
                  i === 1 ? 'bg-accent/20 text-accent border border-accent/30' : 'text-white/55 border border-white/[0.06]'
                }`}
              >
                {t}
              </span>
            ))}
          </div>
        </div>

        {/* Stats row */}
        <div className="grid grid-cols-3 gap-3 mb-5">
          {[
            { label: 'Course completions', value: '1,284', delta: '+12.4%' },
            { label: 'Avg. session time', value: '24m 18s', delta: '+3.1%' },
            { label: 'Certificates issued', value: '348', delta: '+8.7%' },
          ].map((s) => (
            <div key={s.label} className="rounded-lg border border-white/[0.06] bg-white/[0.02] p-3">
              <p className="text-[10px] text-white/45 uppercase tracking-wider">{s.label}</p>
              <p className="mt-1.5 text-lg font-semibold text-white">{s.value}</p>
              <p className="text-[10px] text-emerald-300/80 mt-0.5">{s.delta}</p>
            </div>
          ))}
        </div>

        {/* Chart bars */}
        <div className="rounded-lg border border-white/[0.06] bg-white/[0.015] p-4">
          <div className="flex items-end gap-1.5 h-28">
            {[42, 58, 35, 72, 48, 84, 64, 90, 58, 76, 92, 68, 82].map((h, i) => (
              <motion.div
                key={i}
                initial={{ height: 0 }}
                whileInView={{ height: `${h}%` }}
                viewport={{ once: true }}
                transition={{ duration: 0.7, delay: 0.3 + i * 0.04, ease: [0.22, 1, 0.36, 1] }}
                className="flex-1 rounded-t bg-gradient-to-t from-accent/40 to-accent/80"
                style={{ minHeight: 4 }}
              />
            ))}
          </div>
          <div className="flex justify-between mt-2 text-[9px] text-white/35">
            {['M', 'T', 'W', 'T', 'F', 'S', 'S', 'M', 'T', 'W', 'T', 'F', 'S'].map((d, i) => (
              <span key={i}>{d}</span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
