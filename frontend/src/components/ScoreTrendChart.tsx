import { useState } from 'react'
import {
  CartesianGrid,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'
import type { Assessment } from '../types/assessment'

interface ScoreTrendChartProps {
  assessments: Assessment[]
}

const seriesConfig = [
  { key: 'overall', label: 'Overall', color: '#8B5CF6' },
  { key: 'fluency', label: 'Fluency', color: '#22D3EE' },
  { key: 'vocabulary', label: 'Vocabulary', color: '#34D399' },
  { key: 'grammar', label: 'Grammar', color: '#FBBF24' },
  { key: 'pronunciation', label: 'Pronunciation', color: '#F472B6' },
] as const

type SeriesKey = (typeof seriesConfig)[number]['key']

export function ScoreTrendChart({ assessments }: ScoreTrendChartProps) {
  const [visible, setVisible] = useState<Record<SeriesKey, boolean>>({
    overall: true,
    fluency: true,
    vocabulary: false,
    grammar: false,
    pronunciation: false,
  })

  const chartData = [...assessments]
    .sort((a, b) => new Date(a.created_at).getTime() - new Date(b.created_at).getTime())
    .map((item) => ({
      date: new Date(item.created_at).toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
      overall: item.scores.overall,
      fluency: item.scores.fluency,
      vocabulary: item.scores.vocabulary,
      grammar: item.scores.grammar,
      pronunciation: item.scores.pronunciation,
    }))

  const toggleSeries = (key: SeriesKey) => {
    setVisible((prev) => {
      const next = { ...prev, [key]: !prev[key] }
      const anyActive = Object.values(next).some(Boolean)
      return anyActive ? next : prev
    })
  }

  return (
    <div>
      <div className="flex flex-wrap gap-2 mb-4">
        {seriesConfig.map(({ key, label, color }) => {
          const active = visible[key]
          return (
            <button
              key={key}
              type="button"
              onClick={() => toggleSeries(key)}
              className={`inline-flex items-center gap-2 rounded-full border px-3 py-1 text-xs font-medium transition-all cursor-pointer ${
                active
                  ? 'border-white/20 bg-white/[0.08] text-white'
                  : 'border-white/[0.06] bg-transparent text-slate-500 hover:text-slate-300'
              }`}
            >
              <span
                className="h-2 w-2 rounded-full transition-opacity"
                style={{ backgroundColor: color, opacity: active ? 1 : 0.3 }}
              />
              {label}
            </button>
          )
        })}
      </div>

      <div className="h-64 sm:h-72 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={chartData} margin={{ top: 8, right: 12, left: -18, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.06)" vertical={false} />
            <XAxis
              dataKey="date"
              tick={{ fill: '#94A3B8', fontSize: 11 }}
              axisLine={false}
              tickLine={false}
            />
            <YAxis
              domain={[45, 90]}
              tick={{ fill: '#64748B', fontSize: 11 }}
              axisLine={false}
              tickLine={false}
            />
            <Tooltip
              contentStyle={{
                backgroundColor: '#111832',
                borderColor: 'rgba(255,255,255,0.12)',
                borderRadius: '12px',
                color: '#F1F5F9',
                fontSize: '12px',
              }}
            />
            {seriesConfig.map(({ key, label, color }) =>
              visible[key] ? (
                <Line
                  key={key}
                  type="monotone"
                  dataKey={key}
                  name={label}
                  stroke={color}
                  strokeWidth={key === 'overall' ? 3 : 2}
                  dot={{ r: key === 'overall' ? 4 : 3, fill: color, strokeWidth: 0 }}
                  activeDot={{ r: 6, strokeWidth: 2, stroke: '#0B1020' }}
                />
              ) : null,
            )}
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  )
}
