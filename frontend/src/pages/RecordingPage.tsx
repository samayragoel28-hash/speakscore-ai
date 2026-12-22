import { useEffect, useState } from 'react'
import { useNavigate, useSearchParams } from 'react-router-dom'
import {
  ArrowRight,
  CheckCircle2,
  Mic,
  MicOff,
  Pause,
  Play,
  RotateCcw,
  Square,
  Timer,
  Volume2,
} from 'lucide-react'
import { PRACTICE_MODES } from '../api/mockData'
import { GlassCard } from '../components/GlassCard'
import { Waveform } from '../components/Waveform'
import type { PracticeModeId } from '../types/assessment'

type Stage = 'mic_check' | 'prep' | 'record'

const PREP_SECONDS = 30

export function RecordingPage() {
  const navigate = useNavigate()
  const [searchParams] = useSearchParams()

  const modeParam = (searchParams.get('mode') as PracticeModeId) || 'ielts'
  const selectedMode = PRACTICE_MODES.find((m) => m.id === modeParam) ?? PRACTICE_MODES[0]
  const initialQuestion = searchParams.get('q') || selectedMode.questions[0]

  const [question, setQuestion] = useState(initialQuestion)
  const [stage, setStage] = useState<Stage>('mic_check')
  const [micTested, setMicTested] = useState(false)
  const [micChecking, setMicChecking] = useState(false)

  // Prep timer
  const [prepLeft, setPrepLeft] = useState(PREP_SECONDS)
  const [prepRunning, setPrepRunning] = useState(false)

  // Recording state (fully mocked, no real mic required)
  const [recState, setRecState] = useState<'idle' | 'recording' | 'paused' | 'stopped'>('idle')
  const [elapsed, setElapsed] = useState(0)

  useEffect(() => {
    setQuestion(initialQuestion)
  }, [initialQuestion])

  // Prep countdown
  useEffect(() => {
    if (stage !== 'prep' || !prepRunning) return
    if (prepLeft <= 0) {
      setPrepRunning(false)
      setStage('record')
      return
    }
    const id = window.setInterval(() => setPrepLeft((prev) => prev - 1), 1000)
    return () => window.clearInterval(id)
  }, [stage, prepRunning, prepLeft])

  // Recording timer
  useEffect(() => {
    if (stage !== 'record' || recState !== 'recording') return
    const id = window.setInterval(() => setElapsed((prev) => prev + 1), 1000)
    return () => window.clearInterval(id)
  }, [stage, recState])

  const formatTime = (sec: number) => {
    const mins = Math.floor(sec / 60)
    const rem = sec % 60
    return `${String(mins).padStart(2, '0')}:${String(rem).padStart(2, '0')}`
  }

  const runMicCheck = () => {
    setMicChecking(true)
    setMicTested(false)
    window.setTimeout(() => {
      setMicChecking(false)
      setMicTested(true)
    }, 1200)
  }

  const goToPrep = () => {
    setPrepLeft(PREP_SECONDS)
    setPrepRunning(true)
    setStage('prep')
  }

  const goToRecord = () => {
    setPrepRunning(false)
    setStage('record')
    setRecState('idle')
    setElapsed(0)
  }

  const handleToggleRecord = () => {
    if (recState === 'idle') {
      setRecState('recording')
    } else if (recState === 'recording') {
      setRecState('paused')
    } else if (recState === 'paused') {
      setRecState('recording')
    } else if (recState === 'stopped') {
      setElapsed(0)
      setRecState('recording')
    }
  }

  const handleStop = () => setRecState('stopped')

  const handleRedo = () => {
    setElapsed(0)
    setRecState('idle')
  }

  const handleAnalyze = () => {
    const duration = elapsed > 0 ? elapsed : 58
    navigate('/analyzing', {
      state: {
        mode: selectedMode.id,
        question,
        duration_seconds: duration,
      },
    })
  }

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Header + step pills */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-violet-400/25 bg-violet-500/12 px-3 py-1 text-xs font-semibold text-violet-200">
            {selectedMode.title}
          </span>
          <h1 className="mt-2 font-heading text-2xl sm:text-3xl font-extrabold text-white">
            Speaking Studio
          </h1>
        </div>

        <div className="flex items-center gap-2 text-xs font-medium">
          {(
            [
              { id: 'mic_check', label: '1. Mic check' },
              { id: 'prep', label: '2. Prep timer' },
              { id: 'record', label: '3. Record' },
            ] as const
          ).map((s) => (
            <button
              key={s.id}
              type="button"
              onClick={() => {
                if (s.id === 'prep') goToPrep()
                else if (s.id === 'record') goToRecord()
                else setStage('mic_check')
              }}
              className={`rounded-full px-3 py-1.5 border transition-colors cursor-pointer ${
                stage === s.id
                  ? 'border-cyan-400/40 bg-cyan-500/15 text-cyan-200'
                  : 'border-white/[0.08] bg-white/[0.03] text-slate-400 hover:text-slate-200'
              }`}
            >
              {s.label}
            </button>
          ))}
        </div>
      </div>

      {/* Large Question Card */}
      <GlassCard padding="lg" className="border-white/12">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
          <p className="text-[11px] font-semibold uppercase tracking-wider text-cyan-300">
            Your prompt
          </p>
          <button
            type="button"
            onClick={() => {
              const idx = selectedMode.questions.indexOf(question)
              setQuestion(selectedMode.questions[(idx + 1) % selectedMode.questions.length])
            }}
            className="text-xs font-medium text-slate-400 hover:text-white transition-colors cursor-pointer"
          >
            Switch question →
          </button>
        </div>
        <h2 className="font-heading text-xl sm:text-2xl md:text-[26px] font-bold text-white leading-snug">
          “{question}”
        </h2>
        <p className="mt-3 text-xs text-slate-400">
          Mocked studio mode — no real microphone access is required to test the full flow.
        </p>
      </GlassCard>

      {/* Stage 1: Mic Check */}
      {stage === 'mic_check' && (
        <GlassCard padding="lg" className="text-center">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl border border-white/10 bg-white/[0.04] text-cyan-300">
            <Volume2 className="h-7 w-7" />
          </div>
          <h3 className="mt-4 font-heading text-xl font-bold text-white">Quick Mic Check</h3>
          <p className="mt-1.5 text-sm text-slate-400 max-w-md mx-auto">
            Make sure you&apos;re in a quiet space. We&apos;ll simulate an input level test so you can continue smoothly without browser permissions.
          </p>

          <div className="mt-6 rounded-2xl border border-white/[0.07] bg-[#0B1020]/70 px-6 py-7 max-w-md mx-auto">
            <Waveform
              bars={24}
              height={54}
              active={micChecking || micTested}
              variant="mic"
            />
            <div className="mt-4 text-xs font-medium">
              {micChecking && <span className="text-cyan-300">Listening for sample levels...</span>}
              {!micChecking && micTested && (
                <span className="inline-flex items-center gap-1.5 text-emerald-300">
                  <CheckCircle2 className="h-4 w-4" />
                  Input level looks great (simulated -14 dB)
                </span>
              )}
              {!micChecking && !micTested && (
                <span className="text-slate-400">Click below to run a simulated check</span>
              )}
            </div>
          </div>

          <div className="mt-6 flex flex-col sm:flex-row items-center justify-center gap-3">
            <button
              type="button"
              onClick={runMicCheck}
              disabled={micChecking}
              className="btn-secondary w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold cursor-pointer"
            >
              <Mic className="h-4 w-4 text-cyan-300" />
              {micChecking ? 'Testing...' : micTested ? 'Run check again' : 'Test microphone'}
            </button>
            <button
              type="button"
              onClick={goToPrep}
              className="btn-primary w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-xl px-6 py-3 text-sm cursor-pointer"
            >
              Start 30s prep timer
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </GlassCard>
      )}

      {/* Stage 2: Prep Timer */}
      {stage === 'prep' && (
        <GlassCard padding="lg" className="text-center">
          <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-amber-300">
            <Timer className="h-4 w-4" />
            Thinking time — outline 2 main points &amp; 1 example
          </div>

          <div className="mt-6 flex flex-col items-center">
            <div className="relative flex h-40 w-40 items-center justify-center rounded-full border-4 border-white/10 bg-[#0B1020]/70 shadow-[0_0_40px_-10px_rgba(34,211,238,0.45)]">
              <svg className="absolute inset-0 -rotate-90 h-full w-full" viewBox="0 0 120 120">
                <circle
                  cx="60"
                  cy="60"
                  r="54"
                  fill="none"
                  stroke="url(#prepGrad)"
                  strokeWidth="6"
                  strokeLinecap="round"
                  strokeDasharray={2 * Math.PI * 54}
                  strokeDashoffset={(1 - prepLeft / PREP_SECONDS) * 2 * Math.PI * 54}
                  style={{ transition: 'stroke-dashoffset 0.9s linear' }}
                />
                <defs>
                  <linearGradient id="prepGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#8B5CF6" />
                    <stop offset="100%" stopColor="#22D3EE" />
                  </linearGradient>
                </defs>
              </svg>
              <div className="relative">
                <span className="font-heading text-5xl font-extrabold text-white">{prepLeft}</span>
                <p className="text-[11px] text-slate-400 uppercase tracking-wider mt-0.5">sec left</p>
              </div>
            </div>
          </div>

          <div className="mt-7 flex flex-col sm:flex-row items-center justify-center gap-3">
            <button
              type="button"
              onClick={() => setPrepRunning((r) => !r)}
              className="btn-secondary w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold cursor-pointer"
            >
              {prepRunning ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
              {prepRunning ? 'Pause timer' : 'Resume timer'}
            </button>
            <button
              type="button"
              onClick={goToRecord}
              className="btn-primary w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-xl px-6 py-3 text-sm cursor-pointer"
            >
              I&apos;m ready to speak
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </GlassCard>
      )}

      {/* Stage 3: Recording Console */}
      {stage === 'record' && (
        <GlassCard padding="lg" className="text-center">
          <div className="flex items-center justify-center gap-2 text-xs font-semibold">
            <span
              className={`h-2.5 w-2.5 rounded-full ${
                recState === 'recording'
                  ? 'bg-rose-400 animate-pulse shadow-[0_0_10px_#F87171]'
                  : recState === 'paused'
                    ? 'bg-amber-400'
                    : recState === 'stopped'
                      ? 'bg-emerald-400'
                      : 'bg-slate-500'
              }`}
            />
            <span className="text-slate-300 uppercase tracking-wider">
              {recState === 'idle' && 'Ready to record'}
              {recState === 'recording' && 'Recording (mocked)'}
              {recState === 'paused' && 'Paused'}
              {recState === 'stopped' && 'Recording saved — ready to analyze'}
            </span>
          </div>

          <p className="mt-3 font-heading text-4xl sm:text-5xl font-extrabold tracking-tight text-white tabular-nums">
            {formatTime(elapsed)}
          </p>
          <p className="mt-1 text-xs text-slate-400">Aim for 45–90 seconds for the richest analysis</p>

          {/* Live animated waveform */}
          <div className="mt-6 rounded-2xl border border-white/[0.06] bg-[#0B1020]/70 px-4 py-6">
            <Waveform bars={36} height={74} active={recState === 'recording'} variant="recording" />
          </div>

          {/* Big circular record button */}
          <div className="mt-8 flex items-center justify-center gap-5 sm:gap-7">
            <button
              type="button"
              onClick={handleRedo}
              disabled={recState === 'idle' && elapsed === 0}
              aria-label="Redo recording"
              className="flex h-12 w-12 items-center justify-center rounded-full border border-white/12 bg-white/[0.05] text-slate-300 hover:text-white hover:bg-white/[0.1] disabled:opacity-35 transition-colors cursor-pointer"
            >
              <RotateCcw className="h-5 w-5" />
            </button>

            <div className="relative">
              {recState === 'recording' && (
                <span className="record-ripple absolute inset-0 rounded-full bg-gradient-to-tr from-violet-500 to-cyan-400" />
              )}
              <button
                type="button"
                onClick={handleToggleRecord}
                aria-label={recState === 'recording' ? 'Pause recording' : 'Start recording'}
                className="relative flex h-24 w-24 items-center justify-center rounded-full bg-gradient-to-br from-violet-500 via-indigo-500 to-cyan-400 text-white shadow-[0_0_40px_-4px_rgba(139,92,246,0.75)] hover:scale-105 active:scale-95 transition-transform cursor-pointer"
              >
                {recState === 'recording' ? (
                  <Pause className="h-9 w-9 fill-white/15" />
                ) : recState === 'paused' ? (
                  <Play className="h-9 w-9 ml-1 fill-white/15" />
                ) : recState === 'stopped' ? (
                  <MicOff className="h-8 w-8" />
                ) : (
                  <Mic className="h-10 w-10" />
                )}
              </button>
            </div>

            <button
              type="button"
              onClick={handleStop}
              disabled={recState === 'idle' || recState === 'stopped'}
              aria-label="Stop recording"
              className="flex h-12 w-12 items-center justify-center rounded-full border border-rose-400/30 bg-rose-500/12 text-rose-300 hover:bg-rose-500/20 disabled:opacity-35 transition-colors cursor-pointer"
            >
              <Square className="h-4.5 w-4.5 fill-rose-300/60" />
            </button>
          </div>

          <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3">
            <button
              type="button"
              onClick={handleAnalyze}
              className="btn-primary w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full px-8 py-3.5 text-sm sm:text-base cursor-pointer"
            >
              Analyze my speech
              <ArrowRight className="h-4.5 w-4.5" />
            </button>
          </div>
          <p className="mt-2.5 text-[11px] text-slate-500">
            Tip: You can click &ldquo;Analyze my speech&rdquo; anytime to preview the AI pipeline with mock audio.
          </p>
        </GlassCard>
      )}
    </div>
  )
}
