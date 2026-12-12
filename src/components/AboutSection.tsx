import { useEffect, useRef, useState } from 'react'
import { motion, useInView } from 'framer-motion'
import { PORTFOLIO_PROFILE, VERIFIED_STATS } from '../data/portfolio'

function AnimatedCounter({
  value,
  padZero,
  suffix = '',
}: {
  value: number
  padZero?: boolean
  suffix?: string
}) {
  const ref = useRef<HTMLSpanElement>(null)
  const inView = useInView(ref, { once: true, margin: '-40px' })
  const [display, setDisplay] = useState(() =>
    typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches
      ? value
      : 0
  )

  useEffect(() => {
    if (!inView || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return
    }

    const duration = 900
    const start = performance.now()
    let rafId = 0

    const tick = (now: number) => {
      const progress = Math.min(1, (now - start) / duration)
      const eased = 1 - Math.pow(1 - progress, 3)
      setDisplay(Math.round(eased * value))
      if (progress < 1) {
        rafId = requestAnimationFrame(tick)
      }
    }

    rafId = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(rafId)
  }, [inView, value])

  const formatted = padZero && display < 10 ? `0${display}` : String(display)

  return (
    <span ref={ref} className="tabular-nums">
      {formatted}
      {suffix}
    </span>
  )
}

export function AboutSection() {
  return (
    <section id="about" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-start">
          {/* Editorial Eyebrow */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-4"
          >
            <p className="font-mono text-xs font-semibold tracking-[0.22em] text-[var(--accent-cyan)] uppercase">
              01 // About Me
            </p>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-[var(--text-primary)] sm:text-4xl">
              Precision Code Meets Applied AI.
            </h2>
            <p className="mt-4 font-serif text-xl italic text-[var(--text-secondary)]">
              Transforming complex research concepts into dependable software systems.
            </p>
          </motion.div>

          {/* Editorial Copy */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.55, delay: 0.08 }}
            className="lg:col-span-8"
          >
            <div className="glass-panel rounded-3xl p-7 sm:p-10">
              <p className="text-xl leading-relaxed font-medium text-[var(--text-primary)] sm:text-2xl sm:leading-relaxed">
                “{PORTFOLIO_PROFILE.aboutStatement}”
              </p>
              <p className="mt-6 text-base leading-relaxed text-[var(--text-secondary)]">
                {PORTFOLIO_PROFILE.aboutSecondary}
              </p>

              {/* Verified Statistics Grid */}
              <div className="mt-10 grid gap-4 border-t border-[var(--border-subtle)] pt-8 sm:grid-cols-2 lg:grid-cols-4">
                {VERIFIED_STATS.map((stat, idx) => (
                  <motion.div
                    key={stat.id}
                    initial={{ opacity: 0, y: 14 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: 0.1 + idx * 0.07 }}
                    className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-pill)] p-4"
                  >
                    <div className="font-display text-3xl font-bold text-gradient-accent">
                      <AnimatedCounter
                        value={stat.value}
                        padZero={stat.padZero}
                        suffix={stat.suffix}
                      />
                    </div>
                    <div className="mt-1.5 text-sm font-semibold text-[var(--text-primary)]">
                      {stat.label}
                    </div>
                    <p className="mt-1 text-xs leading-relaxed text-[var(--text-muted)]">
                      {stat.detail}
                    </p>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
