import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Clock,
  CheckCircle2,
  ExternalLink,
  Layers,
  Lock,
  X,
} from 'lucide-react'
import { portfolioData, type ProjectItem } from '../data/portfolio'

interface ProjectsSectionProps {
  reducedMotion: boolean
}

function TiltProjectCard({
  project,
  reducedMotion,
  onSelect,
}: {
  project: ProjectItem
  reducedMotion: boolean
  onSelect: (project: ProjectItem) => void
}) {
  const cardRef = useRef<HTMLButtonElement | null>(null)
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, glareX: 50, glareY: 50 })

  const handlePointerMove = (e: React.PointerEvent<HTMLButtonElement>) => {
    if (reducedMotion || e.pointerType === 'touch') return
    const el = cardRef.current
    if (!el) return
    const rect = el.getBoundingClientRect()
    const x = (e.clientX - rect.left) / rect.width
    const y = (e.clientY - rect.top) / rect.height
    setTilt({
      rx: (0.5 - y) * 9,
      ry: (x - 0.5) * 10,
      glareX: x * 100,
      glareY: y * 100,
    })
  }

  const resetTilt = () => setTilt({ rx: 0, ry: 0, glareX: 50, glareY: 50 })

  const isInProgress = project.status === 'In progress'

  return (
    <button
      ref={cardRef}
      type="button"
      onClick={() => onSelect(project)}
      onPointerMove={handlePointerMove}
      onPointerLeave={resetTilt}
      style={
        reducedMotion
          ? undefined
          : {
              transform: `perspective(1000px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
              transition:
                tilt.rx === 0 && tilt.ry === 0
                  ? 'transform 0.4s cubic-bezier(0.22, 1, 0.36, 1)'
                  : 'transform 0.08s ease-out',
            }
      }
      className={`glass-card group relative flex h-full w-[84vw] max-w-[380px] shrink-0 snap-start flex-col rounded-2xl p-6 text-left sm:w-[370px] sm:p-7 ${
        isInProgress ? '' : 'glass-card-cyan'
      }`}
    >
      {/* Dynamic subtle light sheen */}
      {!reducedMotion && (
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 rounded-2xl opacity-0 transition-opacity duration-300 group-hover:opacity-100"
          style={{
            background: `radial-gradient(320px circle at ${tilt.glareX}% ${tilt.glareY}%, rgba(139, 92, 246, 0.16), transparent 65%)`,
          }}
        />
      )}

      <div className="relative z-10 flex w-full items-center justify-between gap-2">
        <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-slate-400">
          {project.category}
        </span>
        <span
          className={`inline-flex shrink-0 items-center gap-1 rounded-full border px-2.5 py-0.5 text-[11px] font-medium ${
            isInProgress
              ? 'border-violet-400/45 bg-violet-500/15 text-violet-200'
              : 'border-cyan-400/45 bg-cyan-400/12 text-cyan-200'
          }`}
        >
          {isInProgress ? (
            <Clock className="h-3 w-3" aria-hidden="true" />
          ) : (
            <CheckCircle2 className="h-3 w-3" aria-hidden="true" />
          )}
          {project.status}
        </span>
      </div>

      <h3 className="relative z-10 mt-4 font-display text-lg font-bold leading-snug text-white sm:text-xl">
        {project.title}
      </h3>

      <p className="relative z-10 mt-3 text-sm leading-relaxed text-slate-300">
        {project.summary}
      </p>

      <div className="relative z-10 mt-5 flex flex-wrap gap-1.5">
        {project.tools.map((tool) => (
          <span
            key={tool}
            className="rounded-md border border-slate-700/80 bg-[#0a0a14]/80 px-2.5 py-1 font-mono text-[11px] text-slate-300"
          >
            {tool}
          </span>
        ))}
      </div>

      <div className="relative z-10 mt-auto flex items-center gap-2 pt-6 text-xs font-semibold text-cyan-300">
        <Layers className="h-3.5 w-3.5" aria-hidden="true" />
        <span>Inspect architecture &amp; details</span>
        <ArrowRight
          className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1"
          aria-hidden="true"
        />
      </div>
    </button>
  )
}

function ProjectModal({
  project,
  onClose,
}: {
  project: ProjectItem | null
  onClose: () => void
}) {
  const closeBtnRef = useRef<HTMLButtonElement | null>(null)

  useEffect(() => {
    if (!project) return
    closeBtnRef.current?.focus()

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', onKeyDown)

    return () => {
      document.body.style.overflow = prevOverflow
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [project, onClose])

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-end justify-center bg-black/75 p-3 backdrop-blur-md sm:items-center sm:p-6"
        >
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 18, scale: 0.97 }}
            transition={{ duration: 0.26, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="glass-card max-h-[88svh] w-full max-w-3xl overflow-y-auto rounded-2xl border-violet-400/40 bg-[#0d0d1c] p-6 sm:p-8"
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-slate-400">
                    {project.category}
                  </span>
                  <span
                    className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-[11px] font-medium ${
                      project.status === 'In progress'
                        ? 'border-violet-400/45 bg-violet-500/15 text-violet-200'
                        : 'border-cyan-400/45 bg-cyan-400/12 text-cyan-200'
                    }`}
                  >
                    {project.status}
                  </span>
                </div>
                <h3
                  id="project-modal-title"
                  className="mt-2 font-display text-xl font-bold leading-snug text-white sm:text-2xl"
                >
                  {project.title}
                </h3>
              </div>

              <button
                ref={closeBtnRef}
                type="button"
                onClick={onClose}
                aria-label="Close project details"
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-slate-700 bg-slate-900/80 text-slate-300 transition hover:border-cyan-400 hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Highlights */}
            <ul className="mt-5 space-y-2.5 text-sm leading-relaxed text-slate-200">
              {project.bullets.map((bullet, i) => (
                <li key={i} className="flex gap-2.5">
                  <span
                    aria-hidden="true"
                    className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-cyan-400"
                  />
                  <span>{bullet}</span>
                </li>
              ))}
            </ul>

            {/* Architecture Diagram */}
            <div className="mt-7 rounded-xl border border-violet-500/25 bg-[#070710]/90 p-4 sm:p-5">
              <div className="mb-3 flex items-center justify-between gap-2">
                <p className="font-mono text-[11px] font-medium uppercase tracking-[0.18em] text-cyan-300">
                  Architecture Flow
                </p>
                <span className="font-mono text-[10px] text-slate-500">
                  {project.status === 'In progress' ? 'Conceptual' : 'Implemented'}
                </span>
              </div>

              <div className="no-scrollbar flex flex-col items-stretch gap-2 sm:flex-row sm:flex-nowrap sm:items-center sm:overflow-x-auto sm:pb-1">
                {project.architecture.map((node, i) => (
                  <div
                    key={node.label}
                    className="flex flex-col items-center gap-2 sm:flex-1 sm:flex-row"
                  >
                    <div
                      className={`w-full rounded-xl border px-2.5 py-2.5 text-center sm:min-w-[92px] sm:flex-1 ${
                        node.tone === 'cyan'
                          ? 'border-cyan-400/45 bg-cyan-400/10'
                          : node.tone === 'violet'
                            ? 'border-violet-400/45 bg-violet-500/12'
                            : 'border-slate-700 bg-slate-900/80'
                      }`}
                    >
                      <div className="font-display text-[11px] font-semibold leading-tight text-white">
                        {node.label}
                      </div>
                      <div className="mt-0.5 text-[10px] leading-tight text-slate-400">
                        {node.sublabel}
                      </div>
                    </div>
                    {i < project.architecture.length - 1 && (
                      <ArrowRight
                        aria-hidden="true"
                        className="h-3.5 w-3.5 shrink-0 rotate-90 text-violet-400/85 sm:rotate-0"
                      />
                    )}
                  </div>
                ))}
              </div>

              <p className="mt-3 text-[11px] text-slate-400">
                {project.architectureNote}
              </p>
            </div>

            {/* Stack chips */}
            <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap gap-2">
                {project.tools.map((tool) => (
                  <span
                    key={tool}
                    className="rounded-full border border-violet-500/30 bg-violet-500/10 px-3 py-1 font-mono text-xs text-violet-100"
                  >
                    {tool}
                  </span>
                ))}
              </div>
              {project.repoUrl && (
                <a
                  href={project.repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-cyan-400/45 bg-cyan-400/12 px-4 py-1.5 text-xs font-semibold text-cyan-200 transition hover:border-cyan-300 hover:bg-cyan-400/20 hover:text-white"
                >
                  <span>Source on GitHub</span>
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              )}
              {!project.repoUrl && project.isPrivate && (
                <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-amber-400/40 bg-amber-500/10 px-3.5 py-1.5 text-xs font-medium text-amber-200">
                  <Lock className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Private Repo · Code Protected</span>
                </span>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

export function ProjectsSection({ reducedMotion }: ProjectsSectionProps) {
  const scrollerRef = useRef<HTMLDivElement | null>(null)
  const [selected, setSelected] = useState<ProjectItem | null>(null)

  const scrollTrack = (direction: 'prev' | 'next') => {
    const el = scrollerRef.current
    if (!el) return
    const delta = direction === 'next' ? 390 : -390
    el.scrollBy({ left: delta, behavior: reducedMotion ? 'auto' : 'smooth' })
  }

  return (
    <section id="projects" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <div className="max-w-2xl">
            <p className="font-mono text-xs font-medium uppercase tracking-[0.22em] text-violet-300">
              Key Projects
            </p>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">
              Systems in progress &amp;{' '}
              <span className="text-gradient">shipped pipelines</span>
            </h2>
            <p className="mt-3 text-sm text-slate-400 sm:text-base">
              Scroll horizontally across projects. Select any card to open its full
              details and architecture flow. Unfinished work is clearly marked{' '}
              <span className="text-violet-300">In progress</span>.
            </p>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => scrollTrack('prev')}
              aria-label="Scroll projects left"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-violet-500/35 bg-slate-900/70 text-slate-200 transition hover:border-cyan-400 hover:text-cyan-300"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button
              type="button"
              onClick={() => scrollTrack('next')}
              aria-label="Scroll projects right"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-violet-500/35 bg-slate-900/70 text-slate-200 transition hover:border-cyan-400 hover:text-cyan-300"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
        </div>
      </div>

      {/* Horizontal scroll track */}
      <div
        ref={scrollerRef}
        className="no-scrollbar mx-auto mt-10 flex max-w-[1440px] snap-x snap-mandatory gap-5 overflow-x-auto px-4 pb-6 pt-2 sm:gap-6 sm:px-6 lg:px-[max(2rem,calc((100vw-72rem)/2+2rem))]"
      >
        {portfolioData.projects.map((project) => (
          <div key={project.id} className="shrink-0 snap-start">
            <TiltProjectCard
              project={project}
              reducedMotion={reducedMotion}
              onSelect={setSelected}
            />
          </div>
        ))}
      </div>

      <ProjectModal project={selected} onClose={() => setSelected(null)} />
    </section>
  )
}
