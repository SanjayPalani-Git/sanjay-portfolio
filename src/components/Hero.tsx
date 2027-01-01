import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowDownRight, Download, MapPin } from 'lucide-react'
import { portfolioData } from '../data/portfolio'
import { ParticleNetwork } from './ParticleNetwork'

interface HeroProps {
  ready: boolean
  reducedMotion: boolean
  onViewProjects: () => void
}

export function Hero({ ready, reducedMotion, onViewProjects }: HeroProps) {
  const titles = portfolioData.profile.titles
  const [titleIdx, setTitleIdx] = useState(0)
  const [typedText, setTypedText] = useState(titles[0])
  const [isDeleting, setIsDeleting] = useState(false)

  useEffect(() => {
    if (reducedMotion || !ready) {
      setTypedText(titles[0])
      return
    }

    const current = titles[titleIdx]
    let timeoutId: number

    if (!isDeleting && typedText === current) {
      timeoutId = window.setTimeout(() => setIsDeleting(true), 1700)
    } else if (isDeleting && typedText === '') {
      setIsDeleting(false)
      setTitleIdx((prev) => (prev + 1) % titles.length)
      return
    } else {
      const nextLength = isDeleting ? typedText.length - 1 : typedText.length + 1
      timeoutId = window.setTimeout(
        () => setTypedText(current.slice(0, nextLength)),
        isDeleting ? 34 : 62,
      )
    }

    return () => window.clearTimeout(timeoutId)
  }, [isDeleting, ready, reducedMotion, titleIdx, titles, typedText])

  const nameLetters = Array.from(portfolioData.profile.name)

  return (
    <section
      id="top"
      className="relative flex min-h-[100svh] items-center overflow-hidden pt-20 pb-14 sm:pt-24 sm:pb-16"
    >
      {/* Subtle architectural grid & ambient glow */}
      <div className="pointer-events-none absolute inset-0 subtle-grid opacity-30" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/4 h-[420px] w-[420px] rounded-full bg-violet-600/20 blur-[120px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-10 right-1/4 h-[320px] w-[320px] rounded-full bg-cyan-500/12 blur-[110px]"
      />

      {/* Interactive particle network */}
      <ParticleNetwork reducedMotion={reducedMotion} />

      <div className="relative z-10 mx-auto grid w-full max-w-6xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-[1.15fr_0.85fr] lg:gap-10 lg:px-8">
        {/* Left copy */}
        <div className="order-2 text-center lg:order-1 lg:text-left">
          <motion.div
            initial={reducedMotion ? false : { opacity: 0, y: 12 }}
            animate={ready ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.45 }}
            className="mb-5 inline-flex items-center gap-2 rounded-full border border-violet-500/35 bg-violet-500/10 px-3.5 py-1.5 text-xs font-medium text-slate-200 backdrop-blur-md"
          >
            <span className="h-2 w-2 rounded-full bg-cyan-400 shadow-[0_0_8px_#22d3ee]" />
            <span>Open to entry-level AI roles</span>
            <span className="text-slate-500">•</span>
            <span className="inline-flex items-center gap-1 text-slate-300">
              <MapPin className="h-3 w-3 text-violet-300" aria-hidden="true" />
              {portfolioData.profile.location}
            </span>
          </motion.div>

          {/* Letter-by-letter reveal */}
          <h1
            className="font-display text-4xl font-extrabold tracking-tight text-white sm:text-6xl lg:text-7xl"
            aria-label={portfolioData.profile.name}
          >
            {nameLetters.map((char, i) => (
              <motion.span
                key={`${char}-${i}`}
                aria-hidden="true"
                initial={reducedMotion ? false : { opacity: 0, y: 28, filter: 'blur(6px)' }}
                animate={ready ? { opacity: 1, y: 0, filter: 'blur(0px)' } : {}}
                transition={{
                  duration: 0.48,
                  delay: 0.08 + i * 0.055,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className={`inline-block ${char === ' ' ? 'w-3 sm:w-4' : ''}`}
              >
                {char === 'P' ? (
                  <span className="bg-gradient-to-br from-violet-300 via-violet-400 to-cyan-300 bg-clip-text text-transparent">
                    {char}
                  </span>
                ) : (
                  char
                )}
              </motion.span>
            ))}
          </h1>

          {/* Typing role titles */}
          <div className="mt-4 flex min-h-[2.25rem] items-center justify-center lg:justify-start">
            <span className="sr-only">
              {titles.join(', ')}
            </span>
            <p
              aria-hidden="true"
              className="font-display text-lg font-semibold text-cyan-300 sm:text-2xl"
            >
              <span>{typedText}</span>
              <span className="ml-1 inline-block h-[1.15em] w-[2px] translate-y-[2px] bg-violet-400 animate-pulse" />
            </p>
          </div>

          <motion.p
            initial={reducedMotion ? false : { opacity: 0, y: 14 }}
            animate={ready ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.55, delay: 0.42 }}
            className="mx-auto mt-5 max-w-xl text-sm leading-relaxed text-slate-300 sm:text-base lg:mx-0"
          >
            {portfolioData.profile.heroTagline}
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            initial={reducedMotion ? false : { opacity: 0, y: 16 }}
            animate={ready ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.55, delay: 0.54 }}
            className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row lg:justify-start"
          >
            <a
              href={portfolioData.profile.resumePdfHref}
              download={portfolioData.profile.resumeFilename}
              className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-violet-600 to-violet-500 px-6 py-3 text-sm font-semibold text-white shadow-[0_0_28px_-6px_rgba(139,92,246,0.85)] transition hover:scale-[1.02] hover:from-violet-500 hover:to-cyan-500 sm:w-auto"
            >
              <Download className="h-4 w-4" aria-hidden="true" />
              Download Resume
            </a>

            <button
              type="button"
              onClick={onViewProjects}
              className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-cyan-400/40 bg-slate-900/60 px-6 py-3 text-sm font-semibold text-slate-100 backdrop-blur-md transition hover:border-cyan-300 hover:bg-cyan-500/10 sm:w-auto"
            >
              View Projects
              <ArrowDownRight className="h-4 w-4 text-cyan-300" aria-hidden="true" />
            </button>
          </motion.div>

          {/* Fact strip strictly from resume */}
          <motion.div
            initial={reducedMotion ? false : { opacity: 0 }}
            animate={ready ? { opacity: 1 } : {}}
            transition={{ duration: 0.6, delay: 0.68 }}
            className="mt-10 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 border-t border-slate-800/80 pt-6 text-xs text-slate-400 lg:justify-start"
          >
            <span>B.E. CSE • 2027</span>
            <span className="h-1 w-1 rounded-full bg-violet-400/70" aria-hidden="true" />
            <span>3 Oracle Cloud 2025 Certifications</span>
            <span className="h-1 w-1 rounded-full bg-cyan-400/70" aria-hidden="true" />
            <span>2 IJCRT Papers • 1 Conference</span>
          </motion.div>
        </div>

        {/* Right portrait with violet glow and rotating orbit rings (photo untouched!) */}
        <motion.div
          initial={reducedMotion ? false : { opacity: 0, scale: 0.92 }}
          animate={ready ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: 0.7, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
          className="order-1 flex justify-center lg:order-2"
        >
          <div className="relative flex h-[290px] w-[290px] items-center justify-center sm:h-[380px] sm:w-[380px] lg:h-[410px] lg:w-[410px]">
            {/* Ambient violet glow */}
            <div
              aria-hidden="true"
              className="absolute inset-4 rounded-full bg-violet-600/35 blur-[58px]"
            />
            <div
              aria-hidden="true"
              className="absolute inset-10 rounded-full bg-cyan-400/18 blur-[44px]"
            />

            {/* Outer rotating orbit ring */}
            <svg
              aria-hidden="true"
              viewBox="0 0 400 400"
              className="orbit-slow pointer-events-none absolute inset-0 h-full w-full"
            >
              <circle
                cx="200"
                cy="200"
                r="190"
                fill="none"
                stroke="rgba(139, 92, 246, 0.32)"
                strokeWidth="1.25"
                strokeDasharray="6 10"
              />
              <circle
                cx="200"
                cy="10"
                r="5"
                fill="#8b5cf6"
              />
              <circle
                cx="390"
                cy="200"
                r="3.5"
                fill="#22d3ee"
              />
            </svg>

            {/* Inner counter-rotating orbit ring */}
            <svg
              aria-hidden="true"
              viewBox="0 0 400 400"
              className="orbit-reverse pointer-events-none absolute inset-[7%] h-[86%] w-[86%]"
            >
              <circle
                cx="200"
                cy="200"
                r="186"
                fill="none"
                stroke="rgba(34, 211, 238, 0.28)"
                strokeWidth="1.2"
                strokeDasharray="110 70 28 70"
              />
              <circle
                cx="50"
                cy="120"
                r="4"
                fill="#22d3ee"
              />
              <circle
                cx="310"
                cy="355"
                r="4"
                fill="#c4b5fd"
              />
            </svg>

            {/* Exact user photo — face completely unaltered */}
            <div className="relative h-[74%] w-[74%] overflow-hidden rounded-full border-2 border-violet-400/55 bg-[#0a0a14] p-1.5 shadow-[0_0_55px_-8px_rgba(139,92,246,0.75)]">
              <div className="h-full w-full overflow-hidden rounded-full ring-1 ring-cyan-300/30">
                <img
                  src={portfolioData.profile.photoSrc}
                  alt={portfolioData.profile.photoAlt}
                  className="h-full w-full object-cover object-[56%_14%]"
                  loading="eager"
                />
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
