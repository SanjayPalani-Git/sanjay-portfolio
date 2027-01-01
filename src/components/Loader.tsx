import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

interface LoaderProps {
  onComplete: () => void
  reducedMotion: boolean
}

export function Loader({ onComplete, reducedMotion }: LoaderProps) {
  const [progress, setProgress] = useState(0)
  const [visible, setVisible] = useState(true)

  useEffect(() => {
    if (reducedMotion) {
      setProgress(100)
      const timer = window.setTimeout(() => {
        setVisible(false)
        onComplete()
      }, 150)
      return () => window.clearTimeout(timer)
    }

    const duration = 1250
    const start = performance.now()
    let rafId = 0

    const tick = (now: number) => {
      const elapsed = now - start
      const t = Math.min(1, elapsed / duration)
      // Smooth easeOutCubic curve so it finishes briskly under 2s
      const eased = 1 - Math.pow(1 - t, 3)
      setProgress(Math.round(eased * 100))

      if (t < 1) {
        rafId = requestAnimationFrame(tick)
      } else {
        window.setTimeout(() => {
          setVisible(false)
          onComplete()
        }, 180)
      }
    }

    rafId = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(rafId)
  }, [onComplete, reducedMotion])

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          role="status"
          aria-live="polite"
          aria-label="Loading portfolio"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, y: -16 }}
          transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#0a0a14] px-6"
        >
          <div className="pointer-events-none absolute inset-0 subtle-grid opacity-40" />
          <div className="relative z-10 flex w-full max-w-sm flex-col items-center text-center">
            <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-2xl border border-violet-500/40 bg-violet-500/10 shadow-[0_0_30px_rgba(139,92,246,0.35)]">
              <span className="font-display text-lg font-bold tracking-tight text-white">
                SP
              </span>
            </div>

            <p className="font-display text-xl font-semibold tracking-tight text-slate-100 sm:text-2xl">
              Retrieving Sanjay<span className="text-cyan-400">...</span>
            </p>

            <div className="mt-6 h-[2px] w-full overflow-hidden rounded-full bg-slate-800/90">
              <div
                className="h-full rounded-full bg-gradient-to-r from-violet-500 via-fuchsia-400 to-cyan-400 shadow-[0_0_16px_rgba(34,211,238,0.75)] transition-[width] duration-75"
                style={{ width: `${progress}%` }}
              />
            </div>

            <span className="mt-3 font-mono text-xs tracking-widest text-slate-400">
              {String(progress).padStart(3, '0')}%
            </span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
