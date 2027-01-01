import { motion } from 'framer-motion'
import { Award, BookOpen, Mic } from 'lucide-react'
import { portfolioData } from '../data/portfolio'

interface ResearchSectionProps {
  reducedMotion: boolean
}

export function ResearchSection({ reducedMotion }: ResearchSectionProps) {
  const flipVariants = {
    hidden: reducedMotion
      ? { opacity: 1 }
      : { opacity: 0, rotateY: -22, y: 18 },
    visible: (i: number) => ({
      opacity: 1,
      rotateY: 0,
      y: 0,
      transition: {
        duration: reducedMotion ? 0.01 : 0.55,
        delay: reducedMotion ? 0 : Math.min(i * 0.06, 0.36),
        ease: [0.22, 1, 0.36, 1] as const,
      },
    }),
  }

  return (
    <section id="research" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="font-mono text-xs font-medium uppercase tracking-[0.22em] text-violet-300">
            Publications &amp; Credentials
          </p>
          <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">
            Research &amp; <span className="text-gradient">certifications</span>
          </h2>
        </div>

        {/* Separated: Journal Papers vs Conference Presentations */}
        <div className="mt-14 grid gap-8 lg:grid-cols-2" style={{ perspective: '1100px' }}>
          {/* Journal Papers */}
          <div>
            <div className="mb-4 flex items-center gap-2.5">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-violet-400/40 bg-violet-500/15 text-violet-300">
                <BookOpen className="h-4 w-4" aria-hidden="true" />
              </span>
              <div>
                <h3 className="font-display text-lg font-bold text-white">
                  Journal Papers
                </h3>
                <p className="font-mono text-[11px] text-slate-400">
                  {portfolioData.journalPapers.length} peer-listed articles
                </p>
              </div>
            </div>

            <div className="space-y-4">
              {portfolioData.journalPapers.map((paper, idx) => (
                <motion.article
                  key={paper.id}
                  custom={idx}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, amount: 0.25 }}
                  variants={flipVariants}
                  style={{ transformStyle: 'preserve-3d' }}
                  className="glass-card rounded-2xl p-5 sm:p-6"
                >
                  <span className="inline-block rounded-full border border-violet-400/40 bg-violet-500/12 px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-wider text-violet-200">
                    {paper.type}
                  </span>
                  <h4 className="mt-3 font-display text-base font-semibold leading-snug text-white">
                    “{paper.title}”
                  </h4>
                  <p className="mt-2.5 text-sm text-cyan-300">
                    {paper.venue}
                  </p>
                </motion.article>
              ))}
            </div>
          </div>

          {/* Conference Presentations */}
          <div>
            <div className="mb-4 flex items-center gap-2.5">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-cyan-400/40 bg-cyan-400/12 text-cyan-300">
                <Mic className="h-4 w-4" aria-hidden="true" />
              </span>
              <div>
                <h3 className="font-display text-lg font-bold text-white">
                  Conference Presentations
                </h3>
                <p className="font-mono text-[11px] text-slate-400">
                  {portfolioData.conferencePresentations.length} international conference
                </p>
              </div>
            </div>

            <div className="space-y-4">
              {portfolioData.conferencePresentations.map((talk, idx) => (
                <motion.article
                  key={talk.id}
                  custom={idx + 1}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, amount: 0.25 }}
                  variants={flipVariants}
                  style={{ transformStyle: 'preserve-3d' }}
                  className="glass-card glass-card-cyan rounded-2xl p-5 sm:p-6"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="inline-block rounded-full border border-cyan-400/40 bg-cyan-400/12 px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-wider text-cyan-200">
                      {talk.type}
                    </span>
                    {talk.date && (
                      <span className="font-mono text-[11px] text-slate-400">
                        {talk.date}
                      </span>
                    )}
                  </div>
                  <h4 className="mt-3 font-display text-base font-semibold leading-snug text-white">
                    “{talk.title}”
                  </h4>
                  <p className="mt-2.5 text-sm font-medium text-cyan-300">
                    {talk.venue}
                  </p>
                  {talk.details && (
                    <p className="mt-1 text-xs text-slate-400">
                      {talk.details}
                    </p>
                  )}
                </motion.article>
              ))}
            </div>
          </div>
        </div>

        {/* Certifications grid */}
        <div className="mt-16" style={{ perspective: '1100px' }}>
          <div className="mb-6 flex items-center gap-2.5">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-violet-400/40 bg-violet-500/15 text-violet-300">
              <Award className="h-4 w-4" aria-hidden="true" />
            </span>
            <div>
              <h3 className="font-display text-lg font-bold text-white">
                Certifications
              </h3>
              <p className="font-mono text-[11px] text-slate-400">
                Oracle Cloud, IIT Kharagpur (NPTEL), Deakin University &amp; more
              </p>
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {portfolioData.certifications.map((cert, idx) => (
              <motion.article
                key={cert.id}
                custom={idx}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.15 }}
                variants={flipVariants}
                style={{ transformStyle: 'preserve-3d' }}
                className={`glass-card flex flex-col justify-between rounded-2xl p-5 ${
                  cert.accent === 'cyan' ? 'glass-card-cyan' : ''
                }`}
              >
                <div>
                  <div className="flex items-start justify-between gap-3">
                    <span className="font-mono text-[11px] font-medium uppercase tracking-wider text-cyan-300">
                      {cert.issuer}
                    </span>
                    {cert.date && (
                      <span className="shrink-0 font-mono text-[11px] text-slate-400">
                        {cert.date}
                      </span>
                    )}
                  </div>
                  <h4 className="mt-2.5 font-display text-sm font-semibold leading-snug text-white">
                    {cert.title}
                  </h4>
                </div>
                {cert.note && (
                  <p className="mt-3 border-t border-slate-800/80 pt-2.5 font-mono text-[11px] text-violet-200">
                    {cert.note}
                  </p>
                )}
              </motion.article>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
