import { ArrowRight, CheckCircle2, FileWarning } from 'lucide-react'
import type { GrammarMistake } from '../types/assessment'
import { GlassCard } from './GlassCard'

interface GrammarMistakesListProps {
  mistakes: GrammarMistake[]
}

const categoryColors: Record<GrammarMistake['category'], string> = {
  Preposition: 'bg-violet-500/15 text-violet-200 border-violet-400/30',
  Tense: 'bg-cyan-500/15 text-cyan-200 border-cyan-400/30',
  Agreement: 'bg-amber-500/15 text-amber-200 border-amber-400/30',
  Article: 'bg-emerald-500/15 text-emerald-200 border-emerald-400/30',
  'Word Form': 'bg-pink-500/15 text-pink-200 border-pink-400/30',
  Collocation: 'bg-indigo-500/15 text-indigo-200 border-indigo-400/30',
}

export function GrammarMistakesList({ mistakes }: GrammarMistakesListProps) {
  return (
    <GlassCard>
      <div className="flex items-center justify-between gap-2 mb-4">
        <div>
          <h3 className="font-heading text-lg font-bold text-white flex items-center gap-2">
            <FileWarning className="h-5 w-5 text-amber-300" />
            Grammar Review
          </h3>
          <p className="text-xs text-slate-400 mt-1">
            {mistakes.length === 0
              ? 'No major grammar errors detected in this response.'
              : `${mistakes.length} actionable improvement${mistakes.length === 1 ? '' : 's'} found`}
          </p>
        </div>
      </div>

      {mistakes.length === 0 ? (
        <div className="flex items-center gap-3 rounded-xl border border-emerald-400/20 bg-emerald-500/10 p-4 text-sm text-emerald-200">
          <CheckCircle2 className="h-5 w-5 shrink-0" />
          Great grammatical control throughout this answer.
        </div>
      ) : (
        <div className="space-y-3.5">
          {mistakes.map((mistake, idx) => (
            <div
              key={`${mistake.original}-${idx}`}
              className="rounded-xl border border-white/[0.08] bg-[#0B1020]/65 p-4 transition-colors hover:border-white/[0.15]"
            >
              <div className="flex flex-wrap items-center justify-between gap-2 mb-2.5">
                <span
                  className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-[11px] font-semibold ${categoryColors[mistake.category]}`}
                >
                  {mistake.category}
                </span>
                <span className="text-[11px] text-slate-500">Issue #{idx + 1}</span>
              </div>

              <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-3 text-sm">
                <span className="inline-block rounded-lg bg-rose-500/12 border border-rose-400/25 px-2.5 py-1 text-rose-200 line-through decoration-rose-400/70">
                  {mistake.original}
                </span>
                <ArrowRight className="h-4 w-4 text-slate-500 shrink-0 hidden sm:block" />
                <span className="inline-block rounded-lg bg-emerald-500/12 border border-emerald-400/25 px-2.5 py-1 text-emerald-200 font-medium">
                  {mistake.correction}
                </span>
              </div>

              <p className="mt-2.5 text-xs leading-relaxed text-slate-300">
                {mistake.explanation}
              </p>
            </div>
          ))}
        </div>
      )}
    </GlassCard>
  )
}
