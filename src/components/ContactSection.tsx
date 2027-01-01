import { useState } from 'react'
import { motion } from 'framer-motion'
import { Check, Copy, Download, Linkedin, Mail, Phone } from 'lucide-react'
import { portfolioData } from '../data/portfolio'

interface ContactSectionProps {
  reducedMotion: boolean
}

export function ContactSection({ reducedMotion }: ContactSectionProps) {
  const [copied, setCopied] = useState(false)

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(portfolioData.profile.email)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 1800)
    } catch {
      // Fallback: ignore if clipboard API unavailable
    }
  }

  return (
    <section id="contact" className="relative pb-14 pt-20 sm:pb-20 sm:pt-28">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[340px] bg-gradient-to-t from-violet-900/20 to-transparent"
      />

      <div className="relative mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={reducedMotion ? false : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.55 }}
          className="glass-card rounded-3xl px-6 py-12 text-center sm:px-12 sm:py-16"
        >
          <p className="font-mono text-xs font-medium uppercase tracking-[0.22em] text-cyan-300">
            {portfolioData.contact.eyebrow}
          </p>

          <h2 className="mt-4 font-display text-4xl font-extrabold tracking-tight text-white sm:text-6xl lg:text-7xl">
            <span className="text-gradient">
              {portfolioData.contact.headline}
            </span>
          </h2>

          <p className="mx-auto mt-5 max-w-xl text-sm leading-relaxed text-slate-300 sm:text-base">
            {portfolioData.contact.subtext}
          </p>

          {/* Primary actions: Email + LinkedIn */}
          <div className="mt-9 flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:items-center">
            <a
              href={portfolioData.profile.emailHref}
              className="inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-violet-600 to-violet-500 px-6 py-3.5 text-sm font-semibold text-white shadow-[0_0_32px_-8px_rgba(139,92,246,0.9)] transition hover:scale-[1.02] hover:from-violet-500 hover:to-cyan-500"
            >
              <Mail className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span className="truncate">{portfolioData.profile.email}</span>
            </a>

            <button
              type="button"
              onClick={copyEmail}
              aria-label="Copy email address"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-slate-700 bg-slate-900/70 px-4 py-3.5 text-sm font-medium text-slate-200 transition hover:border-cyan-400 hover:text-cyan-200"
            >
              {copied ? (
                <>
                  <Check className="h-4 w-4 text-cyan-300" aria-hidden="true" />
                  Copied
                </>
              ) : (
                <>
                  <Copy className="h-4 w-4" aria-hidden="true" />
                  Copy
                </>
              )}
            </button>

            <a
              href={portfolioData.profile.linkedinHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-cyan-400/45 bg-cyan-400/10 px-6 py-3.5 text-sm font-semibold text-cyan-200 transition hover:border-cyan-300 hover:bg-cyan-400/18"
            >
              <Linkedin className="h-4 w-4 shrink-0" aria-hidden="true" />
              LinkedIn
            </a>
          </div>

          {/* Secondary direct links from resume */}
          <div className="mt-8 flex flex-wrap items-center justify-center gap-x-6 gap-y-3 text-xs text-slate-400 sm:text-sm">
            <a
              href={portfolioData.profile.phoneHref}
              className="inline-flex items-center gap-1.5 transition hover:text-slate-100"
            >
              <Phone className="h-3.5 w-3.5 text-violet-300" aria-hidden="true" />
              {portfolioData.profile.phone}
            </a>
            <span className="hidden text-slate-600 sm:inline">•</span>
            <a
              href={portfolioData.profile.resumePdfHref}
              download={portfolioData.profile.resumeFilename}
              className="inline-flex items-center gap-1.5 transition hover:text-cyan-300"
            >
              <Download className="h-3.5 w-3.5 text-cyan-300" aria-hidden="true" />
              Download Resume (PDF)
            </a>
          </div>
        </motion.div>

        <footer className="mt-10 flex flex-col items-center justify-between gap-2 text-center text-xs text-slate-500 sm:flex-row sm:text-left">
          <p>
            © {new Date().getFullYear()} {portfolioData.profile.name} • {portfolioData.profile.location}
          </p>
          <p>{portfolioData.profile.linkedinDisplay}</p>
        </footer>
      </div>
    </section>
  )
}
