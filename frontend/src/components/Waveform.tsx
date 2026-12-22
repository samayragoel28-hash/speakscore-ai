import type { CSSProperties } from 'react'

interface WaveformProps {
  bars?: number
  active?: boolean
  height?: number
  variant?: 'hero' | 'recording' | 'mic' | 'subtle'
  className?: string
}

export function Waveform({
  bars = 32,
  active = true,
  height = 64,
  variant = 'recording',
  className = '',
}: WaveformProps) {
  const items = Array.from({ length: bars }, (_, idx) => {
    const center = (bars - 1) / 2
    const dist = Math.abs(idx - center) / Math.max(center, 1)
    const envelope = Math.max(0.24, 1 - Math.pow(dist, 1.55))
    const harmonic = 0.72 + Math.sin(idx * 1.45) * 0.28
    const maxPx = Math.round(height * envelope * harmonic)
    const duration = (0.78 + ((idx * 17) % 10) * 0.09).toFixed(2)
    const delay = (-((idx * 0.13) % 1.4)).toFixed(2)
    return { idx, maxPx, duration, delay }
  })

  const barWidth = variant === 'hero' ? 'w-1.5 sm:w-2' : variant === 'subtle' ? 'w-1' : 'w-1.5'

  return (
    <div
      className={`flex items-center justify-center gap-1 sm:gap-1.5 ${className}`}
      style={{ height }}
      aria-hidden="true"
    >
      {items.map(({ idx, maxPx, duration, delay }) => {
        const style = {
          height: active ? `${Math.max(10, maxPx)}px` : '8px',
          '--wave-dur': `${duration}s`,
          '--wave-delay': `${delay}s`,
        } as CSSProperties

        return (
          <span
            key={idx}
            className={`${barWidth} rounded-full transition-[height,opacity] duration-300 ${
              active ? 'wave-bar opacity-95' : 'opacity-35'
            } ${
              variant === 'mic'
                ? 'bg-gradient-to-t from-emerald-500 to-cyan-300'
                : 'bg-gradient-to-t from-violet-500 via-indigo-400 to-cyan-300'
            }`}
            style={style}
          />
        )
      })}
    </div>
  )
}
