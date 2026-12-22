import { useEffect, useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { CheckCircle2, Loader2, Sparkles } from 'lucide-react'
import { startAssessment } from '../api/client'
import { GlassCard } from '../components/GlassCard'
import { Waveform } from '../components/Waveform'
import type { PracticeModeId } from '../types/assessment'

const analysisSteps = [
  { label: 'Transcribing your speech', detail: 'Aligning word-level timestamps and pauses' },
  { label: 'Measuring pace and pauses', detail: 'Computing WPM, long silences, and filler rate' },
  { label: 'Checking grammar', detail: 'Detecting prepositions, tense shifts, and agreement' },
  { label: 'Scoring pronunciation', detail: 'Evaluating intelligibility and stress clarity' },
  { label: 'Building your report', detail: 'Preparing explainable evidence and practice tasks' },
]

interface LocationState {
  mode?: PracticeModeId
  question?: string
  duration_seconds?: number
}

export function AnalyzingPage() {
  const navigate = useNavigate()
  const location = useLocation()
  const state = (location.state as LocationState | null) ?? {}

  const [activeIndex, setActiveIndex] = useState(0)

  useEffect(() => {
    const timers: number[] = []

    analysisSteps.forEach((_, idx) => {
      if (idx > 0) {
        timers.push(
          window.setTimeout(() => {
            setActiveIndex(idx)
          }, idx * 720),
        )
      }
    })

    const finishTimer = window.setTimeout(async () => {
      setActiveIndex(analysisSteps.length)
      const created = await startAssessment({
        mode: state.mode ?? 'ielts',
        question:
          state.question ??
          'Do you think social media has made people more connected or more isolated?',
        duration_seconds: state.duration_seconds ?? 62,
      })
      navigate(`/results/${created.id}`, { replace: true })
    }, analysisSteps.length * 720 + 380)

    timers.push(finishTimer)

    return () => {
      timers.forEach((t) => window.clearTimeout(t))
    }
  }, [navigate, state.duration_seconds, state.mode, state.question])

  const progress = Math.min(100, Math.round(((activeIndex + 0.4) / analysisSteps.length) * 100))

  return (
    <div className="max-w-xl mx-auto py-8 sm:py-14">
      <GlassCard padding="lg" className="text-center border-white/12">
        <div className="inline-flex items-center gap-1.5 rounded-full border border-cyan-400/25 bg-cyan-500/10 px-3 py-1 text-xs font-semibold text-cyan-200">
          <Sparkles className="h-3.5 w-3.5" />
          SpeakScore AI Engine
        </div>

        <h1 className="mt-4 font-heading text-2xl sm:text-3xl font-extrabold text-white">
          Analyzing your response...
        </h1>
        <p className="mt-2 text-sm text-slate-400">
          Turning your audio into explainable scores and targeted practice drills.
        </p>

        <div className="mt-6 rounded-2xl border border-white/[0.06] bg-[#0B1020]/70 py-5 px-4">
          <Waveform bars={26} height={46} active />
        </div>

        {/* Progress bar */}
        <div className="mt-6">
          <div className="flex justify-between text-xs text-slate-400 mb-2">
            <span>Processing pipeline</span>
            <span className="font-semibold text-cyan-300">{activeIndex >= analysisSteps.length ? 100 : progress}%</span>
          </div>
          <div className="h-2 w-full rounded-full bg-white/10 overflow-hidden">
            <div
              className="h-full rounded-full bg-gradient-to-r from-violet-500 to-cyan-400 transition-all duration-500"
              style={{ width: `${activeIndex >= analysisSteps.length ? 100 : progress}%` }}
            />
          </div>
        </div>

        {/* Animated step list */}
        <div className="mt-6 space-y-2.5 text-left">
          {analysisSteps.map((step, idx) => {
            const done = idx < activeIndex
            const active = idx === activeIndex
            return (
              <div
                key={step.label}
                className={`flex items-start gap-3 rounded-xl border p-3.5 transition-all duration-300 ${
                  done
                    ? 'border-emerald-400/25 bg-emerald-500/[0.08]'
                    : active
                      ? 'border-cyan-400/35 bg-gradient-to-r from-violet-500/15 to-cyan-400/10'
                      : 'border-white/[0.05] bg-white/[0.02] opacity-50'
                }`}
              >
                <div className="mt-0.5 shrink-0">
                  {done ? (
                    <CheckCircle2 className="h-5 w-5 text-emerald-300" />
                  ) : active ? (
                    <Loader2 className="h-5 w-5 text-cyan-300 animate-spin" />
                  ) : (
                    <span className="block h-5 w-5 rounded-full border border-white/20" />
                  )}
                </div>
                <div>
                  <p className={`text-sm font-semibold ${done ? 'text-emerald-100' : active ? 'text-white' : 'text-slate-400'}`}>
                    {step.label}
                  </p>
                  <p className="text-xs text-slate-400 mt-0.5">{step.detail}</p>
                </div>
              </div>
            )
          })}
        </div>
      </GlassCard>
    </div>
  )
}
