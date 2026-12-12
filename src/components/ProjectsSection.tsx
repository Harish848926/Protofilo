import { useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import {
  ArrowUpRight,
  CheckCircle2,
  Cpu,
  ExternalLink,
  Layers,
  Maximize2,
  X,
} from 'lucide-react'
import { GithubIcon } from './TechIcon'
import { PROJECTS, type ProjectItem } from '../data/portfolio'
import cropguardImg from '../assets/projects/cropguard.jpg'
import aiInterviewImg from '../assets/projects/ai-interview.jpg'
import tourismBookingImg from '../assets/projects/tourism-booking.jpg'

const PROJECT_IMAGES: Record<ProjectItem['imageKey'], string> = {
  cropguard: cropguardImg,
  interview: aiInterviewImg,
  tourism: tourismBookingImg,
}

const CARD_GLOW: Record<ProjectItem['accent'], string> = {
  cyan: 'from-cyan-500/20 via-blue-500/10 to-transparent',
  violet: 'from-violet-500/20 via-indigo-500/10 to-transparent',
  blue: 'from-blue-500/20 via-cyan-500/10 to-transparent',
}

interface ProjectsSectionProps {
  onModalStateChange?: (open: boolean) => void
}

export function ProjectsSection({ onModalStateChange }: ProjectsSectionProps) {
  const [activeProject, setActiveProject] = useState<ProjectItem | null>(() => {
    if (typeof window === 'undefined') return null
    const hash = window.location.hash
    if (hash.startsWith('#project/')) {
      const slug = hash.replace('#project/', '')
      return PROJECTS.find((p) => p.id === slug) ?? null
    }
    return null
  })
  const [detailTab, setDetailTab] = useState<'overview' | 'architecture'>('overview')
  const [categoryFilter, setCategoryFilter] = useState<'All' | 'AI & ML' | 'Full-Stack'>('All')
  const dialogRef = useRef<HTMLDialogElement>(null)
  const pressedOutsideRef = useRef(false)

  const filteredProjects = PROJECTS.filter((project) => {
    if (categoryFilter === 'All') return true
    if (categoryFilter === 'AI & ML') return project.id !== 'tourism-package-booking'
    return project.id === 'tourism-package-booking'
  })

  const openProject = (project: ProjectItem) => {
    setActiveProject(project)
    setDetailTab('overview')
    window.history.replaceState(null, '', `#project/${project.id}`)
  }

  const closeProject = () => {
    if (dialogRef.current?.open) {
      dialogRef.current.close()
    }
    setActiveProject(null)
    if (window.location.hash.startsWith('#project/')) {
      window.history.replaceState(null, '', '#projects')
    }
  }

  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return

    if (activeProject) {
      if (!dialog.open) {
        dialog.showModal()
      }
      onModalStateChange?.(true)
    } else {
      onModalStateChange?.(false)
    }
  }, [activeProject, onModalStateChange])

  // Native <dialog> light-dismiss fallback for browsers without closedby="any"
  const isOutsideDialog = (e: React.PointerEvent<HTMLDialogElement>, dialog: HTMLDialogElement) => {
    const r = dialog.getBoundingClientRect()
    return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom
  }

  return (
    <section id="projects" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="font-mono text-xs font-semibold tracking-[0.22em] text-[var(--accent-cyan)] uppercase">
              03 // Featured Projects
            </p>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-[var(--text-primary)] sm:text-4xl">
              Selected Systems &amp; Architecture.
            </h2>
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
              Deep learning diagnostics, Retrieval-Augmented Generation, speech-driven mock interviews, and structured full-stack workflows. Select any case study for full architecture details.
            </p>
          </div>

          <div
            className="inline-flex rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-1.5"
            role="group"
            aria-label="Filter featured projects"
          >
            {(['All', 'AI & ML', 'Full-Stack'] as const).map((filter) => (
              <button
                key={filter}
                type="button"
                onClick={() => setCategoryFilter(filter)}
                className={`rounded-xl px-4 py-2 text-xs font-medium transition-colors ${
                  categoryFilter === filter
                    ? 'bg-[var(--accent-blue)] text-white'
                    : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                }`}
              >
                {filter}
              </button>
            ))}
          </div>
        </div>

        {/* Showcase Cards */}
        <div className="mt-12 space-y-10">
          {filteredProjects.map((project, idx) => {
            const imageSrc = PROJECT_IMAGES[project.imageKey]
            const reverse = idx % 2 === 1

            return (
              <motion.article
                key={project.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-80px' }}
                transition={{ duration: 0.55, delay: idx * 0.06 }}
                className="project-card group glass-panel relative overflow-hidden rounded-3xl p-5 transition-all duration-300 hover:border-[var(--border-highlight)] sm:p-8"
              >
                <div
                  className={`pointer-events-none absolute -top-28 ${
                    reverse ? '-left-28' : '-right-28'
                  } h-80 w-80 rounded-full bg-gradient-to-br ${CARD_GLOW[project.accent]} opacity-60 blur-3xl transition-opacity duration-500 group-hover:opacity-100`}
                  aria-hidden="true"
                />

                <div className="relative grid items-center gap-8 lg:grid-cols-12">
                  {/* Visual Preview */}
                  <div className={`lg:col-span-7 ${reverse ? 'lg:order-2' : ''}`}>
                    <button
                      type="button"
                      onClick={() => openProject(project)}
                      className="relative block w-full overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-[#05060A] text-left focus-visible:outline-2"
                      aria-label={`Inspect ${project.title} detailed case study`}
                    >
                      <img
                        src={imageSrc}
                        alt={project.imageAlt}
                        loading="lazy"
                        decoding="async"
                        width={1376}
                        height={768}
                        className="aspect-video w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-80 transition-opacity group-hover:opacity-60" />
                      <div className="absolute right-4 bottom-4 inline-flex items-center gap-2 rounded-full border border-white/15 bg-black/60 px-3.5 py-1.5 font-mono text-xs text-white backdrop-blur-md">
                        <Maximize2 className="h-3.5 w-3.5 text-cyan-400" />
                        <span>Open Case Study</span>
                      </div>
                    </button>
                  </div>

                  {/* Narrative Summary */}
                  <div className={`lg:col-span-5 ${reverse ? 'lg:order-1' : ''}`}>
                    <div className="flex items-center gap-3">
                      <span className="font-mono text-xs font-semibold tracking-[0.2em] text-[var(--accent-cyan)]">
                        {project.number}
                      </span>
                      <span className="h-px flex-1 bg-[var(--border-subtle)]" aria-hidden="true" />
                    </div>

                    <h3 className="mt-4 font-display text-2xl font-bold tracking-tight text-[var(--text-primary)] sm:text-3xl">
                      {project.title}
                    </h3>
                    <p className="mt-1.5 text-sm font-medium text-[var(--accent-blue)]">
                      {project.subtitle}
                    </p>
                    <p className="mt-4 text-sm leading-relaxed text-[var(--text-secondary)]">
                      {project.overview}
                    </p>

                    <ul className="mt-5 space-y-2">
                      {project.highlights.slice(0, 4).map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2.5 text-xs leading-relaxed text-[var(--text-secondary)] sm:text-sm"
                        >
                          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent-cyan)]" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="mt-6 flex flex-wrap gap-2">
                      {project.stack.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-pill)] px-2.5 py-1 font-mono text-[11px] text-[var(--text-secondary)]"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    <div className="mt-7 flex flex-wrap items-center gap-3">
                      <button
                        type="button"
                        onClick={() => openProject(project)}
                        className="inline-flex items-center gap-2 rounded-xl bg-[var(--text-primary)] px-4 py-2.5 text-xs font-semibold text-[var(--bg-base)] transition-transform hover:-translate-y-0.5"
                      >
                        <span>View Architecture &amp; Details</span>
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </button>

                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-pill)] px-4 py-2.5 text-xs font-semibold text-[var(--text-primary)] transition-colors hover:border-[var(--border-highlight)]"
                      >
                        <GithubIcon className="h-3.5 w-3.5" />
                        <span>GitHub</span>
                      </a>

                      {project.liveDemoUrl && (
                        <a
                          href={project.liveDemoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 rounded-xl border border-cyan-500/35 bg-cyan-500/10 px-4 py-2.5 text-xs font-semibold text-[var(--accent-cyan)] transition-colors hover:bg-cyan-500/20"
                        >
                          <ExternalLink className="h-3.5 w-3.5" />
                          <span>Live Demo</span>
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              </motion.article>
            )
          })}
        </div>
      </div>

      {/* Native Top-Layer Project Case Study Dialog */}
      <dialog
        ref={dialogRef}
        closedby="any"
        aria-labelledby={activeProject ? `dialog-title-${activeProject.id}` : undefined}
        className="project-dialog"
        onClose={() => {
          if (dialogRef.current) dialogRef.current.returnValue = ''
          setActiveProject(null)
          if (window.location.hash.startsWith('#project/')) {
            window.history.replaceState(null, '', '#projects')
          }
        }}
        onPointerDown={(e) => {
          if (!('closedBy' in HTMLDialogElement.prototype) && dialogRef.current) {
            pressedOutsideRef.current = isOutsideDialog(e, dialogRef.current)
          }
        }}
        onPointerUp={(e) => {
          if (
            !('closedBy' in HTMLDialogElement.prototype) &&
            dialogRef.current &&
            pressedOutsideRef.current &&
            isOutsideDialog(e, dialogRef.current)
          ) {
            closeProject()
          }
          pressedOutsideRef.current = false
        }}
      >
        {activeProject && (
          <div className="flex max-h-[calc(100dvh-2rem)] flex-col overflow-y-auto p-6 sm:p-9">
            {/* Dialog Header */}
            <div className="flex items-start justify-between gap-4 border-b border-[var(--border-subtle)] pb-5">
              <div>
                <div className="flex flex-wrap items-center gap-3">
                  <span className="font-mono text-xs font-semibold tracking-[0.2em] text-[var(--accent-cyan)]">
                    {activeProject.number}
                  </span>
                  <span className="rounded-full border border-[var(--border-subtle)] bg-[var(--bg-pill)] px-3 py-0.5 font-mono text-[11px] text-[var(--text-secondary)]">
                    {activeProject.category}
                  </span>
                </div>
                <h1
                  id={`dialog-title-${activeProject.id}`}
                  className="mt-2 font-display text-2xl font-bold text-[var(--text-primary)] sm:text-4xl"
                >
                  {activeProject.title}
                </h1>
                <p className="mt-1 text-sm font-medium text-[var(--accent-blue)] sm:text-base">
                  {activeProject.subtitle}
                </p>
              </div>

              <button
                type="button"
                onClick={closeProject}
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-pill)] text-[var(--text-primary)] transition-colors hover:border-[var(--border-highlight)]"
                aria-label="Close project case study"
                autoFocus
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Screenshot Showcase */}
            <div className="mt-6 overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-[#05060A]">
              <img
                src={PROJECT_IMAGES[activeProject.imageKey]}
                alt={activeProject.imageAlt}
                width={1376}
                height={768}
                className="aspect-video w-full object-cover"
              />
            </div>

            {/* Interactive Case Study View Switcher */}
            <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
              <div className="inline-flex rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-pill)] p-1">
                <button
                  type="button"
                  onClick={() => setDetailTab('overview')}
                  className={`inline-flex items-center gap-2 rounded-lg px-4 py-2 text-xs font-semibold transition-colors ${
                    detailTab === 'overview'
                      ? 'bg-[var(--accent-blue)] text-white'
                      : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                  }`}
                >
                  <Layers className="h-3.5 w-3.5" />
                  <span>Overview &amp; Problem</span>
                </button>
                <button
                  type="button"
                  onClick={() => setDetailTab('architecture')}
                  className={`inline-flex items-center gap-2 rounded-lg px-4 py-2 text-xs font-semibold transition-colors ${
                    detailTab === 'architecture'
                      ? 'bg-[var(--accent-blue)] text-white'
                      : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                  }`}
                >
                  <Cpu className="h-3.5 w-3.5" />
                  <span>System Architecture</span>
                </button>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <a
                  href={activeProject.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-pill)] px-4 py-2 text-xs font-semibold text-[var(--text-primary)] transition-colors hover:border-[var(--border-highlight)]"
                >
                  <GithubIcon className="h-3.5 w-3.5" />
                  <span>View Repository</span>
                </a>
                {activeProject.liveDemoUrl ? (
                  <a
                    href={activeProject.liveDemoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-violet-600 px-4 py-2 text-xs font-semibold text-white"
                  >
                    <ExternalLink className="h-3.5 w-3.5" />
                    <span>Live Demo</span>
                  </a>
                ) : (
                  <span className="rounded-xl border border-[var(--border-subtle)] px-3.5 py-2 font-mono text-[11px] text-[var(--text-muted)]">
                    Live demo link added when deployed
                  </span>
                )}
              </div>
            </div>

            {/* Tab Content */}
            {detailTab === 'overview' ? (
              <div className="mt-6 grid gap-6 md:grid-cols-2">
                <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-pill)] p-5">
                  <h2 className="font-mono text-xs font-semibold tracking-wider text-[var(--accent-cyan)] uppercase">
                    Project Overview
                  </h2>
                  <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)]">
                    {activeProject.overview}
                  </p>
                  <h3 className="mt-5 font-mono text-xs font-semibold tracking-wider text-[var(--text-primary)] uppercase">
                    Key Capabilities
                  </h3>
                  <ul className="mt-3 space-y-2">
                    {activeProject.highlights.map((h) => (
                      <li
                        key={h}
                        className="flex items-start gap-2 text-xs leading-relaxed text-[var(--text-secondary)]"
                      >
                        <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--accent-cyan)]" />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="flex flex-col justify-between gap-6 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-pill)] p-5">
                  <div>
                    <h2 className="font-mono text-xs font-semibold tracking-wider text-[var(--accent-violet)] uppercase">
                      Problem Statement
                    </h2>
                    <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)]">
                      {activeProject.problemStatement}
                    </p>
                  </div>

                  <div>
                    <h3 className="font-mono text-xs font-semibold tracking-wider text-[var(--text-primary)] uppercase">
                      Technology Stack
                    </h3>
                    <div className="mt-3 flex flex-wrap gap-2">
                      {activeProject.stack.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3 py-1.5 font-mono text-xs text-[var(--text-primary)]"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            ) : (
              <div className="mt-6 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-pill)] p-6">
                <h2 className="font-mono text-xs font-semibold tracking-wider text-[var(--accent-cyan)] uppercase">
                  End-to-End Architecture Pipeline
                </h2>
                <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                  {activeProject.architecture.map((node) => (
                    <div
                      key={node.stage}
                      className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-4"
                    >
                      <span className="font-mono text-[11px] font-semibold text-[var(--accent-blue)]">
                        {node.stage}
                      </span>
                      <h3 className="mt-2 text-sm font-semibold text-[var(--text-primary)]">
                        {node.title}
                      </h3>
                      <p className="mt-2 text-xs leading-relaxed text-[var(--text-secondary)]">
                        {node.detail}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}
      </dialog>
    </section>
  )
}
