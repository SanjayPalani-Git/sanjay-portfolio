import { useState } from 'react'
import { motion } from 'framer-motion'
import { Brain, Cloud, Database, Server } from 'lucide-react'
import { portfolioData } from '../data/portfolio'

interface SkillsSectionProps {
  reducedMotion: boolean
}

const clusterIcons = {
  ai: Brain,
  backend: Server,
  data: Database,
  cloud: Cloud,
}

export function SkillsSection({ reducedMotion }: SkillsSectionProps) {
  const [hoveredId, setHoveredId] = useState<string | null>(null)

  return (
    <section id="skills" className="relative py-20 sm:py-28">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 h-[380px] w-[620px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-violet-600/10 blur-[130px]"
      />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="font-mono text-xs font-medium uppercase tracking-[0.22em] text-cyan-300">
            Core Competencies
          </p>
          <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">
            Four focused <span className="text-gradient">skill clusters</span>
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-slate-400 sm:text-base">
            Hover or focus any cluster to highlight the tools, languages, and concepts
            drawn directly from my resume.
          </p>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {portfolioData.skillClusters.map((cluster, idx) => {
            const Icon = clusterIcons[cluster.id]
            const isCyan = cluster.accent === 'cyan'
            const isHighlighted = hoveredId === cluster.id
            const isDimmed = hoveredId !== null && !isHighlighted

            return (
              <motion.article
                key={cluster.id}
                initial={reducedMotion ? false : { opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: idx * 0.08 }}
                onMouseEnter={() => setHoveredId(cluster.id)}
                onMouseLeave={() => setHoveredId(null)}
                onFocus={() => setHoveredId(cluster.id)}
                onBlur={() => setHoveredId(null)}
                tabIndex={0}
                style={
                  reducedMotion
                    ? undefined
                    : { animationDelay: `${idx * 1.1}s` }
                }
                className={`glass-card rounded-2xl p-6 transition-all duration-300 sm:p-7 ${
                  isCyan ? 'glass-card-cyan' : ''
                } ${!reducedMotion ? 'lg:cluster-float' : ''} ${
                  isDimmed ? 'opacity-55 scale-[0.985]' : 'opacity-100'
                } ${
                  isHighlighted
                    ? isCyan
                      ? 'ring-1 ring-cyan-400/60 shadow-[0_0_48px_-14px_rgba(34,211,238,0.65)]'
                      : 'ring-1 ring-violet-400/60 shadow-[0_0_48px_-14px_rgba(139,92,246,0.7)]'
                    : ''
                }`}
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="flex items-center gap-3.5">
                    <span
                      className={`flex h-11 w-11 items-center justify-center rounded-xl border transition-transform duration-300 ${
                        isCyan
                          ? 'border-cyan-400/40 bg-cyan-400/12 text-cyan-300'
                          : 'border-violet-400/40 bg-violet-500/15 text-violet-300'
                      } ${isHighlighted ? 'scale-110' : ''}`}
                    >
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <div>
                      <h3 className="font-display text-xl font-bold text-white">
                        {cluster.label}
                      </h3>
                      <p className="text-xs text-slate-400">
                        {cluster.tagline}
                      </p>
                    </div>
                  </div>
                  <span className="font-mono text-xs text-slate-500">
                    {cluster.items.length} skills
                  </span>
                </div>

                <ul className="mt-6 flex flex-wrap gap-2">
                  {cluster.items.map((skill) => (
                    <li
                      key={skill}
                      className={`rounded-full border px-3 py-1.5 text-xs font-medium transition-colors sm:text-[13px] ${
                        isHighlighted
                          ? isCyan
                            ? 'border-cyan-400/50 bg-cyan-400/12 text-cyan-100'
                            : 'border-violet-400/55 bg-violet-500/18 text-violet-100'
                          : 'border-slate-700/80 bg-[#0a0a14]/75 text-slate-200'
                      }`}
                    >
                      {skill}
                    </li>
                  ))}
                </ul>
              </motion.article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
