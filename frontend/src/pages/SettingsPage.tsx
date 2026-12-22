import { useEffect, useState } from 'react'
import { Bell, CheckCircle2, Globe2, Save, ShieldCheck, Target, User } from 'lucide-react'
import { getSettings, updateSettings } from '../api/client'
import { GlassCard } from '../components/GlassCard'
import type { AccentTarget, GoalType, UserSettings } from '../types/assessment'

const goals: { id: GoalType; title: string; desc: string }[] = [
  { id: 'IELTS', title: 'IELTS', desc: 'Academic & General Speaking preparation' },
  { id: 'Interview', title: 'Interview', desc: 'Job interviews & STAR storytelling' },
  { id: 'Daily', title: 'Daily', desc: 'Natural conversation & filler reduction' },
]

const accents: AccentTarget[] = ['Neutral', 'American', 'British']

export function SettingsPage() {
  const [settings, setSettings] = useState<UserSettings>({
    name: 'Alex Rivera',
    goal: 'IELTS',
    targetScore: 78,
    accentTarget: 'Neutral',
    reminderTime: '19:30',
    reminderEnabled: true,
  })
  const [saving, setSaving] = useState(false)
  const [savedToast, setSavedToast] = useState(false)

  useEffect(() => {
    getSettings().then(setSettings)
  }, [])

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault()
    setSaving(true)
    await updateSettings(settings)
    setSaving(false)
    setSavedToast(true)
    window.setTimeout(() => setSavedToast(false), 2600)
  }

  return (
    <form onSubmit={handleSave} className="max-w-3xl space-y-6">
      <div>
        <h1 className="font-heading text-3xl sm:text-4xl font-extrabold tracking-tight text-white">
          Settings &amp; Profile
        </h1>
        <p className="mt-1.5 text-sm text-slate-400">
          Customize your coaching goal, target score, accent preference, and daily reminder.
        </p>
      </div>

      {/* Profile */}
      <GlassCard padding="lg">
        <div className="flex items-center gap-2 text-sm font-bold text-white mb-4">
          <User className="h-4.5 w-4.5 text-cyan-300" />
          Learner Profile
        </div>
        <div className="flex flex-col sm:flex-row sm:items-center gap-4">
          <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-violet-500 to-cyan-400 font-heading text-xl font-extrabold text-white shadow-[0_0_24px_-6px_rgba(139,92,246,0.6)]">
            {settings.name
              .split(' ')
              .map((n) => n[0])
              .join('')
              .slice(0, 2)
              .toUpperCase()}
          </div>
          <div className="flex-1">
            <label htmlFor="learner-name" className="block text-xs font-medium text-slate-400 mb-1.5">
              Display name
            </label>
            <input
              id="learner-name"
              type="text"
              value={settings.name}
              onChange={(e) => setSettings((s) => ({ ...s, name: e.target.value }))}
              className="w-full rounded-xl border border-white/[0.1] bg-[#0B1020]/75 px-4 py-2.5 text-sm text-white placeholder-slate-500 focus:border-cyan-400 focus:outline-none"
            />
          </div>
        </div>
      </GlassCard>

      {/* Target Goal & Score */}
      <GlassCard padding="lg" className="space-y-6">
        <div>
          <div className="flex items-center gap-2 text-sm font-bold text-white mb-3">
            <Target className="h-4.5 w-4.5 text-violet-300" />
            Target Goal
          </div>
          <div className="grid sm:grid-cols-3 gap-3">
            {goals.map((g) => {
              const selected = settings.goal === g.id
              return (
                <button
                  key={g.id}
                  type="button"
                  onClick={() => setSettings((s) => ({ ...s, goal: g.id }))}
                  className={`rounded-xl border p-4 text-left transition-all cursor-pointer ${
                    selected
                      ? 'border-violet-400/50 bg-gradient-to-br from-violet-500/20 to-cyan-400/10 text-white'
                      : 'border-white/[0.08] bg-[#0B1020]/60 text-slate-300 hover:border-white/20'
                  }`}
                >
                  <p className="font-heading text-sm font-bold">{g.title}</p>
                  <p className="mt-1 text-[11px] text-slate-400 leading-relaxed">{g.desc}</p>
                </button>
              )
            })}
          </div>
        </div>

        <div>
          <div className="flex items-center justify-between mb-2">
            <label htmlFor="target-score" className="text-sm font-bold text-white">
              Target practice score
            </label>
            <span className="rounded-full bg-cyan-500/15 border border-cyan-400/30 px-3 py-0.5 font-heading text-sm font-bold text-cyan-200">
              {settings.targetScore} / 100
            </span>
          </div>
          <input
            id="target-score"
            type="range"
            min={50}
            max={95}
            step={1}
            value={settings.targetScore}
            onChange={(e) => setSettings((s) => ({ ...s, targetScore: Number(e.target.value) }))}
            className="w-full accent-violet-500 cursor-pointer"
          />
          <div className="mt-1 flex justify-between text-[10px] text-slate-500">
            <span>50 (Foundation)</span>
            <span>75 (Strong)</span>
            <span>95 (Mastery)</span>
          </div>
        </div>
      </GlassCard>

      {/* Accent Target Preference */}
      <GlassCard padding="lg">
        <div className="flex items-center gap-2 text-sm font-bold text-white mb-2">
          <Globe2 className="h-4.5 w-4.5 text-cyan-300" />
          Accent Target Preference (Optional)
        </div>
        <p className="text-xs text-slate-400 mb-4">
          Choose which reference style to show optional pronunciation notes for.
        </p>

        <div className="grid grid-cols-3 gap-2 rounded-xl bg-[#0B1020]/75 border border-white/[0.08] p-1">
          {accents.map((accent) => (
            <button
              key={accent}
              type="button"
              onClick={() => setSettings((s) => ({ ...s, accentTarget: accent }))}
              className={`rounded-lg py-2.5 text-xs font-semibold transition-all cursor-pointer ${
                settings.accentTarget === accent
                  ? 'bg-gradient-to-r from-violet-500/30 to-cyan-400/20 text-white border border-violet-400/35'
                  : 'text-slate-400 hover:text-slate-200 border border-transparent'
              }`}
            >
              {accent}
            </button>
          ))}
        </div>

        <div className="mt-4 flex items-start gap-2 rounded-xl border border-emerald-400/20 bg-emerald-500/[0.07] p-3 text-xs text-emerald-100">
          <ShieldCheck className="h-4 w-4 text-emerald-300 shrink-0 mt-0.5" />
          Accent differences are never counted as errors—only clarity and intelligibility affect your score.
        </div>
      </GlassCard>

      {/* Reminder Time */}
      <GlassCard padding="lg">
        <div className="flex items-center justify-between gap-4">
          <div className="flex items-center gap-2 text-sm font-bold text-white">
            <Bell className="h-4.5 w-4.5 text-amber-300" />
            Daily Practice Reminder
          </div>
          <button
            type="button"
            role="switch"
            aria-checked={settings.reminderEnabled}
            onClick={() => setSettings((s) => ({ ...s, reminderEnabled: !s.reminderEnabled }))}
            className={`relative h-6 w-11 rounded-full transition-colors cursor-pointer ${
              settings.reminderEnabled ? 'bg-gradient-to-r from-violet-500 to-cyan-400' : 'bg-white/15'
            }`}
          >
            <span
              className={`block h-4.5 w-4.5 rounded-full bg-white shadow transition-transform ${
                settings.reminderEnabled ? 'translate-x-5.5' : 'translate-x-1'
              }`}
            />
          </button>
        </div>

        <div className="mt-4 flex flex-col sm:flex-row sm:items-center gap-3">
          <label htmlFor="reminder-time" className="text-xs text-slate-400">
            Preferred time
          </label>
          <input
            id="reminder-time"
            type="time"
            disabled={!settings.reminderEnabled}
            value={settings.reminderTime}
            onChange={(e) => setSettings((s) => ({ ...s, reminderTime: e.target.value }))}
            className="rounded-xl border border-white/[0.1] bg-[#0B1020]/75 px-3.5 py-2 text-sm text-white disabled:opacity-40 focus:border-cyan-400 focus:outline-none"
          />
          <span className="text-xs text-slate-500">
            Short 3-minute sessions keep your streak alive.
          </span>
        </div>
      </GlassCard>

      {/* Save Action */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="text-xs">
          {savedToast && (
            <span className="inline-flex items-center gap-1.5 text-emerald-300 font-medium">
              <CheckCircle2 className="h-4 w-4" />
              Preferences saved locally
            </span>
          )}
        </div>
        <button
          type="submit"
          disabled={saving}
          className="btn-primary inline-flex items-center gap-2 rounded-xl px-6 py-3 text-sm cursor-pointer disabled:opacity-60"
        >
          <Save className="h-4 w-4" />
          {saving ? 'Saving...' : 'Save preferences'}
        </button>
      </div>
    </form>
  )
}
