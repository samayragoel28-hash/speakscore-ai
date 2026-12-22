import { useEffect, useState, type ReactNode } from 'react'
import { NavLink, useLocation } from 'react-router-dom'
import {
  Award,
  BookOpen,
  LayoutDashboard,
  Mic,
  Settings,
  Sparkles,
} from 'lucide-react'
import { getHistory, getSettings } from '../api/client'
import { BrandLogo } from './BrandLogo'

interface AppShellProps {
  children: ReactNode
}

const navItems = [
  { to: '/practice', label: 'Practice', icon: Sparkles },
  { to: '/record', label: 'Record', icon: Mic },
  { to: '/results/1', matchPrefix: '/results', label: 'Results', icon: Award },
  { to: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { to: '/mistakes', label: 'Mistakes', icon: BookOpen },
  { to: '/settings', label: 'Settings', icon: Settings },
]

function isNavActive(pathname: string, to: string, matchPrefix?: string) {
  if (matchPrefix) return pathname.startsWith(matchPrefix)
  return pathname === to || pathname.startsWith(`${to}/`)
}

export function AppShell({ children }: AppShellProps) {
  const { pathname } = useLocation()
  const [goalLabel, setGoalLabel] = useState('IELTS 78+')
  const [latestScore, setLatestScore] = useState(71)
  const [latestId, setLatestId] = useState(1)

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' })
  }, [pathname])

  useEffect(() => {
    const syncSidebar = () => {
      Promise.all([getSettings(), getHistory()]).then(([settings, history]) => {
        setGoalLabel(`${settings.goal} ${settings.targetScore}+`)
        if (history[0]) {
          setLatestScore(history[0].scores.overall)
          setLatestId(history[0].id)
        }
      })
    }

    syncSidebar()
    window.addEventListener('speakscore:updated', syncSidebar)
    return () => window.removeEventListener('speakscore:updated', syncSidebar)
  }, [])

  return (
    <div className="min-h-screen flex bg-[#0B1020] text-slate-100">
      {/* Desktop Left Sidebar */}
      <aside className="hidden lg:flex lg:w-64 lg:flex-col lg:fixed lg:inset-y-0 border-r border-white/[0.07] bg-[#0D1326]/85 backdrop-blur-xl z-30">
        <div className="px-6 py-6 border-b border-white/[0.06]">
          <BrandLogo />
        </div>

        <nav className="flex-1 px-3 py-5 space-y-1.5" aria-label="Primary navigation">
          {navItems.map(({ to, label, icon: Icon, matchPrefix }) => {
            const targetTo = matchPrefix === '/results' ? `/results/${latestId}` : to
            const active = isNavActive(pathname, targetTo, matchPrefix)
            return (
              <NavLink
                key={to}
                to={targetTo}
                className={`group flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-medium transition-all duration-180 ${
                  active
                    ? 'bg-gradient-to-r from-violet-500/20 to-cyan-400/12 text-white border border-violet-400/25 shadow-[0_0_24px_-12px_rgba(139,92,246,0.85)]'
                    : 'text-slate-400 hover:text-white hover:bg-white/[0.05] border border-transparent'
                }`}
              >
                <Icon
                  className={`h-4.5 w-4.5 transition-colors ${
                    active ? 'text-cyan-300' : 'text-slate-400 group-hover:text-slate-200'
                  }`}
                />
                <span>{label}</span>
                {active && (
                  <span className="ml-auto h-1.5 w-1.5 rounded-full bg-cyan-300 shadow-[0_0_8px_#22D3EE]" />
                )}
              </NavLink>
            )
          })}
        </nav>

        <div className="p-4 border-t border-white/[0.06]">
          <div className="rounded-xl bg-gradient-to-br from-violet-500/15 to-cyan-400/10 border border-white/[0.08] p-3.5">
            <p className="text-xs font-semibold text-white">Goal: {goalLabel}</p>
            <p className="mt-1 text-[11px] text-slate-400">
              Latest practice:{' '}
              <span className="text-emerald-300 font-semibold">{latestScore} / 100</span>
            </p>
            <div className="mt-2.5 h-1.5 w-full overflow-hidden rounded-full bg-white/10">
              <div
                className="h-full rounded-full bg-gradient-to-r from-violet-500 to-cyan-400 transition-all duration-500"
                style={{ width: `${Math.min(100, latestScore)}%` }}
              />
            </div>
          </div>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col lg:pl-64 min-w-0">
        {/* Mobile Top Bar */}
        <header className="lg:hidden sticky top-0 z-30 flex items-center justify-between px-4 py-3.5 bg-[#0B1020]/85 backdrop-blur-xl border-b border-white/[0.07]">
          <BrandLogo />
          <NavLink
            to="/record"
            className="btn-primary inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs"
          >
            <Mic className="h-3.5 w-3.5" />
            Practice
          </NavLink>
        </header>

        <main
          key={pathname}
          className="page-enter flex-1 w-full max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 pb-24 lg:pb-12"
        >
          {children}
        </main>
      </div>

      {/* Mobile Bottom Tab Bar */}
      <nav
        className="lg:hidden fixed bottom-0 inset-x-0 z-40 bg-[#0D1326]/92 backdrop-blur-xl border-t border-white/[0.08] px-1 py-1.5"
        aria-label="Mobile navigation"
      >
        <div className="grid grid-cols-6 gap-0.5">
          {navItems.map(({ to, label, icon: Icon, matchPrefix }) => {
            const targetTo = matchPrefix === '/results' ? `/results/${latestId}` : to
            const active = isNavActive(pathname, targetTo, matchPrefix)
            return (
              <NavLink
                key={to}
                to={targetTo}
                className={`flex flex-col items-center justify-center gap-1 rounded-xl py-1.5 text-[10px] font-medium transition-colors ${
                  active ? 'text-cyan-300 bg-white/[0.05]' : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                <Icon className={`h-4 w-4 ${active ? 'text-cyan-300' : 'text-slate-400'}`} />
                <span className="truncate">{label}</span>
              </NavLink>
            )
          })}
        </div>
      </nav>
    </div>
  )
}
