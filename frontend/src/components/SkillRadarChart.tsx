import {
  PolarAngleAxis,
  PolarGrid,
  PolarRadiusAxis,
  Radar,
  RadarChart,
  ResponsiveContainer,
  Tooltip,
} from 'recharts'
import type { AssessmentScores } from '../types/assessment'

interface SkillRadarChartProps {
  scores: AssessmentScores
}

export function SkillRadarChart({ scores }: SkillRadarChartProps) {
  const data = [
    { skill: 'Fluency', score: scores.fluency, fullMark: 100 },
    { skill: 'Vocabulary', score: scores.vocabulary, fullMark: 100 },
    { skill: 'Grammar', score: scores.grammar, fullMark: 100 },
    { skill: 'Pronunciation', score: scores.pronunciation, fullMark: 100 },
  ]

  return (
    <div className="h-64 sm:h-72 w-full">
      <ResponsiveContainer width="100%" height="100%">
        <RadarChart data={data} cx="50%" cy="50%" outerRadius="74%">
          <defs>
            <linearGradient id="radarFill" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#8B5CF6" stopOpacity={0.55} />
              <stop offset="100%" stopColor="#22D3EE" stopOpacity={0.3} />
            </linearGradient>
          </defs>
          <PolarGrid stroke="rgba(255,255,255,0.1)" />
          <PolarAngleAxis
            dataKey="skill"
            tick={{ fill: '#CBD5E1', fontSize: 12, fontWeight: 600 }}
          />
          <PolarRadiusAxis
            angle={30}
            domain={[0, 100]}
            tick={{ fill: '#64748B', fontSize: 10 }}
            axisLine={false}
          />
          <Tooltip
            contentStyle={{
              backgroundColor: '#111832',
              borderColor: 'rgba(255,255,255,0.12)',
              borderRadius: '12px',
              color: '#F1F5F9',
              fontSize: '12px',
            }}
            formatter={(value) => [`${value ?? 0} / 100`, 'Score']}
          />
          <Radar
            name="Skill Score"
            dataKey="score"
            stroke="#22D3EE"
            strokeWidth={2}
            fill="url(#radarFill)"
          />
        </RadarChart>
      </ResponsiveContainer>
    </div>
  )
}
