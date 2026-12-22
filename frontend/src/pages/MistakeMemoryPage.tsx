import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import {
  ArrowRight,
  BookOpen,
  Minus,
  Sparkles,
  TrendingDown,
  TrendingUp,
} from 'lucide-react'
import { getMistakes } from '../api/client'
import { GlassCard } from '../components/GlassCard'
import { MistakePracticeModal } from '../components/MistakePracticeModal'
import type { MistakeCategorySummary } from '../types/assessment'

const trendMeta = {
  improving: {
    icon: TrendingDown,
    label: 'Improving',
    className: 'bg-emerald-500/12 text-emerald-300 border-emerald-400/25',
  },
  worsening: {
    icon: TrendingUp,
    label: 'Needs focus',
    className: 'bg-rose-500/12 text-rose-300 border-rose-400/25',
  },
  steady: {
    icon: Minus,
    label: 'Steady',
    className: 'bg-amber-500/12 text-amber-300 border-amber-400/25',
  },
}

export function MistakeMemoryPage() {
  const [categories, setCategories] = useState<MistakeCategorySummary[]>([])
  const [activeCategory, setActiveCategory] = useState<MistakeCategorySummary | null>(null)

  useEffect(() => {
    getMistakes().then(setCategories)
  }, [])

  const totalErrors = categories.reduce((sum, c) => sum + c.count, 0)

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-cyan-300 uppercase tracking-wider">
            <BookOpen className="h-3.5 w-3.5" />
            Adaptive Recall
          </div>
          <h1 className="mt-1.5 font-heading text-3xl sm:text-4xl font-extrabold tracking-tight text-white">
            Mistake Memory
          </h1>
          <p className="mt-1.5 text-sm text-slate-400 max-w-2xl">
            Every recurring error is remembered across your speaking sessions so you can turn
            your weak spots into automatic habits.
          </p>
        </div>
        <div className="rounded-xl border border-white/[0.08] bg-[#111832] px-4 py-2.5 text-xs text-slate-300">
          Tracking <span className="font-bold text-white">{totalErrors}</span> occurrences across{' '}
          <span className="font-bold text-white">{categories.length}</span> categories
        </div>
      </div>

      {/* Category Cards Grid */}
      <div className="grid md:grid-cols-2 gap-5">
        {categories.map((cat) => {
          const meta = trendMeta[cat.trend]
          const TrendIcon = meta.icon

          return (
            <GlassCard key={cat.category} hover padding="lg" className="flex flex-col justify-between gap-5">
              <div>
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <h2 className="font-heading text-xl font-bold text-white">{cat.category}</h2>
                    <p className="mt-1 text-xs text-slate-400 leading-relaxed">{cat.summary}</p>
                  </div>
                  <div className="text-right shrink-0">
                    <p className="font-heading text-3xl font-extrabold text-white leading-none">
                      {cat.count}
                    </p>
                    <p className="text-[10px] uppercase tracking-wider text-slate-500 mt-1">times</p>
                  </div>
                </div>

                <div className="mt-3 flex items-center gap-2">
                  <span
                    className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-[11px] font-semibold ${meta.className}`}
                  >
                    <TrendIcon className="h-3.5 w-3.5" />
                    {meta.label}
                  </span>
                  {cat.delta !== 0 && (
                    <span className="text-[11px] text-slate-400">
                      {cat.delta > 0 ? `+${cat.delta}` : cat.delta} vs last week
                    </span>
                  )}
                </div>

                {/* Examples from past answers */}
                <div className="mt-4 space-y-2">
                  <p className="text-[10px] uppercase tracking-wider font-semibold text-slate-500">
                    From your past answers
                  </p>
                  {cat.examples.slice(0, 3).map((ex, i) => (
                    <div
                      key={`${ex.original}-${i}`}
                      className="rounded-xl border border-white/[0.06] bg-[#0B1020]/65 px-3.5 py-2.5 text-xs flex items-start justify-between gap-3"
                    >
                      <div className="flex flex-wrap items-center gap-1.5 min-w-0">
                        <span className="text-rose-200 line-through decoration-rose-400/70">
                          {ex.original}
                        </span>
                        <ArrowRight className="h-3 w-3 text-slate-600 shrink-0" />
                        <span className="text-emerald-200 font-medium">{ex.correction}</span>
                      </div>
                      <Link
                        to={`/results/${ex.sessionId}`}
                        className="text-[10px] text-slate-400 hover:text-cyan-300 shrink-0"
                      >
                        {ex.date}
                      </Link>
                    </div>
                  ))}
                </div>
              </div>

              <button
                type="button"
                onClick={() => setActiveCategory(cat)}
                className="btn-primary w-full inline-flex items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-sm cursor-pointer"
              >
                <Sparkles className="h-4 w-4" />
                Practice this ({cat.exercises.length} quick{' '}
                {cat.exercises.length === 1 ? 'blank' : 'blanks'})
              </button>
            </GlassCard>
          )
        })}
      </div>

      {activeCategory && (
        <MistakePracticeModal
          category={activeCategory}
          onClose={() => setActiveCategory(null)}
        />
      )}
    </div>
  )
}
