import type { LucideIcon } from 'lucide-react'
import { useCountUp } from '../hooks/useCountUp'
import { GlassCard } from './GlassCard'

interface StatCardProps {
  label: string
  value: number
  suffix?: string
  hint?: string
  icon: LucideIcon
  tone?: 'violet' | 'cyan' | 'emerald' | 'amber'
}

const iconStyles = {
  violet: 'from-violet-500/25 to-indigo-500/15 text-violet-300 border-violet-400/25',
  cyan: 'from-cyan-500/25 to-blue-500/15 text-cyan-300 border-cyan-400/25',
  emerald: 'from-emerald-500/25 to-teal-500/15 text-emerald-300 border-emerald-400/25',
  amber: 'from-amber-500/25 to-orange-500/15 text-amber-300 border-amber-400/25',
}

export function StatCard({
  label,
  value,
  suffix = '',
  hint,
  icon: Icon,
  tone = 'violet',
}: StatCardProps) {
  const animated = useCountUp(value, 850)

  return (
    <GlassCard hover padding="md">
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-xs font-medium text-slate-400">{label}</p>
          <p className="mt-2 font-heading text-3xl font-extrabold tracking-tight text-white">
            {animated}
            {suffix && <span className="text-lg font-semibold text-slate-400 ml-0.5">{suffix}</span>}
          </p>
          {hint && <p className="mt-1.5 text-[11px] font-medium text-emerald-300">{hint}</p>}
        </div>
        <div
          className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border bg-gradient-to-br ${iconStyles[tone]}`}
        >
          <Icon className="h-5 w-5" />
        </div>
      </div>
    </GlassCard>
  )
}
