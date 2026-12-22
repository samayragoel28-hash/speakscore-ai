import { useState } from 'react'
import { AlertTriangle, CheckCircle2, ChevronDown, Info, XCircle } from 'lucide-react'
import type { ExplanationSignal, Verdict } from '../types/assessment'

interface ExplainabilityPanelProps {
  skillLabel: string
  signals: ExplanationSignal[]
  defaultOpen?: boolean
}

const verdictMeta: Record<Verdict, { icon: typeof CheckCircle2; color: string; bg: string; label: string }> = {
  good: {
    icon: CheckCircle2,
    color: 'text-emerald-300',
    bg: 'bg-emerald-500/10 border-emerald-400/20',
    label: 'Strong',
  },
  warning: {
    icon: AlertTriangle,
    color: 'text-amber-300',
    bg: 'bg-amber-500/10 border-amber-400/20',
    label: 'Watch',
  },
  needs_work: {
    icon: XCircle,
    color: 'text-rose-300',
    bg: 'bg-rose-500/10 border-rose-400/20',
    label: 'Focus',
  },
}

export function ExplainabilityPanel({
  skillLabel,
  signals,
  defaultOpen = false,
}: ExplainabilityPanelProps) {
  const [open, setOpen] = useState(defaultOpen)

  return (
    <div className="mt-4 w-full">
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-expanded={open}
        className="w-full flex items-center justify-between gap-2 rounded-xl border border-white/[0.08] bg-white/[0.03] px-3.5 py-2.5 text-xs font-medium text-slate-200 hover:bg-white/[0.06] hover:border-violet-400/30 transition-colors cursor-pointer"
      >
        <span className="inline-flex items-center gap-1.5">
          <Info className="h-3.5 w-3.5 text-cyan-300" />
          Why this score?
        </span>
        <ChevronDown
          className={`h-4 w-4 text-slate-400 transition-transform duration-200 ${open ? 'rotate-180' : ''}`}
        />
      </button>

      {open && (
        <div
          className="mt-2.5 space-y-2.5 rounded-xl border border-white/[0.07] bg-[#0B1020]/70 p-3 text-left"
          aria-label={`${skillLabel} score explanation`}
        >
          {signals.map((item, idx) => {
            const meta = verdictMeta[item.verdict]
            const Icon = meta.icon
            return (
              <div
                key={`${item.signal}-${idx}`}
                className="rounded-lg border border-white/[0.06] bg-white/[0.025] p-2.5"
              >
                <div className="flex items-start justify-between gap-2">
                  <div className="flex items-start gap-2 min-w-0">
                    <Icon className={`h-4 w-4 mt-0.5 shrink-0 ${meta.color}`} />
                    <div className="min-w-0">
                      <p className="text-xs font-semibold text-white">{item.signal}</p>
                      <p className="text-xs font-medium text-cyan-200 mt-0.5">{item.value}</p>
                    </div>
                  </div>
                  <span
                    className={`shrink-0 rounded-full border px-2 py-0.5 text-[10px] font-semibold ${meta.bg} ${meta.color}`}
                  >
                    {meta.label}
                  </span>
                </div>

                {item.detail && (
                  <p className="mt-1.5 pl-6 text-[11px] leading-relaxed text-slate-400">
                    {item.detail}
                  </p>
                )}

                {item.confidence && item.confidence !== 'high' && (
                  <div className="mt-2 pl-6">
                    <span className="inline-flex items-center gap-1 whitespace-nowrap rounded-full border border-amber-400/25 bg-amber-500/10 px-2 py-0.5 text-[10px] font-medium text-amber-200">
                      Confidence: {item.confidence}
                    </span>
                  </div>
                )}
              </div>
            )
          })}
        </div>
      )}
    </div>
  )
}
