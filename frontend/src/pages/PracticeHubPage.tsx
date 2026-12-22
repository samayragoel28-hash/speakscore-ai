import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import {
  ArrowRight,
  Briefcase,
  Clock,
  GraduationCap,
  MessageCircle,
  Sparkles,
  Volume2,
} from 'lucide-react'
import { getPracticeModes } from '../api/client'
import { GlassCard } from '../components/GlassCard'
import type { PracticeMode, PracticeModeId } from '../types/assessment'

const modeMeta: Record<PracticeModeId, { icon: typeof GraduationCap; iconStyle: string }> = {
  ielts: {
    icon: GraduationCap,
    iconStyle: 'from-violet-500/25 to-indigo-500/15 text-violet-300 border-violet-400/30',
  },
  interview: {
    icon: Briefcase,
    iconStyle: 'from-cyan-500/25 to-blue-500/15 text-cyan-300 border-cyan-400/30',
  },
  daily: {
    icon: MessageCircle,
    iconStyle: 'from-emerald-500/25 to-teal-500/15 text-emerald-300 border-emerald-400/30',
  },
  pronunciation: {
    icon: Volume2,
    iconStyle: 'from-amber-500/25 to-orange-500/15 text-amber-300 border-amber-400/30',
  },
}

const difficultyColors: Record<PracticeMode['difficulty'], string> = {
  Beginner: 'bg-emerald-500/12 text-emerald-300 border-emerald-400/25',
  Intermediate: 'bg-cyan-500/12 text-cyan-300 border-cyan-400/25',
  Advanced: 'bg-violet-500/12 text-violet-200 border-violet-400/25',
}

export function PracticeHubPage() {
  const [modes, setModes] = useState<PracticeMode[]>([])

  useEffect(() => {
    getPracticeModes().then(setModes)
  }, [])

  return (
    <div className="space-y-8">
      <div>
        <h1 className="font-heading text-3xl sm:text-4xl font-extrabold tracking-tight text-white">
          Practice Hub
        </h1>
        <p className="mt-2 text-sm sm:text-base text-slate-400 max-w-2xl">
          Pick a focused speaking mode below. Every session ends with explainable feedback
          and updates your personal Mistake Memory.
        </p>
      </div>

      {/* Today's Recommended Practice Banner */}
      <div className="relative overflow-hidden rounded-2xl border border-violet-400/25 bg-gradient-to-r from-violet-600/20 via-[#151E3F] to-cyan-500/15 p-6 sm:p-7 shadow-[0_16px_50px_-24px_rgba(139,92,246,0.65)]">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-5 relative z-10">
          <div className="max-w-xl">
            <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-cyan-300 uppercase tracking-wider">
              <Sparkles className="h-3.5 w-3.5" />
              Today&apos;s recommended practice
            </div>
            <h2 className="mt-2 font-heading text-xl sm:text-2xl font-bold text-white">
              IELTS Part 3: Opinion &amp; Prepositions
            </h2>
            <p className="mt-1.5 text-sm text-slate-300">
              Based on your last report, focusing on <span className="text-white font-medium">prepositions after adjectives</span> and cutting filler words could lift your score by +5 points.
            </p>
            <div className="mt-3 flex flex-wrap items-center gap-3 text-xs text-slate-300">
              <span className="inline-flex items-center gap-1">
                <Clock className="h-3.5 w-3.5 text-cyan-300" /> ~4 min session
              </span>
              <span className="text-white/20">•</span>
              <span>30s prep timer included</span>
            </div>
          </div>

          <Link
            to="/record?mode=ielts"
            className="btn-primary shrink-0 inline-flex items-center justify-center gap-2 rounded-xl px-6 py-3 text-sm"
          >
            Start recommended
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>

      {/* Mode Cards Grid */}
      <div className="grid md:grid-cols-2 gap-5">
        {modes.map((mode) => {
          const meta = modeMeta[mode.id]
          const Icon = meta.icon
          const sampleQuestion = mode.questions[0]

          return (
            <GlassCard key={mode.id} hover padding="lg" className="flex flex-col justify-between gap-5">
              <div>
                <div className="flex items-start justify-between gap-3">
                  <div
                    className={`flex h-12 w-12 items-center justify-center rounded-xl border bg-gradient-to-br ${meta.iconStyle}`}
                  >
                    <Icon className="h-6 w-6" />
                  </div>
                  <span className="rounded-full border border-white/[0.1] bg-white/[0.04] px-2.5 py-1 text-[11px] font-medium text-slate-300">
                    {mode.badge}
                  </span>
                </div>

                <h3 className="mt-4 font-heading text-xl font-bold text-white">{mode.title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-400">{mode.description}</p>

                <div className="mt-4 flex flex-wrap items-center gap-2.5 text-xs">
                  <span
                    className={`rounded-full border px-2.5 py-0.5 font-semibold ${difficultyColors[mode.difficulty]}`}
                  >
                    {mode.difficulty}
                  </span>
                  <span className="inline-flex items-center gap-1 rounded-full border border-white/[0.08] bg-white/[0.03] px-2.5 py-0.5 text-slate-300">
                    <Clock className="h-3 w-3 text-cyan-300" />
                    {mode.estimatedMinutes} min
                  </span>
                </div>

                <div className="mt-4 rounded-xl border border-white/[0.06] bg-[#0B1020]/60 p-3.5">
                  <p className="text-[10px] uppercase tracking-wider text-slate-500 font-semibold">
                    Sample prompt
                  </p>
                  <p className="mt-1 text-xs text-slate-200 leading-relaxed">“{sampleQuestion}”</p>
                </div>
              </div>

              <Link
                to={`/record?mode=${mode.id}&q=${encodeURIComponent(sampleQuestion)}`}
                className="btn-secondary w-full inline-flex items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold hover:border-cyan-400/35 hover:text-white"
              >
                Practice {mode.title.replace(' Practice', '')}
                <ArrowRight className="h-4 w-4" />
              </Link>
            </GlassCard>
          )
        })}
      </div>
    </div>
  )
}
