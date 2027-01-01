import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { GraduationCap } from 'lucide-react'
import { portfolioData, type CounterStat } from '../data/portfolio'

gsap.registerPlugin(ScrollTrigger)

interface AboutSectionProps {
  reducedMotion: boolean
}

function AnimatedCounter({
  stat,
  active,
  reducedMotion,
}: {
  stat: CounterStat
  active: boolean
  reducedMotion: boolean
}) {
  const [display, setDisplay] = useState(reducedMotion ? stat.value : 0)

  useEffect(() => {
    if (reducedMotion) {
      setDisplay(stat.value)
      return
    }
    if (!active) return

    const duration = 1200
    const start = performance.now()
    let rafId = 0

    const step = (now: number) => {
      const t = Math.min(1, (now - start) / duration)
      const eased = 1 - Math.pow(1 - t, 3)
      setDisplay(Math.round(stat.value * eased))
      if (t < 1) {
        rafId = requestAnimationFrame(step)
      }
    }

    rafId = requestAnimationFrame(step)
    return () => cancelAnimationFrame(rafId)
  }, [active, reducedMotion, stat.value])

  return (
    <div className="glass-card rounded-2xl p-5 sm:p-6">
      <div className="font-display text-3xl font-extrabold tracking-tight text-gradient sm:text-4xl">
        {display.toLocaleString('en-US')}
        {stat.suffix}
      </div>
      <div className="mt-1.5 font-display text-sm font-semibold text-white">
        {stat.label}
      </div>
      <p className="mt-1 text-xs leading-relaxed text-slate-400">
        {stat.context}
      </p>
    </div>
  )
}

export function AboutSection({ reducedMotion }: AboutSectionProps) {
  const sectionRef = useRef<HTMLElement | null>(null)
  const lineRefs = useRef<(HTMLSpanElement | null)[]>([])
  const statsRef = useRef<HTMLDivElement | null>(null)
  const [statsVisible, setStatsVisible] = useState(reducedMotion)

  useEffect(() => {
    const section = sectionRef.current
    if (!section || reducedMotion) return

    const ctx = gsap.context(() => {
      lineRefs.current.forEach((el) => {
        if (!el) return
        gsap.fromTo(
          el,
          { opacity: 0.24 },
          {
            opacity: 1,
            ease: 'none',
            scrollTrigger: {
              trigger: el,
              start: 'top 82%',
              end: 'top 52%',
              scrub: 0.4,
            },
          },
        )
      })
    }, section)

    return () => ctx.revert()
  }, [reducedMotion])

  useEffect(() => {
    if (reducedMotion || !statsRef.current) return
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setStatsVisible(true)
          observer.disconnect()
        }
      },
      { threshold: 0.25 },
    )
    observer.observe(statsRef.current)
    return () => observer.disconnect()
  }, [reducedMotion])

  const { education } = portfolioData.about

  return (
    <section
      ref={sectionRef}
      id="about"
      className="relative py-20 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-[1.2fr_0.8fr] lg:items-start">
          {/* Scroll-brightening summary text */}
          <div>
            <p className="font-mono text-xs font-medium uppercase tracking-[0.22em] text-violet-300">
              {portfolioData.about.eyebrow}
            </p>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
              {portfolioData.about.headline}
            </h2>

            <div className="mt-7 space-y-2.5 text-lg leading-relaxed sm:text-xl lg:text-2xl">
              {portfolioData.about.lines.map((line, i) => (
                <span
                  key={i}
                  ref={(el) => {
                    lineRefs.current[i] = el
                  }}
                  style={{ opacity: reducedMotion ? 1 : 0.24 }}
                  className="block font-medium text-slate-100 transition-colors"
                >
                  {line}
                </span>
              ))}
            </div>
          </div>

          {/* Education Card */}
          <div className="glass-card glass-card-cyan rounded-2xl p-6 sm:p-7">
            <div className="flex items-center gap-3">
              <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-cyan-400/40 bg-cyan-400/12 text-cyan-300">
                <GraduationCap className="h-5 w-5" aria-hidden="true" />
              </span>
              <div>
                <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-cyan-300">
                  Education
                </p>
                <p className="font-display text-sm font-semibold text-white">
                  Class of {education.graduation}
                </p>
              </div>
            </div>

            <h3 className="mt-5 font-display text-lg font-bold text-white">
              {education.degree}
            </h3>
            <p className="mt-1 text-sm text-slate-300">
              {education.institution}
            </p>

            <div className="mt-5 flex items-center justify-between rounded-xl border border-violet-500/25 bg-[#0a0a14]/70 px-4 py-3">
              <span className="text-xs font-medium text-slate-400">CGPA</span>
              <span className="font-mono text-sm font-semibold text-cyan-300">
                {education.cgpa}
              </span>
            </div>
          </div>
        </div>

        {/* Animated Counters */}
        <div
          ref={statsRef}
          className="mt-12 grid gap-4 sm:grid-cols-3 sm:gap-6"
        >
          {portfolioData.about.stats.map((stat) => (
            <AnimatedCounter
              key={stat.id}
              stat={stat}
              active={statsVisible}
              reducedMotion={reducedMotion}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
