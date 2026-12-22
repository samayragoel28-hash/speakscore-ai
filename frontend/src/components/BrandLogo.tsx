import { Link } from 'react-router-dom'

interface BrandLogoProps {
  compact?: boolean
  to?: string
}

export function BrandLogo({ compact = false, to = '/' }: BrandLogoProps) {
  return (
    <Link to={to} className="inline-flex items-center gap-2.5 group focus:outline-none">
      <div className="relative flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-violet-500/25 via-indigo-500/20 to-cyan-400/25 border border-white/15 shadow-[0_0_20px_-6px_rgba(139,92,246,0.65)] transition-transform duration-200 group-hover:scale-105">
        <svg viewBox="0 0 28 28" className="h-5 w-5" fill="none" aria-hidden="true">
          <defs>
            <linearGradient id="ssLogoGrad" x1="0" y1="0" x2="28" y2="28" gradientUnits="userSpaceOnUse">
              <stop stopColor="#8B5CF6" />
              <stop offset="1" stopColor="#22D3EE" />
            </linearGradient>
          </defs>
          <rect x="4" y="10.5" width="3" height="7" rx="1.5" fill="url(#ssLogoGrad)" opacity="0.8" />
          <rect x="9.5" y="6" width="3" height="16" rx="1.5" fill="url(#ssLogoGrad)" />
          <rect x="15" y="8.5" width="3" height="11" rx="1.5" fill="url(#ssLogoGrad)" />
          <rect x="20.5" y="11" width="3" height="6" rx="1.5" fill="url(#ssLogoGrad)" opacity="0.8" />
        </svg>
      </div>
      {!compact && (
        <span className="font-heading text-lg font-bold tracking-tight text-white">
          SpeakScore <span className="text-gradient">AI</span>
        </span>
      )}
    </Link>
  )
}
