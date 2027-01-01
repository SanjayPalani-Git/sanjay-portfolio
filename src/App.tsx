import { useCallback, useEffect, useRef, useState } from 'react'
import { MotionConfig } from 'framer-motion'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Lenis from 'lenis'
import { Loader } from './components/Loader'
import { Navbar } from './components/Navbar'
import { Hero } from './components/Hero'
import { PipelineSection } from './components/PipelineSection'
import { AboutSection } from './components/AboutSection'
import { SkillsSection } from './components/SkillsSection'
import { ProjectsSection } from './components/ProjectsSection'
import { ExperienceSection } from './components/ExperienceSection'
import { ResearchSection } from './components/ResearchSection'
import { ContactSection } from './components/ContactSection'

gsap.registerPlugin(ScrollTrigger)

function usePrefersReducedMotion() {
  const [reduced, setReduced] = useState(() =>
    typeof window !== 'undefined'
      ? window.matchMedia('(prefers-reduced-motion: reduce)').matches
      : false,
  )

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)')
    const onChange = (e: MediaQueryListEvent) => setReduced(e.matches)
    mq.addEventListener('change', onChange)
    return () => mq.removeEventListener('change', onChange)
  }, [])

  return reduced
}

export default function App() {
  const reducedMotion = usePrefersReducedMotion()
  const [loaded, setLoaded] = useState(false)
  const lenisRef = useRef<Lenis | null>(null)

  useEffect(() => {
    if (reducedMotion) {
      lenisRef.current?.destroy()
      lenisRef.current = null
      return
    }

    const lenis = new Lenis({
      duration: 1.05,
      smoothWheel: true,
      touchMultiplier: 1.2,
    })
    lenisRef.current = lenis

    lenis.on('scroll', ScrollTrigger.update)

    const rafCallback = (time: number) => {
      lenis.raf(time * 1000)
    }

    gsap.ticker.add(rafCallback)
    gsap.ticker.lagSmoothing(0)

    return () => {
      gsap.ticker.remove(rafCallback)
      lenis.destroy()
      lenisRef.current = null
    }
  }, [reducedMotion])

  const handleNavigate = useCallback(
    (id: string) => {
      if (id === 'top') {
        if (lenisRef.current) {
          lenisRef.current.scrollTo(0)
        } else {
          window.scrollTo({ top: 0, behavior: reducedMotion ? 'auto' : 'smooth' })
        }
        return
      }

      const target = document.getElementById(id)
      if (!target) return

      if (lenisRef.current) {
        lenisRef.current.scrollTo(target, { offset: -64 })
      } else {
        target.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth' })
      }
    },
    [reducedMotion],
  )

  const handleLoaderComplete = useCallback(() => {
    setLoaded(true)
    window.setTimeout(() => ScrollTrigger.refresh(), 100)
  }, [])

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen bg-[#0a0a14] text-slate-100">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-lg focus:bg-violet-600 focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
        >
          Skip to main content
        </a>

        <Loader onComplete={handleLoaderComplete} reducedMotion={reducedMotion} />

        <Navbar onNavigate={handleNavigate} />

        <main id="main-content">
          <Hero
            ready={loaded}
            reducedMotion={reducedMotion}
            onViewProjects={() => handleNavigate('projects')}
          />
          <PipelineSection reducedMotion={reducedMotion} />
          <AboutSection reducedMotion={reducedMotion} />
          <SkillsSection reducedMotion={reducedMotion} />
          <ProjectsSection reducedMotion={reducedMotion} />
          <ExperienceSection reducedMotion={reducedMotion} />
          <ResearchSection reducedMotion={reducedMotion} />
          <ContactSection reducedMotion={reducedMotion} />
        </main>
      </div>
    </MotionConfig>
  )
}
