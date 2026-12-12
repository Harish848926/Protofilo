import { motion } from 'framer-motion'
import { Award, Briefcase, GraduationCap } from 'lucide-react'
import { TIMELINE_ENTRIES, type TimelineEntry } from '../data/portfolio'

const KIND_ICON: Record<TimelineEntry['kind'], typeof GraduationCap> = {
  Education: GraduationCap,
  Internship: Briefcase,
  'Hackathons & Milestones': Award,
}

export function TimelineSection() {
  return (
    <section id="journey" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="max-w-2xl">
          <p className="font-mono text-xs font-semibold tracking-[0.22em] text-[var(--accent-cyan)] uppercase">
            04 // Experience &amp; Education
          </p>
          <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-[var(--text-primary)] sm:text-4xl">
            Academic Foundation &amp; Engineering Trajectory.
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
            Verified educational background at SA Engineering College alongside structured, editable slots for internships and hackathon achievements.
          </p>
        </div>

        <div className="relative mt-14 space-y-8 pl-6 sm:pl-10">
          {/* Vertical Timeline Spine */}
          <div
            className="absolute top-2 bottom-2 left-[11px] w-px bg-gradient-to-b from-blue-500 via-violet-500 to-cyan-400/30 sm:left-[15px]"
            aria-hidden="true"
          />

          {TIMELINE_ENTRIES.map((entry, idx) => {
            const Icon = KIND_ICON[entry.kind]

            return (
              <motion.article
                key={entry.id}
                initial={{ opacity: 0, x: -16 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.5, delay: idx * 0.08 }}
                className="relative"
              >
                {/* Node Marker */}
                <span
                  className="absolute top-7 -left-6 flex h-6 w-6 items-center justify-center rounded-full border border-[var(--border-highlight)] bg-[var(--bg-base)] text-[var(--accent-cyan)] shadow-[0_0_20px_rgba(34,211,238,0.3)] sm:-left-10 sm:h-8 sm:w-8"
                  aria-hidden="true"
                >
                  <Icon className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
                </span>

                <div className="glass-panel rounded-3xl p-6 transition-colors hover:border-[var(--border-highlight)] sm:p-8">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <span className="font-mono text-xs font-semibold tracking-wider text-[var(--accent-blue)] uppercase">
                      {entry.kind}
                    </span>
                    <div className="flex flex-wrap items-center gap-2">
                      {entry.statusBadge && (
                        <span className="rounded-full border border-[var(--border-subtle)] bg-[var(--bg-pill)] px-3 py-1 font-mono text-[11px] text-[var(--accent-cyan)]">
                          {entry.statusBadge}
                        </span>
                      )}
                      <span className="font-mono text-xs text-[var(--text-muted)]">
                        {entry.period}
                      </span>
                    </div>
                  </div>

                  <h3 className="mt-3 font-display text-xl font-bold text-[var(--text-primary)] sm:text-2xl">
                    {entry.title}
                  </h3>
                  <p className="mt-1 text-sm font-medium text-[var(--accent-violet)]">
                    {entry.organization}
                  </p>

                  <p className="mt-4 text-sm leading-relaxed text-[var(--text-secondary)]">
                    {entry.description}
                  </p>

                  <ul className="mt-5 grid gap-2 sm:grid-cols-2">
                    {entry.highlights.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-pill)] px-3.5 py-2.5 text-xs leading-relaxed text-[var(--text-secondary)]"
                      >
                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent-cyan)]" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>

                  {entry.editableNote && (
                    <p className="mt-4 font-mono text-[11px] text-[var(--text-muted)]">
                      Note: {entry.editableNote}
                    </p>
                  )}
                </div>
              </motion.article>
            )
          })}
        </div>
      </div>
    </section>
  )
}

