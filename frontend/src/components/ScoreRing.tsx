import { useId } from 'react'
import { useCountUp } from '../hooks/useCountUp'

interface ScoreRingProps {
  score: number
  size?: number
  strokeWidth?: number
  label?: string
  subtitle?: string
  tone?: 'accent' | 'auto' | 'success' | 'warning' | 'error'
}

function getStrokeTone(score: number, tone: ScoreRingProps['tone']) {
  if (tone && tone !== 'auto') return tone
  if (score >= 74) return 'success'
  if (score >= 64) return 'warning'
  return 'error'
}

const toneColors = {
  accent: { solid: '#8B5CF6', glow: 'ring-glow-accent', text: 'text-white' },
  success: { solid: '#34D399', glow: 'ring-glow-success', text: 'text-emerald-300' },
  warning: { solid: '#FBBF24', glow: 'ring-glow-warning', text: 'text-amber-300' },
  error: { solid: '#F87171', glow: 'ring-glow-error', text: 'text-rose-300' },
}

export function ScoreRing({
  score,
  size = 116,
  strokeWidth = 9,
  label,
  subtitle,
  tone = 'accent',
}: ScoreRingProps) {
  const gradId = useId().replace(/:/g, '')
  const animatedScore = useCountUp(score, 950)
  const clamped = Math.max(0, Math.min(100, animatedScore))

  const radius = (size - strokeWidth) / 2
  const circumference = 2 * Math.PI * radius
  const dashOffset = circumference - (clamped / 100) * circumference

  const resolvedTone = getStrokeTone(score, tone)
  const palette = toneColors[resolvedTone]

  return (
    <div className="flex flex-col items-center gap-2">
      <div
        className={`relative inline-flex items-center justify-center ${palette.glow}`}
        style={{ width: size, height: size }}
        role="img"
        aria-label={`${label ?? 'Score'}: ${score} out of 100`}
      >
        <svg width={size} height={size} className="-rotate-90">
          {resolvedTone === 'accent' && (
            <defs>
              <linearGradient id={gradId} x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#8B5CF6" />
                <stop offset="100%" stopColor="#22D3EE" />
              </linearGradient>
            </defs>
          )}
          <circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            fill="none"
            stroke="rgba(255,255,255,0.08)"
            strokeWidth={strokeWidth}
          />
          <circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            fill="none"
            stroke={resolvedTone === 'accent' ? `url(#${gradId})` : palette.solid}
            strokeWidth={strokeWidth}
            strokeLinecap="round"
            strokeDasharray={circumference}
            strokeDashoffset={dashOffset}
            style={{ transition: 'stroke-dashoffset 120ms linear' }}
          />
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span
            className={`font-heading font-extrabold leading-none tracking-tight ${
              size >= 150 ? 'text-4xl sm:text-5xl' : 'text-2xl'
            } text-white`}
          >
            {animatedScore}
          </span>
          <span className="mt-1 text-[11px] font-medium uppercase tracking-wider text-slate-400">
            / 100
          </span>
        </div>
      </div>

      {label && (
        <div className="text-center">
          <p className="font-heading text-sm font-semibold text-white">{label}</p>
          {subtitle && <p className="text-xs text-slate-400">{subtitle}</p>}
        </div>
      )}
    </div>
  )
}
