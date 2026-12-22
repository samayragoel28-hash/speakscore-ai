export type SkillKey = 'fluency' | 'vocabulary' | 'grammar' | 'pronunciation'

export type Verdict = 'good' | 'warning' | 'needs_work'

export type ConfidenceLevel = 'high' | 'medium' | 'low'

export type WordStatus = 'good' | 'unclear' | 'mispronounced'

export type AccentTarget = 'Neutral' | 'American' | 'British'

export type PracticeModeId = 'ielts' | 'interview' | 'daily' | 'pronunciation'

export type GoalType = 'IELTS' | 'Interview' | 'Daily'

export interface AssessmentScores {
  overall: number
  fluency: number
  vocabulary: number
  grammar: number
  pronunciation: number
}

export interface ExplanationSignal {
  signal: string
  value: string
  verdict: Verdict
  detail?: string
  confidence?: ConfidenceLevel
}

export interface AssessmentExplanations {
  fluency: ExplanationSignal[]
  vocabulary: ExplanationSignal[]
  grammar: ExplanationSignal[]
  pronunciation: ExplanationSignal[]
}

export interface AssessmentMetrics {
  wpm: number
  pause_count: number
  filler_count: number
  type_token_ratio: number
}

export interface TranscriptWord {
  word: string
  start: number
  end: number
  status: WordStatus
  feedback?: string
  tip?: string
}

export interface GrammarMistake {
  original: string
  correction: string
  category: 'Preposition' | 'Tense' | 'Agreement' | 'Article' | 'Word Form' | 'Collocation'
  explanation: string
  context?: string
}

/**
 * Exact API JSON shape returned by the FastAPI backend.
 * Keep field names identical when swapping mockData for fetch() calls.
 */
export interface Assessment {
  id: number
  created_at: string
  question: string
  duration_seconds: number
  scores: AssessmentScores
  explanations: AssessmentExplanations
  metrics: AssessmentMetrics
  transcript_words: TranscriptWord[]
  grammar_mistakes: GrammarMistake[]
  next_practice: string[]
}

export interface PracticeMode {
  id: PracticeModeId
  title: string
  description: string
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced'
  estimatedMinutes: number
  badge: string
  questions: string[]
}

export interface MistakeExample {
  original: string
  correction: string
  sessionId: number
  date: string
}

export interface MistakeExercise {
  prompt: string
  answer: string
  options: string[]
  hint: string
}

export interface MistakeCategorySummary {
  category: GrammarMistake['category']
  count: number
  trend: 'improving' | 'worsening' | 'steady'
  delta: number
  summary: string
  examples: MistakeExample[]
  exercises: MistakeExercise[]
}

export interface StartAssessmentPayload {
  mode: PracticeModeId
  question: string
  duration_seconds: number
}

export interface UserSettings {
  name: string
  goal: GoalType
  targetScore: number
  accentTarget: AccentTarget
  reminderTime: string
  reminderEnabled: boolean
}
