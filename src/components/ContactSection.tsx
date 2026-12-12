import { useState, type FormEvent } from 'react'
import emailjs from '@emailjs/browser'
import { motion } from 'framer-motion'
import {
  AlertCircle,
  ArrowUpRight,
  Check,
  CheckCircle2,
  Copy,
  Mail,
  Send,
} from 'lucide-react'
import { GithubIcon, LinkedinIcon } from './TechIcon'
import { PORTFOLIO_PROFILE } from '../data/portfolio'

interface FormState {
  name: string
  email: string
  subject: string
  message: string
}

type SubmitStatus =
  | { type: 'idle' }
  | { type: 'sending' }
  | { type: 'sent'; message: string }
  | { type: 'mailto-fallback'; message: string }
  | { type: 'error'; message: string }

export function ContactSection() {
  const [form, setForm] = useState<FormState>({
    name: '',
    email: '',
    subject: '',
    message: '',
  })
  const [status, setStatus] = useState<SubmitStatus>({ type: 'idle' })
  const [copiedEmail, setCopiedEmail] = useState(false)

  const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID as string | undefined
  const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID as string | undefined
  const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY as string | undefined
  const emailJsConfigured = Boolean(serviceId && templateId && publicKey)

  const handleBlurField = (e: React.FocusEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const el = e.currentTarget
    el.setAttribute('aria-invalid', el.matches(':user-invalid') ? 'true' : 'false')
  }

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PORTFOLIO_PROFILE.email)
      setCopiedEmail(true)
      window.setTimeout(() => setCopiedEmail(false), 2200)
    } catch {
      // Clipboard API unavailable in restricted contexts
    }
  }

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const formEl = e.currentTarget

    if (!formEl.checkValidity()) {
      formEl.reportValidity()
      formEl.querySelectorAll<HTMLInputElement | HTMLTextAreaElement>('input, textarea').forEach((el) => {
        el.setAttribute('aria-invalid', el.validity.valid ? 'false' : 'true')
      })
      const firstInvalid = formEl.querySelector<HTMLElement>(':invalid')
      firstInvalid?.focus()
      return
    }

    if (!emailJsConfigured) {
      setStatus({
        type: 'mailto-fallback',
        message:
          'Direct EmailJS delivery keys are not configured yet in .env. Use the direct email action below to open your mail client with this pre-filled message.',
      })
      return
    }

    setStatus({ type: 'sending' })
    try {
      await emailjs.send(
        serviceId!,
        templateId!,
        {
          from_name: form.name.trim(),
          from_email: form.email.trim(),
          subject: form.subject.trim(),
          message: form.message.trim(),
          to_name: PORTFOLIO_PROFILE.name,
        },
        { publicKey: publicKey! }
      )
      setStatus({
        type: 'sent',
        message: 'Message delivered successfully. Thank you for reaching out!',
      })
      setForm({ name: '', email: '', subject: '', message: '' })
      formEl.reset()
    } catch {
      setStatus({
        type: 'error',
        message:
          'Unable to send right now via EmailJS. Please check your connection or use the direct email link.',
      })
    }
  }

  const mailtoHref = `mailto:${encodeURIComponent(PORTFOLIO_PROFILE.email)}?subject=${encodeURIComponent(
    form.subject || 'Portfolio Inquiry'
  )}&body=${encodeURIComponent(
    `Hi Harish,\n\nName: ${form.name}\nEmail: ${form.email}\n\n${form.message}`
  )}`

  return (
    <>
      <section id="contact" className="relative py-24 sm:py-32">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="grid gap-10 lg:grid-cols-12">
            {/* Left Call-to-Action & Direct Channels */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.5 }}
              className="lg:col-span-5"
            >
              <p className="font-mono text-xs font-semibold tracking-[0.22em] text-[var(--accent-cyan)] uppercase">
                06 // Contact
              </p>
              <h2 className="mt-3 font-display text-3xl leading-[1.1] font-bold tracking-tight text-[var(--text-primary)] sm:text-5xl">
                Have an Interesting Idea?
                <br />
                <span className="text-gradient-accent">Let&apos;s Build Something Intelligent.</span>
              </h2>
              <p className="mt-5 text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
                Open to software engineering internships, Python &amp; AI/ML engineering opportunities, and ambitious technical collaborations.
              </p>

              <div className="mt-8 space-y-3">
                {/* Email Card */}
                <div className="glass-panel flex items-center justify-between gap-3 rounded-2xl p-4">
                  <a
                    href={`mailto:${PORTFOLIO_PROFILE.email}`}
                    className="flex min-w-0 items-center gap-3.5 text-sm text-[var(--text-primary)]"
                  >
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-pill)] text-[var(--accent-cyan)]">
                      <Mail className="h-4 w-4" />
                    </span>
                    <span className="min-w-0">
                      <span className="block font-mono text-[11px] text-[var(--text-muted)] uppercase">
                        Email
                      </span>
                      <span className="block truncate font-medium">{PORTFOLIO_PROFILE.email}</span>
                    </span>
                  </a>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="inline-flex shrink-0 items-center gap-1.5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-pill)] px-3 py-2 font-mono text-xs text-[var(--text-secondary)] transition-colors hover:border-[var(--border-highlight)] hover:text-[var(--text-primary)]"
                    aria-label="Copy email address"
                  >
                    {copiedEmail ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-cyan-400" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                </div>

                {/* GitHub Card */}
                <a
                  href={PORTFOLIO_PROFILE.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="glass-panel flex items-center justify-between gap-3 rounded-2xl p-4 transition-colors hover:border-[var(--border-highlight)]"
                >
                  <span className="flex items-center gap-3.5 text-sm text-[var(--text-primary)]">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-pill)] text-[var(--accent-blue)]">
                      <GithubIcon className="h-4 w-4" />
                    </span>
                    <span>
                      <span className="block font-mono text-[11px] text-[var(--text-muted)] uppercase">
                        GitHub
                      </span>
                      <span className="block font-medium">github.com/Harish8489</span>
                    </span>
                  </span>
                  <ArrowUpRight className="h-4 w-4 text-[var(--text-muted)]" />
                </a>

                {/* LinkedIn Card (Editable URL) */}
                {PORTFOLIO_PROFILE.linkedinUrl ? (
                  <a
                    href={PORTFOLIO_PROFILE.linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="glass-panel flex items-center justify-between gap-3 rounded-2xl p-4 transition-colors hover:border-[var(--border-highlight)]"
                  >
                    <span className="flex items-center gap-3.5 text-sm text-[var(--text-primary)]">
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-pill)] text-[var(--accent-violet)]">
                        <LinkedinIcon className="h-4 w-4" />
                      </span>
                      <span>
                        <span className="block font-mono text-[11px] text-[var(--text-muted)] uppercase">
                          LinkedIn
                        </span>
                        <span className="block truncate font-medium">
                          {PORTFOLIO_PROFILE.linkedinUrl.replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, '')}
                        </span>
                      </span>
                    </span>
                    <ArrowUpRight className="h-4 w-4 text-[var(--text-muted)]" />
                  </a>
                ) : (
                  <div className="glass-panel flex items-center justify-between gap-3 rounded-2xl p-4 opacity-85">
                    <span className="flex items-center gap-3.5 text-sm text-[var(--text-primary)]">
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-pill)] text-[var(--accent-violet)]">
                        <LinkedinIcon className="h-4 w-4" />
                      </span>
                      <span>
                        <span className="block font-mono text-[11px] text-[var(--text-muted)] uppercase">
                          LinkedIn (Editable)
                        </span>
                        <span className="block text-xs text-[var(--text-secondary)]">
                          Set linkedinUrl in src/data/portfolio.ts
                        </span>
                      </span>
                    </span>
                  </div>
                )}
              </div>
            </motion.div>

            {/* Right Contact Form */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.55, delay: 0.08 }}
              className="lg:col-span-7"
            >
              <form
                onSubmit={handleSubmit}
                noValidate
                className="glass-panel rounded-3xl p-6 sm:p-9"
                aria-label="Contact Harish V"
              >
                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="mb-1.5 block font-mono text-xs font-medium text-[var(--text-secondary)] uppercase"
                    >
                      Your Name
                    </label>
                    <input
                      id="contact-name"
                      name="name"
                      type="text"
                      required
                      minLength={2}
                      autoComplete="name"
                      aria-invalid="false"
                      placeholder="Recruiter or Collaborator Name"
                      value={form.name}
                      onBlur={handleBlurField}
                      onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
                      className="field-control"
                    />
                    <div className="field-error">
                      <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      <span>Please enter at least 2 characters for your name.</span>
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="mb-1.5 block font-mono text-xs font-medium text-[var(--text-secondary)] uppercase"
                    >
                      Email Address
                    </label>
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      required
                      autoComplete="email"
                      aria-invalid="false"
                      placeholder="you@company.com"
                      value={form.email}
                      onBlur={handleBlurField}
                      onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))}
                      className="field-control"
                    />
                    <div className="field-error">
                      <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      <span>Enter a valid email address (e.g. name@company.com).</span>
                    </div>
                  </div>
                </div>

                <div className="mt-5">
                  <label
                    htmlFor="contact-subject"
                    className="mb-1.5 block font-mono text-xs font-medium text-[var(--text-secondary)] uppercase"
                  >
                    Subject
                  </label>
                  <input
                    id="contact-subject"
                    name="subject"
                    type="text"
                    required
                    minLength={3}
                    aria-invalid="false"
                    placeholder="AI / Python Engineering Opportunity or Collaboration"
                    value={form.subject}
                    onBlur={handleBlurField}
                    onChange={(e) => setForm((f) => ({ ...f, subject: e.target.value }))}
                    className="field-control"
                  />
                  <div className="field-error">
                    <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    <span>Please enter a brief subject (at least 3 characters).</span>
                  </div>
                </div>

                <div className="mt-5">
                  <label
                    htmlFor="contact-message"
                    className="mb-1.5 block font-mono text-xs font-medium text-[var(--text-secondary)] uppercase"
                  >
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows={5}
                    required
                    minLength={10}
                    aria-invalid="false"
                    placeholder="Tell me about the role, project architecture, or idea you'd like to discuss..."
                    value={form.message}
                    onBlur={handleBlurField}
                    onChange={(e) => setForm((f) => ({ ...f, message: e.target.value }))}
                    className="field-control resize-y"
                  />
                  <div className="field-error">
                    <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    <span>Please include a message of at least 10 characters.</span>
                  </div>
                </div>

                {/* Submission Feedback */}
                {status.type !== 'idle' && (
                  <div
                    role="status"
                    aria-live="polite"
                    className={`mt-5 rounded-2xl border p-4 text-xs leading-relaxed sm:text-sm ${
                      status.type === 'sent'
                        ? 'border-cyan-500/40 bg-cyan-500/10 text-[var(--text-primary)]'
                        : status.type === 'error'
                        ? 'border-red-500/40 bg-red-500/10 text-[var(--text-primary)]'
                        : 'border-blue-500/35 bg-blue-500/10 text-[var(--text-primary)]'
                    }`}
                  >
                    <div className="flex items-start gap-2.5">
                      {status.type === 'sent' ? (
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-cyan-400" />
                      ) : (
                        <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent-blue)]" />
                      )}
                      <div>
                        <p>{status.type === 'sending' ? 'Sending your message...' : status.message}</p>
                        {status.type === 'mailto-fallback' && (
                          <a
                            href={mailtoHref}
                            className="mt-3 inline-flex items-center gap-2 rounded-xl bg-[var(--accent-blue)] px-4 py-2 text-xs font-semibold text-white"
                          >
                            <Mail className="h-3.5 w-3.5" />
                            <span>Open Pre-filled Email Client</span>
                          </a>
                        )}
                      </div>
                    </div>
                  </div>
                )}

                <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
                  <span className="font-mono text-[11px] text-[var(--text-muted)]">
                    {emailJsConfigured
                      ? 'Encrypted delivery via EmailJS'
                      : 'Validated form · Configure EmailJS env keys or use Mailto'}
                  </span>
                  <button
                    type="submit"
                    disabled={status.type === 'sending'}
                    className="inline-flex items-center gap-2 rounded-2xl bg-gradient-to-r from-blue-600 via-indigo-600 to-violet-600 px-6 py-3.5 text-sm font-semibold text-white shadow-[0_12px_30px_-8px_rgba(59,130,246,0.5)] transition-all hover:-translate-y-0.5 disabled:opacity-60"
                  >
                    <Send className="h-4 w-4" />
                    <span>{status.type === 'sending' ? 'Sending...' : 'Send Message'}</span>
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-[var(--border-subtle)] py-10">
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 px-4 sm:flex-row sm:items-center sm:px-6">
          <div>
            <p className="font-display text-sm font-bold tracking-[0.14em] text-[var(--text-primary)] uppercase">
              {PORTFOLIO_PROFILE.name}
            </p>
            <p className="mt-1 text-xs text-[var(--text-muted)]">
              {PORTFOLIO_PROFILE.role} · Built with React, TypeScript, Three.js &amp; Framer Motion
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-5 text-xs text-[var(--text-secondary)]">
            <a href="#hero" className="hover:text-[var(--text-primary)]">
              Top
            </a>
            <a href="#projects" className="hover:text-[var(--text-primary)]">
              Projects
            </a>
            <a href="#certifications" className="hover:text-[var(--text-primary)]">
              Certifications
            </a>
            <a
              href={PORTFOLIO_PROFILE.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[var(--text-primary)]"
            >
              GitHub
            </a>
            {PORTFOLIO_PROFILE.linkedinUrl && (
              <a
                href={PORTFOLIO_PROFILE.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[var(--text-primary)]"
              >
                LinkedIn
              </a>
            )}
            <span className="font-mono text-[11px] text-[var(--text-muted)]">
              © 2026 {PORTFOLIO_PROFILE.name}
            </span>
          </div>
        </div>
      </footer>
    </>
  )
}
