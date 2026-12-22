import { useEffect, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import {
  ArrowRight,
  Calendar,
  CheckSquare,
  Clock,
  Info,
  Mic,
  Sparkles,
} from 'lucide-react'
import { getAssessment, getHistory, getSettings } from '../api/client'
import { ExplainabilityPanel } from '../components/ExplainabilityPanel'
import { GlassCard } from '../components/GlassCard'
import { GrammarMistakesList } from '../components/GrammarMistakesList'
import { PronunciationPanel } from '../components/PronunciationPanel'
import { ScoreRing } from '../components/ScoreRing'
import { SkillRadarChart } from '../components/SkillRadarChart'
import { TranscriptViewer } from '../components/TranscriptViewer'
import type { AccentTarget, Assessment, SkillKey } from '../types/assessment'

const skillCards: { key: SkillKey; label: string; subtitle: string }[] = [
  { key: 'fluency', label: 'Fluency and Coherence', subtitle: 'Pace, pauses & linkers' },
  { key: 'vocabulary', label: 'Vocabulary', subtitle: 'Variety & precision' },
  { key: 'grammar', label: 'Grammar', subtitle: 'Accuracy & clause range' },
  { key: 'pronunciation', label: 'Pronunciation', subtitle: 'Intelligibility & stress' },
]

export function ResultsPage() {
  const { id } = useParams()
  const navigate = useNavigate()

  const [assessment, setAssessment] = useState<Assessment | null>(null)
  const [history, setHistory] = useState<Assessment[]>([])
  const [accentPref, setAccentPref] = useState<AccentTarget>('Neutral')
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    let active = true
    setLoading(true)
    const numericId = id ? Number(id) : undefined

    Promise.all([getAssessment(numericId), getHistory(), getSettings()]).then(
      ([current, all, settings]) => {
        if (!active) return
        setAssessment(current)
        setHistory(all)
        setAccentPref(settings.accentTarget)
        setLoading(false)
      },
    )

    return () => {
      active = false
    }
  }, [id])

  if (loading || !assessment) {
    return (
      <div className="space-y-6 animate-pulse">
        <div className="h-10 w-64 rounded-xl bg-white/[0.06]" />
        <div className="h-64 rounded-2xl bg-white/[0.05]" />
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {[0, 1, 2, 3].map((i) => (
            <div key={i} className="h-48 rounded-2xl bg-white/[0.05]" />
          ))}
        </div>
      </div>
    )
  }

  const nextTasks =
    assessment.next_practice.length >= 3
      ? assessment.next_practice.slice(0, 3)
      : [
          ...assessment.next_practice,
          'Record a 60-second summary focusing on calm pauses',
        ].slice(0, 3)

  const formattedDate = new Date(assessment.created_at).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  })

  return (
    <div className="space-y-6">
      {/* Header Row */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-2 text-xs">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-violet-400/30 bg-violet-500/12 px-3 py-1 font-semibold text-violet-200">
              <Info className="h-3.5 w-3.5" />
              IELTS-inspired practice score (not an official IELTS band)
            </span>
          </div>
          <h1 className="mt-3 font-heading text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
            Speaking Assessment Report
          </h1>
          <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-slate-400">
            <span className="inline-flex items-center gap-1">
              <Calendar className="h-3.5 w-3.5" /> {formattedDate}
            </span>
            <span className="inline-flex items-center gap-1">
              <Clock className="h-3.5 w-3.5" /> {assessment.duration_seconds}s spoken
            </span>
            <span>Session #{assessment.id}</span>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <select
            aria-label="Switch assessment session"
            value={assessment.id}
            onChange={(e) => navigate(`/results/${e.target.value}`)}
            className="rounded-xl border border-white/[0.12] bg-[#111832] px-3.5 py-2.5 text-xs font-medium text-slate-200 focus:border-cyan-400 focus:outline-none cursor-pointer"
          >
            {history.map((item) => (
              <option key={item.id} value={item.id}>
                Session #{item.id} • {item.scores.overall}/100 (
                {new Date(item.created_at).toLocaleDateString('en-US', {
                  month: 'short',
                  day: 'numeric',
                })}
                )
              </option>
            ))}
          </select>

          <Link
            to="/record"
            className="btn-primary inline-flex items-center gap-1.5 rounded-xl px-4 py-2.5 text-xs sm:text-sm"
          >
            <Mic className="h-4 w-4" />
            Practice again
          </Link>
        </div>
      </div>

      {/* Hero Overall Score Banner */}
      <GlassCard
        padding="lg"
        className="relative overflow-hidden border-white/12 bg-gradient-to-br from-[#151D3D]/90 via-[#111832]/90 to-[#0E1E38]/90"
      >
        <div className="absolute -right-24 -top-24 h-64 w-64 rounded-full bg-cyan-400/10 blur-3xl pointer-events-none" />
        <div className="absolute -left-24 -bottom-24 h-64 w-64 rounded-full bg-violet-500/15 blur-3xl pointer-events-none" />

        <div className="relative grid lg:grid-cols-12 gap-6 items-center">
          <div className="lg:col-span-4 flex flex-col items-center lg:border-r lg:border-white/[0.08] lg:pr-6">
            <ScoreRing
              score={assessment.scores.overall}
              size={168}
              strokeWidth={12}
              tone="accent"
            />
            <p className="mt-3 font-heading text-base font-bold text-white">Overall Speaking Score</p>
            <p className="text-xs text-slate-400 mt-0.5 text-center">
              Weighted across fluency, vocabulary, grammar &amp; pronunciation
            </p>
          </div>

          <div className="lg:col-span-8 space-y-5">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-wider text-cyan-300">
                Prompt answered
              </p>
              <p className="mt-1.5 font-heading text-lg sm:text-xl font-bold text-white leading-snug">
                “{assessment.question}”
              </p>
            </div>

            {/* Key measured metrics strip */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {[
                {
                  label: 'Speaking pace',
                  value: `${assessment.metrics.wpm} wpm`,
                  sub: 'Target 110–160',
                },
                {
                  label: 'Long pauses',
                  value: `${assessment.metrics.pause_count}`,
                  sub: 'Over 1.2 seconds',
                },
                {
                  label: 'Filler words',
                  value: `${assessment.metrics.filler_count}`,
                  sub: 'um, uh, like',
                },
                {
                  label: 'Vocab variety',
                  value: assessment.metrics.type_token_ratio.toFixed(2),
                  sub: 'Type-token ratio',
                },
              ].map((m) => (
                <div
                  key={m.label}
                  className="rounded-xl border border-white/[0.07] bg-[#0B1020]/60 p-3"
                >
                  <p className="text-[11px] text-slate-400">{m.label}</p>
                  <p className="mt-1 font-heading text-lg font-extrabold text-white">{m.value}</p>
                  <p className="text-[10px] text-slate-500 mt-0.5">{m.sub}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </GlassCard>

      {/* 4 Skill Score Rings with Expandable "Why this score?" Panels */}
      <div className="grid sm:grid-cols-2 xl:grid-cols-4 gap-4 items-start">
        {skillCards.map(({ key, label, subtitle }, idx) => (
          <GlassCard key={key} hover padding="md" className="flex flex-col items-center">
            <ScoreRing
              score={assessment.scores[key]}
              size={112}
              strokeWidth={9}
              label={label}
              subtitle={subtitle}
              tone="auto"
            />
            <ExplainabilityPanel
              skillLabel={label}
              signals={assessment.explanations[key] ?? []}
              defaultOpen={idx === 0}
            />
          </GlassCard>
        ))}
      </div>

      {/* Radar Chart + Your Next 3 Practice Tasks */}
      <div className="grid lg:grid-cols-12 gap-5">
        <GlassCard className="lg:col-span-6">
          <div className="mb-2">
            <h3 className="font-heading text-lg font-bold text-white">Skill Balance Radar</h3>
            <p className="text-xs text-slate-400 mt-0.5">
              Spot strengths and highest-leverage skills at a glance.
            </p>
          </div>
          <SkillRadarChart scores={assessment.scores} />
        </GlassCard>

        <GlassCard className="lg:col-span-6 flex flex-col justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 text-xs font-semibold text-cyan-300 uppercase tracking-wider">
              <Sparkles className="h-4 w-4" />
              Personalized plan
            </div>
            <h3 className="mt-1.5 font-heading text-lg font-bold text-white">
              Your next 3 practice tasks
            </h3>
            <p className="text-xs text-slate-400 mt-1">
              Completing these targeted drills usually unlocks the fastest score gain.
            </p>

            <div className="mt-4 space-y-3">
              {nextTasks.map((task, idx) => (
                <div
                  key={task}
                  className="flex items-start gap-3 rounded-xl border border-white/[0.08] bg-[#0B1020]/60 p-3.5"
                >
                  <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br from-violet-500/25 to-cyan-400/20 border border-white/10 font-heading text-xs font-bold text-white">
                    {idx + 1}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-slate-100 leading-snug">{task}</p>
                    <p className="mt-1 text-[11px] text-slate-500">Est. 3–5 min focused drill</p>
                  </div>
                  <CheckSquare className="h-4 w-4 text-slate-600 shrink-0 mt-1" />
                </div>
              ))}
            </div>
          </div>

          <div className="flex flex-wrap gap-3 pt-1">
            <Link
              to="/mistakes"
              className="btn-secondary flex-1 inline-flex items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-xs font-semibold"
            >
              Open Mistake Memory
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
            <Link
              to="/dashboard"
              className="btn-secondary flex-1 inline-flex items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-xs font-semibold"
            >
              View Progress Dashboard
            </Link>
          </div>
        </GlassCard>
      </div>

      {/* Transcript Card */}
      <TranscriptViewer words={assessment.transcript_words} />

      {/* Grammar Review + Pronunciation Panel */}
      <div className="grid lg:grid-cols-12 gap-5">
        <div className="lg:col-span-7">
          <GrammarMistakesList mistakes={assessment.grammar_mistakes} />
        </div>
        <div className="lg:col-span-5">
          <PronunciationPanel
            score={assessment.scores.pronunciation}
            initialAccent={accentPref}
          />
        </div>
      </div>
    </div>
  )
}
