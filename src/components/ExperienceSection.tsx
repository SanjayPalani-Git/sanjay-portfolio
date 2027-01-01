import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { Briefcase, Calendar } from 'lucide-react'
import { portfolioData } from '../data/portfolio'

gsap.registerPlugin(ScrollTrigger)

interface ExperienceSectionProps {
  reducedMotion: boolean
}

export function ExperienceSection({ reducedMotion }: ExperienceSectionProps) {
  const sectionRef = useRef<HTMLElement | null>(null)
  const lineRef = useRef<HTMLDivElement | null>(null)

  useEffect(() => {
    const section = sectionRef.current
    const line = lineRef.current
    if (!section || !line) return

    if (reducedMotion) {
      line.style.transform = 'scaleY(1)'
      return
    }

    const ctx = gsap.context(() => {
      gsap.fromTo(
        line,
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: section,
            start: 'top 72%',
            end: 'bottom 78%',
            scrub: 0.55,
          },
        },
      )
    }, section)

    return () => ctx.revert()
  }, [reducedMotion])

  return (
    <section
      ref={sectionRef}
      id="experience"
      className="relative py-20 sm:py-28"
    >
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="font-mono text-xs font-medium uppercase tracking-[0.22em] text-cyan-300">
            Work Experience
          </p>
          <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">
            Hands-on <span className="text-gradient">internship timeline</span>
          </h2>
        </div>

        <div className="relative mt-14">
          {/* Base track */}
          <div
            aria-hidden="true"
            className="absolute bottom-2 left-4 top-2 w-[2px] rounded-full bg-slate-800 md:left-1/2 md:-translate-x-1/2"
          />
          {/* Self-drawing glowing timeline */}
          <div
            ref={lineRef}
            aria-hidden="true"
            style={{ transform: 'scaleY(0)' }}
            className="absolute bottom-2 left-4 top-2 w-[2px] origin-top rounded-full bg-gradient-to-b from-violet-500 via-cyan-400 to-violet-500 shadow-[0_0_16px_rgba(34,211,238,0.65)] md:left-1/2 md:-translate-x-1/2"
          />

          <div className="space-y-10 sm:space-y-12">
            {portfolioData.experience.map((item, idx) => {
              const isLeft = idx % 2 === 0
              return (
                <div
                  key={item.id}
                  className="relative grid grid-cols-1 gap-4 pl-12 md:grid-cols-2 md:gap-10 md:pl-0"
                >
                  {/* Node dot */}
                  <span
                    aria-hidden="true"
                    className="absolute left-4 top-6 h-4 w-4 -translate-x-1/2 rounded-full border-2 border-cyan-300 bg-[#0a0a14] shadow-[0_0_14px_rgba(139,92,246,0.9)] md:left-1/2"
                  />

                  <article
                    className={`glass-card rounded-2xl p-6 sm:p-7 ${
                      idx % 2 === 1 ? 'glass-card-cyan' : ''
                    } ${isLeft ? 'md:col-start-1' : 'md:col-start-2'}`}
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-violet-400/35 bg-violet-500/12 px-3 py-1 font-mono text-[11px] text-violet-200">
                        <Calendar className="h-3 w-3 text-cyan-300" aria-hidden="true" />
                        {item.period}
                      </span>
                    </div>

                    <div className="mt-4 flex items-center gap-2.5">
                      <Briefcase className="h-4 w-4 text-cyan-300" aria-hidden="true" />
                      <h3 className="font-display text-lg font-bold text-white sm:text-xl">
                        {item.role}
                      </h3>
                    </div>
                    <p className="mt-1 text-sm font-medium text-violet-300">
                      {item.company}
                    </p>

                    <ul className="mt-4 space-y-2 text-sm leading-relaxed text-slate-300">
                      {item.bullets.map((bullet, i) => (
                        <li key={i} className="flex gap-2.5">
                          <span
                            aria-hidden="true"
                            className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-violet-400"
                          />
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>

                    {item.highlights && (
                      <div className="mt-5 flex flex-wrap gap-1.5 border-t border-slate-800/80 pt-4">
                        {item.highlights.map((h) => (
                          <span
                            key={h}
                            className="rounded-md border border-cyan-400/25 bg-cyan-400/8 px-2.5 py-1 font-mono text-[11px] text-cyan-200"
                          >
                            {h}
                          </span>
                        ))}
                      </div>
                    )}
                  </article>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
