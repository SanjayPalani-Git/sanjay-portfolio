import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { MessageSquare, Search, ShieldCheck, Sparkles } from 'lucide-react'
import { portfolioData } from '../data/portfolio'

gsap.registerPlugin(ScrollTrigger)

interface PipelineSectionProps {
  reducedMotion: boolean
}

const icons = [MessageSquare, Search, ShieldCheck, Sparkles]

export function PipelineSection({ reducedMotion }: PipelineSectionProps) {
  const sectionRef = useRef<HTMLElement | null>(null)
  const pathRef = useRef<SVGPathElement | null>(null)
  const pulseRef = useRef<SVGCircleElement | null>(null)
  const pulseHaloRef = useRef<SVGCircleElement | null>(null)
  const mobileBarRef = useRef<HTMLDivElement | null>(null)
  const mobileDotRef = useRef<HTMLDivElement | null>(null)
  const [activeIndex, setActiveIndex] = useState(0)

  useEffect(() => {
    const section = sectionRef.current
    if (!section) return

    if (reducedMotion) {
      setActiveIndex(3)
      if (pathRef.current) {
        pathRef.current.style.strokeDashoffset = '0'
      }
      if (mobileBarRef.current) {
        mobileBarRef.current.style.transform = 'scaleY(1)'
      }
      return
    }

    const ctx = gsap.context(() => {
      const path = pathRef.current
      const pulse = pulseRef.current
      const halo = pulseHaloRef.current

      const state = { progress: 0 }

      const updateDesktopPath = (p: number) => {
        if (!path) return
        const len = path.getTotalLength()
        path.style.strokeDasharray = `${len}`
        path.style.strokeDashoffset = `${len * (1 - p)}`
        const pt = path.getPointAtLength(len * p)
        if (pulse) {
          pulse.setAttribute('cx', String(pt.x))
          pulse.setAttribute('cy', String(pt.y))
        }
        if (halo) {
          halo.setAttribute('cx', String(pt.x))
          halo.setAttribute('cy', String(pt.y))
        }
      }

      updateDesktopPath(0)

      gsap.to(state, {
        progress: 1,
        ease: 'none',
        scrollTrigger: {
          trigger: section,
          start: 'top 68%',
          end: 'bottom 68%',
          scrub: 0.65,
          onUpdate: (self) => {
            const p = self.progress
            updateDesktopPath(p)

            if (mobileBarRef.current) {
              mobileBarRef.current.style.transform = `scaleY(${p})`
            }
            if (mobileDotRef.current) {
              mobileDotRef.current.style.top = `${p * 100}%`
            }

            const idx = Math.min(3, Math.floor(p * 3.99))
            setActiveIndex(idx)
          },
        },
      })
    }, section)

    return () => ctx.revert()
  }, [reducedMotion])

  return (
    <section
      ref={sectionRef}
      id="pipeline"
      className="relative py-20 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="font-mono text-xs font-medium uppercase tracking-[0.22em] text-cyan-300">
            How I Build
          </p>
          <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">
            From raw query to{' '}
            <span className="text-gradient">grounded answer</span>
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-slate-400 sm:text-base">
            Scroll to trace the light pulse across the workflow I focus on: clean API
            ingestion, document retrieval, schema and prompt grounding, and traceable output.
          </p>
        </div>

        {/* Desktop horizontal SVG scroll path */}
        <div className="relative mt-14 hidden lg:block">
          <svg
            aria-hidden="true"
            viewBox="0 0 1200 110"
            className="h-24 w-full overflow-visible"
            preserveAspectRatio="none"
          >
            <defs>
              <linearGradient id="pipeline-grad" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#8b5cf6" />
                <stop offset="50%" stopColor="#22d3ee" />
                <stop offset="100%" stopColor="#8b5cf6" />
              </linearGradient>
              <filter id="pulse-glow" x="-60%" y="-60%" width="220%" height="220%">
                <feGaussianBlur stdDeviation="5" result="blur" />
                <feMerge>
                  <feMergeNode in="blur" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
            </defs>

            {/* Base muted track */}
            <path
              d="M 80 55 C 230 12, 310 98, 440 55 C 570 12, 630 98, 760 55 C 890 12, 970 98, 1120 55"
              fill="none"
              stroke="rgba(148, 163, 184, 0.2)"
              strokeWidth="2.5"
              strokeLinecap="round"
            />

            {/* Animated lit path */}
            <path
              ref={pathRef}
              d="M 80 55 C 230 12, 310 98, 440 55 C 570 12, 630 98, 760 55 C 890 12, 970 98, 1120 55"
              fill="none"
              stroke="url(#pipeline-grad)"
              strokeWidth="3.5"
              strokeLinecap="round"
              filter="url(#pulse-glow)"
            />

            {/* Stage anchor nodes */}
            {[
              { x: 80, y: 55 },
              { x: 440, y: 55 },
              { x: 760, y: 55 },
              { x: 1120, y: 55 },
            ].map((node, i) => (
              <g key={i}>
                <circle
                  cx={node.x}
                  cy={node.y}
                  r="10"
                  fill="#0a0a14"
                  stroke={i <= activeIndex ? '#22d3ee' : 'rgba(148,163,184,0.35)'}
                  strokeWidth="2.2"
                />
                <circle
                  cx={node.x}
                  cy={node.y}
                  r="4"
                  fill={i <= activeIndex ? '#8b5cf6' : 'rgba(148,163,184,0.3)'}
                />
              </g>
            ))}

            {/* Travelling light pulse */}
            {!reducedMotion && (
              <>
                <circle
                  ref={pulseHaloRef}
                  cx="80"
                  cy="55"
                  r="16"
                  fill="rgba(34, 211, 238, 0.22)"
                />
                <circle
                  ref={pulseRef}
                  cx="80"
                  cy="55"
                  r="6.5"
                  fill="#e0f2fe"
                  stroke="#22d3ee"
                  strokeWidth="2.5"
                  filter="url(#pulse-glow)"
                />
              </>
            )}
          </svg>
        </div>

        {/* Cards grid (horizontal on desktop, vertical spine on mobile) */}
        <div className="relative mt-10 lg:mt-4">
          {/* Mobile vertical glowing spine */}
          <div
            aria-hidden="true"
            className="absolute bottom-4 left-4 top-4 w-[2px] rounded-full bg-slate-800 lg:hidden"
          >
            <div
              ref={mobileBarRef}
              style={{ transform: 'scaleY(0)' }}
              className="h-full w-full origin-top rounded-full bg-gradient-to-b from-violet-500 via-cyan-400 to-violet-400 shadow-[0_0_12px_rgba(34,211,238,0.65)]"
            />
            {!reducedMotion && (
              <div
                ref={mobileDotRef}
                style={{ top: '0%' }}
                className="absolute left-1/2 h-3.5 w-3.5 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-cyan-300 bg-white shadow-[0_0_16px_rgba(34,211,238,0.9)]"
              />
            )}
          </div>

          <div className="grid gap-5 pl-11 sm:gap-6 lg:grid-cols-4 lg:pl-0">
            {portfolioData.pipeline.map((step, idx) => {
              const Icon = icons[idx]
              const isActive = idx <= activeIndex
              const isCyan = step.accent === 'cyan'

              return (
                <article
                  key={step.id}
                  className={`glass-card relative rounded-2xl p-5 transition-all duration-300 sm:p-6 ${
                    isCyan ? 'glass-card-cyan' : ''
                  } ${
                    isActive
                      ? 'opacity-100 ring-1 ring-cyan-400/35'
                      : 'opacity-70'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span
                      className={`inline-flex h-10 w-10 items-center justify-center rounded-xl border ${
                        isCyan
                          ? 'border-cyan-400/40 bg-cyan-400/12 text-cyan-300'
                          : 'border-violet-400/40 bg-violet-500/15 text-violet-300'
                      }`}
                    >
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <span className="font-mono text-xs text-slate-500">
                      {step.step}
                    </span>
                  </div>

                  <h3 className="mt-4 font-display text-lg font-semibold text-white">
                    {step.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-300">
                    {step.description}
                  </p>
                  <p className="mt-4 border-t border-slate-800/90 pt-3 font-mono text-[11px] text-cyan-300/90">
                    {step.detail}
                  </p>
                </article>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
