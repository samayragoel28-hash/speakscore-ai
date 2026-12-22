import { useState } from 'react'
import { Globe2, ShieldCheck, Volume2 } from 'lucide-react'
import type { AccentTarget } from '../types/assessment'
import { GlassCard } from './GlassCard'

interface PronunciationPanelProps {
  score: number
  initialAccent?: AccentTarget
}

const accentGuidance: Record<AccentTarget, { headline: string; note: string; focus: string }> = {
  Neutral: {
    headline: 'International Intelligibility Target',
    note: 'Evaluates how effortlessly global listeners understand your words regardless of regional accent.',
    focus: 'Prioritize primary word stress ("EYE-suh-lay-tid") and crisp final consonants (-ed, -s).',
  },
  American: {
    headline: 'General American Reference (Optional)',
    note: 'Highlights optional rhotic /r/ and tapped /t/ patterns to match US broadcast speech if you choose.',
    focus: 'Practice soft flap-t in "isolated" and clear /r/ color in "better" and "world".',
  },
  British: {
    headline: 'Standard British Reference (Optional)',
    note: 'Highlights optional non-rhotic vowels and crisp /t/ releases for UK-style delivery if you choose.',
    focus: 'Practice crisp aspirated /t/ in "connected" and clear long vowel in "specifically".',
  },
}

const accents: AccentTarget[] = ['Neutral', 'American', 'British']

export function PronunciationPanel({ score, initialAccent = 'Neutral' }: PronunciationPanelProps) {
  const [accent, setAccent] = useState<AccentTarget>(initialAccent)
  const intelligibility = Math.min(98, Math.max(60, score + 7))
  const guide = accentGuidance[accent]

  return (
    <GlassCard className="flex flex-col justify-between gap-5">
      <div>
        <div className="flex items-start justify-between gap-3">
          <div>
            <h3 className="font-heading text-lg font-bold text-white flex items-center gap-2">
              <Volume2 className="h-5 w-5 text-violet-300" />
              Pronunciation &amp; Intelligibility
            </h3>
            <p className="text-xs text-slate-400 mt-1">
              Measured for listener clarity, rhythm, and syllable stress.
            </p>
          </div>
          <span className="shrink-0 whitespace-nowrap rounded-full border border-emerald-400/25 bg-emerald-500/10 px-2.5 py-1 text-xs font-semibold text-emerald-300">
            {intelligibility}% clear
          </span>
        </div>

        {/* Intelligibility meter */}
        <div className="mt-5">
          <div className="flex items-center justify-between text-xs mb-2">
            <span className="font-medium text-slate-300">Intelligibility Meter</span>
            <span className="text-cyan-200 font-semibold">
              {intelligibility >= 82 ? 'Effortless to follow' : intelligibility >= 74 ? 'Mostly clear' : 'Developing clarity'}
            </span>
          </div>
          <div className="h-3 w-full rounded-full bg-white/[0.08] overflow-hidden p-0.5">
            <div
              className="h-full rounded-full bg-gradient-to-r from-violet-500 via-indigo-400 to-cyan-300 transition-all duration-700"
              style={{ width: `${intelligibility}%` }}
            />
          </div>
          <div className="mt-1.5 flex justify-between text-[10px] text-slate-500">
            <span>Needs replay</span>
            <span>Understandable</span>
            <span>Crystal clear</span>
          </div>
        </div>

        {/* Accent Target Toggle */}
        <div className="mt-6">
          <div className="flex items-center gap-1.5 text-xs font-medium text-slate-300 mb-2.5">
            <Globe2 className="h-3.5 w-3.5 text-cyan-300" />
            Accent target (optional)
          </div>
          <div className="grid grid-cols-3 gap-1.5 rounded-xl bg-[#0B1020]/75 border border-white/[0.08] p-1">
            {accents.map((item) => (
              <button
                key={item}
                type="button"
                onClick={() => setAccent(item)}
                className={`rounded-lg py-2 text-xs font-semibold transition-all cursor-pointer ${
                  accent === item
                    ? 'bg-gradient-to-r from-violet-500/30 to-cyan-400/20 text-white border border-violet-400/35 shadow-sm'
                    : 'text-slate-400 hover:text-slate-200 border border-transparent'
                }`}
              >
                {item}
              </button>
            ))}
          </div>

          <div className="mt-3.5 rounded-xl border border-white/[0.06] bg-white/[0.025] p-3.5">
            <p className="text-xs font-semibold text-white">{guide.headline}</p>
            <p className="mt-1 text-xs text-slate-400 leading-relaxed">{guide.note}</p>
            <p className="mt-2 text-xs text-cyan-200">{guide.focus}</p>
          </div>
        </div>
      </div>

      {/* Accent fairness callout */}
      <div className="flex items-start gap-2.5 rounded-xl border border-emerald-400/20 bg-emerald-500/[0.08] p-3.5">
        <ShieldCheck className="h-4.5 w-4.5 text-emerald-300 shrink-0 mt-0.5" />
        <p className="text-xs leading-relaxed text-emerald-100">
          <span className="font-semibold">Fair to every accent:</span> Accent differences are not errors.
          Your score only reflects how clearly a global listener can understand your message.
        </p>
      </div>
    </GlassCard>
  )
}
