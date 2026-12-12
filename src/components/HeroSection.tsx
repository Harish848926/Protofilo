import { Suspense, lazy, useRef } from 'react'
import { motion } from 'framer-motion'
import { ArrowDownRight, Download, Sparkles } from 'lucide-react'
import { PORTFOLIO_PROFILE } from '../data/portfolio'

const HeroCanvas = lazy(() =>
  import('./HeroCanvas').then((mod) => ({ default: mod.HeroCanvas }))
)

interface HeroSectionProps {
  onViewWork: () => void
}

export function HeroSection({ onViewWork }: HeroSectionProps) {
  const sectionRef = useRef<HTMLElement>(null)
  const glowRef = useRef<HTMLDivElement>(null)

  const handlePointerMove = (e: React.PointerEvent<HTMLElement>) => {
    if (!sectionRef.current || !glowRef.current) return
    const rect = sectionRef.current.getBoundingClientRect()
    const x = ((e.clientX - rect.left) / rect.width) * 100
    const y = ((e.clientY - rect.top) / rect.height) * 100
    glowRef.current.style.background = `radial-gradient(650px circle at ${x}% ${y}%, rgba(59, 130, 246, 0.16), rgba(139, 92, 246, 0.08) 40%, transparent 72%)`
  }

  return (
    <section
      id="hero"
      ref={sectionRef}
      onPointerMove={handlePointerMove}
      className="relative flex min-h-[100dvh] items-center overflow-hidden pt-24 pb-16 sm:pt-28"
    >
      {/* Architectural Grid & Mouse-Responsive Ambient Field */}
      <div className="bg-architectural-grid pointer-events-none absolute inset-0 opacity-35" aria-hidden="true" />
      <div
        ref={glowRef}
        className="pointer-events-none absolute inset-0 transition-opacity duration-500"
        style={{
          background:
            'radial-gradient(650px circle at 68% 45%, rgba(59, 130, 246, 0.15), rgba(139, 92, 246, 0.08) 40%, transparent 72%)',
        }}
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-[var(--bg-base)] to-transparent"
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto grid w-full max-w-6xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:gap-8">
        {/* Left Editorial Column */}
        <div className="lg:col-span-7">
          {PORTFOLIO_PROFILE.availability.active && (
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="mb-7 inline-flex items-center gap-2.5 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-4 py-2 text-xs font-medium text-[var(--text-secondary)] backdrop-blur-md"
              title={PORTFOLIO_PROFILE.availability.note}
            >
              <span className="status-pulse h-2 w-2 rounded-full bg-cyan-400" />
              <span className="font-mono tracking-wide text-[var(--text-primary)]">
                {PORTFOLIO_PROFILE.availability.label}
              </span>
            </motion.div>
          )}

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.06 }}
            className="mb-4 flex items-center gap-3"
          >
            <span className="font-mono text-xs font-semibold tracking-[0.26em] text-[var(--accent-cyan)] uppercase">
              {PORTFOLIO_PROFILE.name}
            </span>
            <span className="h-px w-10 bg-[var(--border-highlight)]" aria-hidden="true" />
            <span className="font-mono text-xs text-[var(--text-muted)]">2026</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.12 }}
            className="font-display text-4xl leading-[1.03] font-bold tracking-tight text-[var(--text-primary)] sm:text-6xl lg:text-[4.25rem]"
          >
            {PORTFOLIO_PROFILE.headlineTop}
            <br />
            <span className="text-gradient-ai">{PORTFOLIO_PROFILE.headlineBottom}</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mt-5 font-mono text-sm font-medium tracking-wide text-[var(--accent-blue)] sm:text-base"
          >
            {PORTFOLIO_PROFILE.heroSubtitle}
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.26 }}
            className="mt-5 max-w-xl text-base leading-relaxed text-[var(--text-secondary)] sm:text-lg"
          >
            {PORTFOLIO_PROFILE.heroIntro}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.34 }}
            className="mt-9 flex flex-wrap items-center gap-4"
          >
            <button
              type="button"
              onClick={onViewWork}
              className="group relative inline-flex items-center gap-2.5 overflow-hidden rounded-2xl bg-gradient-to-r from-blue-600 via-indigo-600 to-violet-600 px-6 py-3.5 text-sm font-semibold text-white shadow-[0_12px_32px_-8px_rgba(59,130,246,0.55)] transition-all hover:-translate-y-0.5 hover:shadow-[0_18px_40px_-8px_rgba(139,92,246,0.6)]"
            >
              <span>View My Work</span>
              <ArrowDownRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
            </button>

            <a
              href={PORTFOLIO_PROFILE.resumeUrl}
              download="Harish_V_Resume.pdf"
              className="glass-panel inline-flex items-center gap-2.5 rounded-2xl px-6 py-3.5 text-sm font-semibold text-[var(--text-primary)] transition-all hover:-translate-y-0.5 hover:border-[var(--border-highlight)]"
            >
              <Download className="h-4 w-4 text-[var(--accent-cyan)]" />
              <span>Download Resume</span>
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.7, delay: 0.45 }}
            className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-[var(--border-subtle)] pt-6 text-xs text-[var(--text-muted)]"
          >
            <span className="inline-flex items-center gap-1.5 font-mono">
              <Sparkles className="h-3.5 w-3.5 text-[var(--accent-violet)]" />
              Python · Deep Learning · RAG &amp; LLMs
            </span>
            <span className="font-mono">SA Engineering College · B.Tech CSE</span>
          </motion.div>
        </div>

        {/* Right 3D Neural Sphere Column */}
        <motion.div
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.85, delay: 0.15 }}
          className="relative h-[340px] w-full sm:h-[430px] lg:col-span-5 lg:h-[540px]"
        >
          <div className="pointer-events-none absolute inset-6 rounded-full bg-gradient-to-tr from-blue-500/15 via-violet-500/10 to-cyan-400/15 blur-3xl" />
          <Suspense
            fallback={
              <div className="flex h-full w-full items-center justify-center">
                <div className="h-56 w-56 rounded-full border border-blue-500/25 bg-blue-500/5 blur-sm" />
              </div>
            }
          >
            <HeroCanvas />
          </Suspense>
          <div className="pointer-events-none absolute bottom-3 left-1/2 -translate-x-1/2 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3.5 py-1 font-mono text-[11px] text-[var(--text-muted)] backdrop-blur-md">
            Interactive 3D Neural Topology · Move Cursor
          </div>
        </motion.div>
      </div>
    </section>
  )
}

