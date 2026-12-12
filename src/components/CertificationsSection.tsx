import { motion } from 'framer-motion'
import { ArrowUpRight, BadgeCheck, ShieldCheck } from 'lucide-react'
import { CERTIFICATIONS } from '../data/portfolio'

export function CertificationsSection() {
  return (
    <section id="certifications" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="max-w-2xl">
          <p className="font-mono text-xs font-semibold tracking-[0.22em] text-[var(--accent-cyan)] uppercase">
            05 // Certifications
          </p>
          <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-[var(--text-primary)] sm:text-4xl">
            Technical Credentials &amp; Specialized Learning.
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
            Structured programs completed across Generative AI, Full-Stack Engineering, Cloud Infrastructure, and Cybersecurity.
          </p>
        </div>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {CERTIFICATIONS.map((cert, idx) => (
            <motion.article
              key={cert.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.45, delay: idx * 0.05 }}
              className="group glass-panel flex flex-col justify-between rounded-3xl p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[var(--border-highlight)]"
            >
              <div>
                <div className="flex items-center justify-between gap-3">
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-pill)] px-3 py-1 font-mono text-[11px] font-semibold text-[var(--accent-cyan)]">
                    <BadgeCheck className="h-3.5 w-3.5" />
                    {cert.issuer}
                  </span>
                  <ShieldCheck className="h-4 w-4 text-[var(--text-muted)] transition-colors group-hover:text-[var(--accent-blue)]" />
                </div>

                {cert.imageUrl && (
                  <div className="mt-4 overflow-hidden rounded-xl border border-[var(--border-subtle)]">
                    <img
                      src={cert.imageUrl}
                      alt={`${cert.issuer} — ${cert.title} certificate`}
                      loading="lazy"
                      decoding="async"
                      className="aspect-video w-full object-cover"
                    />
                  </div>
                )}

                <h3 className="mt-5 font-display text-xl font-bold leading-snug text-[var(--text-primary)]">
                  {cert.title}
                </h3>
                <p className="mt-1 font-mono text-xs text-[var(--accent-blue)]">
                  {cert.domain}
                </p>

                <ul className="mt-4 space-y-1.5">
                  {cert.focus.map((point) => (
                    <li
                      key={point}
                      className="flex items-center gap-2 text-xs text-[var(--text-secondary)]"
                    >
                      <span className="h-1 w-1 rounded-full bg-[var(--accent-violet)]" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 border-t border-[var(--border-subtle)] pt-4">
                {cert.credentialUrl ? (
                  <a
                    href={cert.credentialUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-[var(--accent-cyan)] hover:underline"
                  >
                    <span>Verify Credential</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                ) : (
                  <span className="font-mono text-[11px] text-[var(--text-muted)]">
                    Credential link ready in portfolio.ts
                  </span>
                )}
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}

