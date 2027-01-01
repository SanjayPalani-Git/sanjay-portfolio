import { useEffect, useRef } from 'react'

interface ParticleNetworkProps {
  reducedMotion: boolean
}

interface Particle {
  x: number
  y: number
  vx: number
  vy: number
  r: number
  color: string
}

export function ParticleNetwork({ reducedMotion }: ParticleNetworkProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    let width = 0
    let height = 0
    let rafId = 0
    let isMobile = window.innerWidth < 768
    let particles: Particle[] = []
    const pointer = { x: -9999, y: -9999, active: false }

    const initParticles = () => {
      const rect = canvas.getBoundingClientRect()
      width = rect.width
      height = rect.height
      isMobile = window.innerWidth < 768
      const dpr = Math.min(window.devicePixelRatio || 1, isMobile ? 1.5 : 2)
      canvas.width = Math.floor(width * dpr)
      canvas.height = Math.floor(height * dpr)
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)

      const count = isMobile ? 28 : Math.min(68, Math.floor((width * height) / 18000))
      const colors = ['rgba(139, 92, 246, 0.72)', 'rgba(34, 211, 238, 0.62)', 'rgba(196, 181, 253, 0.55)']

      particles = Array.from({ length: count }, (_, idx) => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * (isMobile ? 0.25 : 0.42),
        vy: (Math.random() - 0.5) * (isMobile ? 0.25 : 0.42),
        r: Math.random() * 1.6 + 1.1,
        color: colors[idx % colors.length],
      }))
    }

    const drawFrame = (step: boolean) => {
      ctx.clearRect(0, 0, width, height)
      const linkDist = isMobile ? 96 : 135
      const mouseDist = 165

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i]
        if (step) {
          p.x += p.vx
          p.y += p.vy

          if (p.x < 0 || p.x > width) p.vx *= -1
          if (p.y < 0 || p.y > height) p.vy *= -1

          if (pointer.active && !isMobile) {
            const dx = pointer.x - p.x
            const dy = pointer.y - p.y
            const dist = Math.hypot(dx, dy)
            if (dist < mouseDist && dist > 1) {
              const force = (1 - dist / mouseDist) * 0.014
              p.vx += dx * force * 0.25
              p.vy += dy * force * 0.25
            }
          }

          // Clamp velocity gently for 60fps calm motion
          const speed = Math.hypot(p.vx, p.vy)
          const maxSpeed = isMobile ? 0.35 : 0.7
          if (speed > maxSpeed) {
            p.vx = (p.vx / speed) * maxSpeed
            p.vy = (p.vy / speed) * maxSpeed
          }
        }

        ctx.beginPath()
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2)
        ctx.fillStyle = p.color
        ctx.fill()

        for (let j = i + 1; j < particles.length; j++) {
          const q = particles[j]
          const dist = Math.hypot(p.x - q.x, p.y - q.y)
          if (dist < linkDist) {
            const alpha = (1 - dist / linkDist) * 0.22
            ctx.beginPath()
            ctx.moveTo(p.x, p.y)
            ctx.lineTo(q.x, q.y)
            ctx.strokeStyle = `rgba(139, 92, 246, ${alpha.toFixed(3)})`
            ctx.lineWidth = 0.8
            ctx.stroke()
          }
        }

        if (pointer.active && !isMobile) {
          const dist = Math.hypot(p.x - pointer.x, p.y - pointer.y)
          if (dist < mouseDist) {
            const alpha = (1 - dist / mouseDist) * 0.45
            ctx.beginPath()
            ctx.moveTo(p.x, p.y)
            ctx.lineTo(pointer.x, pointer.y)
            ctx.strokeStyle = `rgba(34, 211, 238, ${alpha.toFixed(3)})`
            ctx.lineWidth = 1
            ctx.stroke()
          }
        }
      }
    }

    initParticles()
    drawFrame(false)

    const onResize = () => {
      initParticles()
      if (reducedMotion) drawFrame(false)
    }

    const onPointerMove = (e: PointerEvent) => {
      if (isMobile) return
      const rect = canvas.getBoundingClientRect()
      pointer.x = e.clientX - rect.left
      pointer.y = e.clientY - rect.top
      pointer.active =
        pointer.x >= 0 && pointer.x <= rect.width && pointer.y >= 0 && pointer.y <= rect.height
    }

    const onPointerLeave = () => {
      pointer.active = false
    }

    window.addEventListener('resize', onResize, { passive: true })
    window.addEventListener('pointermove', onPointerMove, { passive: true })
    window.addEventListener('pointerleave', onPointerLeave, { passive: true })

    if (!reducedMotion) {
      const loop = () => {
        drawFrame(true)
        rafId = requestAnimationFrame(loop)
      }
      rafId = requestAnimationFrame(loop)
    }

    return () => {
      cancelAnimationFrame(rafId)
      window.removeEventListener('resize', onResize)
      window.removeEventListener('pointermove', onPointerMove)
      window.removeEventListener('pointerleave', onPointerLeave)
    }
  }, [reducedMotion])

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 h-full w-full"
    />
  )
}
