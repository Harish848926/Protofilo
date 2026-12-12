import { useState } from 'react'
import { motion } from 'framer-motion'
import { TECH_CATEGORIES, TECH_STACK, type TechCategory } from '../data/portfolio'
import { TechIcon } from './TechIcon'

const ACCENT_STYLES = {
  blue: 'text-[var(--accent-blue)] border-blue-500/25 bg-blue-500/10 group-hover:border-blue-400/50',
  violet: 'text-[var(--accent-violet)] border-violet-500/25 bg-violet-500/10 group-hover:border-violet-400/50',
  cyan: 'text-[var(--accent-cyan)] border-cyan-500/25 bg-cyan-500/10 group-hover:border-cyan-400/50',
}

export function TechStackSection() {
  const [selectedCategory, setSelectedCategory] = useState<'All' | TechCategory>('All')

  const filteredTech =
    selectedCategory === 'All'
      ? TECH_STACK
      : TECH_STACK.filter((item) => item.category === selectedCategory)

  return (
    <section id="stack" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="font-mono text-xs font-semibold tracking-[0.22em] text-[var(--accent-cyan)] uppercase">
              02 // Tech Stack
            </p>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-[var(--text-primary)] sm:text-4xl">
              Engineering Capabilities &amp; Ecosystem.
            </h2>
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
              Core languages, AI/ML frameworks, backend runtimes, databases, and cloud ecosystems powering intelligent software builds.
            </p>
          </div>

          {/* Interactive Category Filter */}
          <div
            className="flex flex-wrap gap-1.5 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-1.5 backdrop-blur-md"
            role="tablist"
            aria-label="Filter technologies by category"
          >
            {(['All', ...TECH_CATEGORIES] as const).map((category) => {
              const active = selectedCategory === category
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedCategory(category)}
                  className={`relative rounded-xl px-3.5 py-2 text-xs font-medium transition-colors ${
                    active
                      ? 'bg-[var(--accent-blue)] text-white shadow-sm'
                      : 'text-[var(--text-secondary)] hover:bg-[var(--bg-pill)] hover:text-[var(--text-primary)]'
                  }`}
                >
                  {category}
                </button>
              )
            })}
          </div>
        </div>

        {/* Technology Cards Grid */}
        <motion.div
          layout
          className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3"
        >
          {filteredTech.map((tech, index) => (
            <motion.article
              layout
              key={tech.id}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.35, delay: Math.min(index * 0.03, 0.24) }}
              className="group glass-panel relative overflow-hidden rounded-2xl p-5 transition-all duration-300 hover:-translate-y-1 hover:border-[var(--border-highlight)]"
            >
              <div className="flex items-start justify-between gap-4">
                <div className="flex items-center gap-3.5">
                  <div
                    className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border transition-colors ${ACCENT_STYLES[tech.accent]}`}
                  >
                    <TechIcon id={tech.id} className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="text-base font-semibold text-[var(--text-primary)]">
                      {tech.name}
                    </h3>
                    <span className="font-mono text-[11px] tracking-wider text-[var(--text-muted)] uppercase">
                      {tech.category}
                    </span>
                  </div>
                </div>
              </div>

              <p className="mt-3.5 text-xs leading-relaxed text-[var(--text-secondary)] sm:text-sm">
                {tech.summary}
              </p>
            </motion.article>
          ))}
        </motion.div>
      </div>
    </section>
  )
}

