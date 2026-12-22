import {
  DEFAULT_SETTINGS,
  MOCK_ASSESSMENTS,
  MOCK_MISTAKES,
  PRACTICE_MODES,
} from './mockData'
import type {
  Assessment,
  MistakeCategorySummary,
  PracticeMode,
  StartAssessmentPayload,
  UserSettings,
} from '../types/assessment'

/**
 * Toggle to false and point API_BASE_URL to your FastAPI server when ready.
 * Example FastAPI endpoints:
 *   GET  /api/assessments          -> getHistory()
 *   GET  /api/assessments/{id}     -> getAssessment(id)
 *   POST /api/assessments          -> startAssessment(payload)
 *   GET  /api/mistakes             -> getMistakes()
 *   GET  /api/settings             -> getSettings()
 *   PUT  /api/settings             -> updateSettings(settings)
 */
const API_BASE_URL = import.meta.env.VITE_API_URL ?? 'http://localhost:8000'
const STORAGE_SETTINGS_KEY = 'speakscore_settings_v1'
const STORAGE_HISTORY_KEY = 'speakscore_extra_assessments_v1'

const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms))

function loadStoredAssessments(): Assessment[] {
  try {
    const raw = localStorage.getItem(STORAGE_HISTORY_KEY)
    const extra: Assessment[] = raw ? JSON.parse(raw) : []
    return [...extra, ...MOCK_ASSESSMENTS].sort(
      (a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime(),
    )
  } catch {
    return [...MOCK_ASSESSMENTS].sort(
      (a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime(),
    )
  }
}

export async function getHistory(): Promise<Assessment[]> {
  // FastAPI swap: return fetch(`${API_BASE_URL}/api/assessments`).then(r => r.json())
  void API_BASE_URL
  await delay(140)
  return loadStoredAssessments()
}

export async function getAssessment(id?: number): Promise<Assessment> {
  // FastAPI swap: return fetch(`${API_BASE_URL}/api/assessments/${id}`).then(r => r.json())
  await delay(120)
  const all = loadStoredAssessments()
  if (id === undefined) {
    return all[0] ?? MOCK_ASSESSMENTS[0]
  }
  const found = all.find((item) => item.id === id)
  return found ?? MOCK_ASSESSMENTS[0]
}

export async function getMistakes(): Promise<MistakeCategorySummary[]> {
  // FastAPI swap: return fetch(`${API_BASE_URL}/api/mistakes`).then(r => r.json())
  await delay(130)
  return MOCK_MISTAKES
}

export async function getPracticeModes(): Promise<PracticeMode[]> {
  await delay(80)
  return PRACTICE_MODES
}

export async function startAssessment(payload: StartAssessmentPayload): Promise<Assessment> {
  // FastAPI swap:
  // const res = await fetch(`${API_BASE_URL}/api/assessments`, {
  //   method: 'POST',
  //   headers: { 'Content-Type': 'application/json' },
  //   body: JSON.stringify(payload),
  // })
  // return res.json()
  await delay(200)

  const all = loadStoredAssessments()
  const nextId = Math.max(...all.map((a) => a.id), 1) + 1
  const duration = Math.max(25, payload.duration_seconds || 58)

  // Return a realistic new assessment preserving the exact JSON shape.
  const base = MOCK_ASSESSMENTS[0]
  const newAssessment: Assessment = {
    ...base,
    id: nextId,
    created_at: new Date().toISOString(),
    question: payload.question,
    duration_seconds: duration,
    scores: {
      overall: 74,
      fluency: 72,
      vocabulary: 76,
      grammar: 70,
      pronunciation: 78,
    },
    metrics: {
      wpm: 126,
      pause_count: 3,
      filler_count: 5,
      type_token_ratio: 0.63,
    },
    explanations: {
      ...base.explanations,
      fluency: [
        {
          signal: 'Speaking pace',
          value: '126 wpm',
          verdict: 'good',
          detail: 'Right in the middle of the comfortable 110–160 words/min zone.',
          confidence: 'high',
        },
        {
          signal: 'Long pauses (>1.2s)',
          value: '3 pauses',
          verdict: 'good',
          detail: 'Down from 4 pauses in your previous assessment.',
          confidence: 'high',
        },
        {
          signal: 'Filler words',
          value: '5 (um ×3, like ×2)',
          verdict: 'warning',
          detail: 'Good reduction! Keep replacing fillers with calm silent pauses.',
          confidence: 'high',
        },
      ],
    },
  }

  try {
    const raw = localStorage.getItem(STORAGE_HISTORY_KEY)
    const extra: Assessment[] = raw ? JSON.parse(raw) : []
    localStorage.setItem(STORAGE_HISTORY_KEY, JSON.stringify([newAssessment, ...extra]))
    window.dispatchEvent(new Event('speakscore:updated'))
  } catch {
    // Ignore storage quota errors in restricted browsers.
  }

  return newAssessment
}

export async function getSettings(): Promise<UserSettings> {
  await delay(60)
  try {
    const raw = localStorage.getItem(STORAGE_SETTINGS_KEY)
    if (raw) {
      return { ...DEFAULT_SETTINGS, ...JSON.parse(raw) }
    }
  } catch {
    // Fall back to defaults.
  }
  return DEFAULT_SETTINGS
}

export async function updateSettings(settings: UserSettings): Promise<UserSettings> {
  await delay(120)
  try {
    localStorage.setItem(STORAGE_SETTINGS_KEY, JSON.stringify(settings))
    window.dispatchEvent(new Event('speakscore:updated'))
  } catch {
    // Ignore storage errors.
  }
  return settings
}
