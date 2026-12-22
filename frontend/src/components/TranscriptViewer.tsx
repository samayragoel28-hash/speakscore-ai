import { useState } from 'react'
import { Clock, MessageSquareText, X } from 'lucide-react'
import type { TranscriptWord, WordStatus } from '../types/assessment'
import { GlassCard } from './GlassCard'

interface TranscriptViewerProps {
  words: TranscriptWord[]
}

const statusStyles: Record<WordStatus, string> = {
  good: 'text-emerald-200 hover:bg-emerald-500/20 border-transparent',
  unclear: 'text-amber-200 bg-amber-500/15 border-amber-400/35 hover:bg-amber-500/25',
  mispronounced: 'text-rose-200 bg-rose-500/15 border-rose-400/40 hover:bg-rose-500/25',
}

const statusBadge: Record<WordStatus, { label: string; className: string }> = {
  good: { label: 'Clear', className: 'bg-emerald-500/15 text-emerald-300 border-emerald-400/30' },
  unclear: { label: 'Unclear / Watch', className: 'bg-amber-500/15 text-amber-300 border-amber-400/30' },
  mispronounced: { label: 'Pronunciation Tip', className: 'bg-rose-500/15 text-rose-300 border-rose-400/30' },
}

export function TranscriptViewer({ words }: TranscriptViewerProps) {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(() => {
    const firstIssue = words.findIndex((w) => w.status === 'mispronounced' || w.status === 'unclear')
    return firstIssue >= 0 ? firstIssue : null
  })
  const [filter, setFilter] = useState<'all' | WordStatus>('all')

  const counts = {
    good: words.filter((w) => w.status === 'good').length,
    unclear: words.filter((w) => w.status === 'unclear').length,
    mispronounced: words.filter((w) => w.status === 'mispronounced').length,
  }

  const activeWord = selectedIndex !== null ? words[selectedIndex] : null

  return (
    <GlassCard className="h-full flex flex-col">
      <div className="flex flex-wrap items-start justify-between gap-3 mb-4">
        <div>
          <h3 className="font-heading text-lg font-bold text-white flex items-center gap-2">
            <MessageSquareText className="h-5 w-5 text-cyan-300" />
            Interactive Transcript
          </h3>
          <p className="text-xs text-slate-400 mt-1">
            Click any word to inspect its timing and acoustic feedback.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-1.5 text-[11px]">
          {(
            [
              { id: 'all', label: `All (${words.length})` },
              { id: 'good', label: `Good (${counts.good})` },
              { id: 'unclear', label: `Unclear (${counts.unclear})` },
              { id: 'mispronounced', label: `Mispronounced (${counts.mispronounced})` },
            ] as const
          ).map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setFilter(item.id)}
              className={`rounded-full px-2.5 py-1 border font-medium transition-colors cursor-pointer ${
                filter === item.id
                  ? 'border-violet-400/50 bg-violet-500/20 text-white'
                  : 'border-white/[0.08] bg-white/[0.03] text-slate-400 hover:text-slate-200'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>

      {/* Word flow */}
      <div className="rounded-xl border border-white/[0.06] bg-[#0B1020]/65 p-4 sm:p-5 leading-9 text-[15px]">
        <div className="flex flex-wrap gap-x-1 gap-y-2">
          {words.map((item, idx) => {
            const dimmed = filter !== 'all' && item.status !== filter
            const isSelected = selectedIndex === idx
            return (
              <button
                key={`${item.word}-${idx}`}
                type="button"
                onClick={() => setSelectedIndex(idx)}
                className={`relative rounded-md border px-1.5 py-0.5 leading-snug transition-all cursor-pointer ${statusStyles[item.status]} ${
                  dimmed ? 'opacity-25' : 'opacity-100'
                } ${isSelected ? 'ring-2 ring-cyan-300/80 scale-[1.03]' : ''}`}
              >
                {item.word}
              </button>
            )
          })}
        </div>
      </div>

      {/* Legend */}
      <div className="mt-3 flex flex-wrap items-center gap-4 text-[11px] text-slate-400">
        <span className="inline-flex items-center gap-1.5">
          <span className="h-2 w-2 rounded-full bg-emerald-400" /> Good pronunciation
        </span>
        <span className="inline-flex items-center gap-1.5">
          <span className="h-2 w-2 rounded-full bg-amber-400" /> Unclear / filler / grammar cue
        </span>
        <span className="inline-flex items-center gap-1.5">
          <span className="h-2 w-2 rounded-full bg-rose-400" /> Mispronounced syllable
        </span>
      </div>

      {/* Selected word tooltip card */}
      {activeWord ? (
        <div className="mt-4 rounded-xl border border-white/[0.1] bg-gradient-to-br from-violet-500/10 to-cyan-400/5 p-4 relative">
          <button
            type="button"
            onClick={() => setSelectedIndex(null)}
            aria-label="Close word feedback"
            className="absolute top-3 right-3 text-slate-400 hover:text-white cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>

          <div className="flex flex-wrap items-center gap-2.5 pr-6">
            <span className="font-heading text-base font-bold text-white">“{activeWord.word}”</span>
            <span
              className={`rounded-full border px-2 py-0.5 text-[10px] font-semibold ${statusBadge[activeWord.status].className}`}
            >
              {statusBadge[activeWord.status].label}
            </span>
            <span className="inline-flex items-center gap-1 text-[11px] text-slate-400">
              <Clock className="h-3 w-3" />
              {activeWord.start.toFixed(2)}s – {activeWord.end.toFixed(2)}s
            </span>
          </div>

          <p className="mt-2 text-xs text-slate-200">
            {activeWord.feedback ??
              'Sounded natural and intelligible in context with clear vowel length.'}
          </p>
          {activeWord.tip && (
            <p className="mt-1.5 text-xs text-cyan-200">
              <span className="font-semibold">Tip:</span> {activeWord.tip}
            </p>
          )}
        </div>
      ) : (
        <div className="mt-4 rounded-xl border border-dashed border-white/[0.1] p-3.5 text-center text-xs text-slate-400">
          Select any highlighted word above to see specific feedback.
        </div>
      )}
    </GlassCard>
  )
}
