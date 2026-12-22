import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import {
  ArrowRight,
  ArrowUpRight,
  Clock,
  Flame,
  Layers,
  Target,
  TrendingUp,
} from 'lucide-react'
import { getHistory, getMistakes } from '../api/client'
import { GlassCard } from '../components/GlassCard'
import { ScoreTrendChart } from '../components/ScoreTrendChart'
import { StatCard } from '../components/StatCard'
import type { Assessment, MistakeCategorySummary } from '../types/assessment'

export function DashboardPage() {
  const [history, setHistory] = useState<Assessment[]>([])
  const [mistakes, setMistakes] = useState<MistakeCategorySummary[]>([])

  useEffect(() => {
    Promise.all([getHistory(), getMistakes()]).then(([sessions, mistakeList]) => {
      setHistory(sessions)
      setMistakes(mistakeList)
    })
  }, [])

  if (history.length === 0) {
    return (
      <div className="space-y-6 animate-pulse">
        <div className="h-10 w-56 rounded-xl bg-white/[0.06]" />
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {[0, 1, 2, 3].map((i) => (
            <div key={i} className="h-28 rounded-2xl bg-white/[0.05]" />
          ))}
        </div>
        <div className="h-80 rounded-2xl bg-white/[0.05]" />
      </div>
    )
  }

  const orderedAsc = [...history].sort(
    (a, b) => new Date(a.created_at).getTime() - new Date(b.created_at).getTime(),
  )
  const firstSession = orderedAsc[0]
  const latestSession = orderedAsc[orderedAsc.length - 1]
  const overallDelta = latestSession.scores.overall - firstSession.scores.overall

  const avgScore = Math.round(
    history.reduce((sum, item) => sum + item.scores.overall, 0) / history.length,
  )
  const totalMinutes = Math.round(
    history.reduce((sum, item) => sum + item.duration_seconds, 0) / 60,
  )
  const maxMistakeCount = Math.max(...mistakes.map((m) => m.count), 1)

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <h1 className="font-heading text-3xl sm:text-4xl font-extrabold tracking-tight text-white">
            Progress Dashboard
          </h1>
          <p className="mt-1.5 text-sm text-slate-400">
            Track your speaking trajectory, streaks, and recurring language habits over time.
          </p>
        </div>
        <Link
          to="/record"
          className="btn-primary inline-flex items-center justify-center gap-2 rounded-xl px-5 py-2.5 text-sm"
        >
          New session
          <ArrowRight className="h-4 w-4" />
        </Link>
      </div>

      {/* Stat Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          label="Sessions completed"
          value={history.length}
          hint="All modes combined"
          icon={Layers}
          tone="violet"
        />
        <StatCard
          label="Average score"
          value={avgScore}
          suffix="/100"
          hint={`Latest: ${latestSession.scores.overall}/100`}
          icon={Target}
          tone="cyan"
        />
        <StatCard
          label="Day streak"
          value={6}
          suffix="days"
          hint="Personal best: 9 days"
          icon={Flame}
          tone="amber"
        />
        <StatCard
          label="Speaking minutes"
          value={totalMinutes}
          suffix="min"
          hint="Active recorded speech"
          icon={Clock}
          tone="emerald"
        />
      </div>

      {/* Score Over Time Chart */}
      <GlassCard padding="lg">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-4">
          <div>
            <h2 className="font-heading text-xl font-bold text-white">Score over time</h2>
            <p className="text-xs text-slate-400 mt-0.5">
              Toggle individual skills below to compare growth trends across sessions.
            </p>
          </div>
          <span className="inline-flex items-center gap-1 rounded-full border border-emerald-400/25 bg-emerald-500/10 px-3 py-1 text-xs font-semibold text-emerald-300">
            <TrendingUp className="h-3.5 w-3.5" />
            {overallDelta >= 0 ? `+${overallDelta}` : overallDelta} pts since session #1
          </span>
        </div>
        <ScoreTrendChart assessments={history} />
      </GlassCard>

      {/* Recurring Mistakes + Before vs After */}
      <div className="grid lg:grid-cols-12 gap-5">
        <GlassCard className="lg:col-span-6">
          <div className="flex items-center justify-between gap-2 mb-4">
            <div>
              <h2 className="font-heading text-lg font-bold text-white">Recurring mistakes</h2>
              <p className="text-xs text-slate-400 mt-0.5">
                Categories spotted most often across your past answers.
              </p>
            </div>
            <Link
              to="/mistakes"
              className="text-xs font-semibold text-cyan-300 hover:text-cyan-200 inline-flex items-center gap-1"
            >
              Drill all
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          <div className="space-y-4">
            {mistakes.slice(0, 4).map((item) => (
              <div key={item.category}>
                <div className="flex items-center justify-between text-xs mb-1.5">
                  <span className="font-semibold text-slate-100">{item.category}</span>
                  <span className="text-slate-400">
                    <span className="font-bold text-white">{item.count}</span> times
                  </span>
                </div>
                <div className="h-2.5 w-full rounded-full bg-white/[0.07] overflow-hidden">
                  <div
                    className={`h-full rounded-full transition-all duration-700 ${
                      item.count >= 7
                        ? 'bg-gradient-to-r from-rose-500 to-amber-400'
                        : item.count >= 5
                          ? 'bg-gradient-to-r from-violet-500 to-cyan-400'
                          : 'bg-gradient-to-r from-cyan-400 to-emerald-400'
                    }`}
                    style={{ width: `${Math.round((item.count / maxMistakeCount) * 100)}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </GlassCard>

        <GlassCard className="lg:col-span-6">
          <div className="mb-4">
            <h2 className="font-heading text-lg font-bold text-white">Before vs After</h2>
            <p className="text-xs text-slate-400 mt-0.5">
              First session ({new Date(firstSession.created_at).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}) compared to latest ({new Date(latestSession.created_at).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}).
            </p>
          </div>

          <div className="grid grid-cols-2 gap-3 mb-5">
            <div className="rounded-xl border border-white/[0.08] bg-[#0B1020]/65 p-4 text-center">
              <p className="text-[11px] uppercase tracking-wider text-slate-400 font-semibold">
                First Session
              </p>
              <p className="mt-1 font-heading text-3xl font-extrabold text-slate-200">
                {firstSession.scores.overall}
              </p>
              <p className="text-[11px] text-slate-500 mt-0.5">
                {firstSession.metrics.wpm} wpm • {firstSession.metrics.filler_count} fillers
              </p>
            </div>
            <div className="rounded-xl border border-emerald-400/25 bg-gradient-to-br from-emerald-500/12 to-cyan-500/10 p-4 text-center">
              <p className="text-[11px] uppercase tracking-wider text-emerald-300 font-semibold">
                Latest Session
              </p>
              <p className="mt-1 font-heading text-3xl font-extrabold text-white">
                {latestSession.scores.overall}
              </p>
              <p className="text-[11px] text-emerald-200/80 mt-0.5">
                {latestSession.metrics.wpm} wpm • {latestSession.metrics.filler_count} fillers
              </p>
            </div>
          </div>

          <div className="space-y-2.5 text-xs">
            {(
              [
                { label: 'Fluency', key: 'fluency' },
                { label: 'Vocabulary', key: 'vocabulary' },
                { label: 'Grammar', key: 'grammar' },
                { label: 'Pronunciation', key: 'pronunciation' },
              ] as const
            ).map(({ label, key }) => {
              const before = firstSession.scores[key]
              const after = latestSession.scores[key]
              const diff = after - before
              return (
                <div
                  key={key}
                  className="flex items-center justify-between rounded-lg border border-white/[0.06] bg-white/[0.025] px-3 py-2"
                >
                  <span className="text-slate-300 font-medium">{label}</span>
                  <div className="flex items-center gap-2">
                    <span className="text-slate-400">{before}</span>
                    <ArrowRight className="h-3 w-3 text-slate-600" />
                    <span className="font-bold text-white">{after}</span>
                    <span className="rounded-full bg-emerald-500/15 px-2 py-0.5 text-[10px] font-semibold text-emerald-300">
                      {diff >= 0 ? `+${diff}` : diff}
                    </span>
                  </div>
                </div>
              )
            })}
          </div>
        </GlassCard>
      </div>

      {/* Recent Sessions Table */}
      <GlassCard padding="none" className="overflow-hidden">
        <div className="p-5 sm:p-6 border-b border-white/[0.06] flex items-center justify-between gap-2">
          <div>
            <h2 className="font-heading text-lg font-bold text-white">Recent sessions</h2>
            <p className="text-xs text-slate-400 mt-0.5">
              Select any row to open its full explainable report.
            </p>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="border-b border-white/[0.06] text-[11px] uppercase tracking-wider text-slate-400">
                <th className="py-3 px-5 font-semibold">Date</th>
                <th className="py-3 px-5 font-semibold">Question</th>
                <th className="py-3 px-4 font-semibold">Duration</th>
                <th className="py-3 px-4 font-semibold">Overall</th>
                <th className="py-3 px-4 font-semibold hidden md:table-cell">Pace</th>
                <th className="py-3 px-5 font-semibold text-right">Report</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/[0.05]">
              {history.map((session) => (
                <tr
                  key={session.id}
                  className="hover:bg-white/[0.03] transition-colors"
                >
                  <td className="py-3.5 px-5 whitespace-nowrap text-xs text-slate-300">
                    {new Date(session.created_at).toLocaleDateString('en-US', {
                      month: 'short',
                      day: 'numeric',
                    })}
                  </td>
                  <td className="py-3.5 px-5 max-w-xs truncate text-xs sm:text-sm text-white font-medium">
                    {session.question}
                  </td>
                  <td className="py-3.5 px-4 whitespace-nowrap text-xs text-slate-400">
                    {session.duration_seconds}s
                  </td>
                  <td className="py-3.5 px-4 whitespace-nowrap">
                    <span
                      className={`inline-flex rounded-full px-2.5 py-0.5 text-xs font-bold ${
                        session.scores.overall >= 70
                          ? 'bg-emerald-500/15 text-emerald-300'
                          : session.scores.overall >= 62
                            ? 'bg-amber-500/15 text-amber-300'
                            : 'bg-rose-500/15 text-rose-300'
                      }`}
                    >
                      {session.scores.overall}
                    </span>
                  </td>
                  <td className="py-3.5 px-4 whitespace-nowrap text-xs text-slate-400 hidden md:table-cell">
                    {session.metrics.wpm} wpm
                  </td>
                  <td className="py-3.5 px-5 text-right whitespace-nowrap">
                    <Link
                      to={`/results/${session.id}`}
                      className="text-xs font-semibold text-cyan-300 hover:text-cyan-200 inline-flex items-center gap-1"
                    >
                      Open
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </GlassCard>
    </div>
  )
}
