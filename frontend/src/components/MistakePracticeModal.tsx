import { useState } from 'react'
import { createPortal } from 'react-dom'
import { CheckCircle2, RotateCcw, Sparkles, X, XCircle } from 'lucide-react'
import type { MistakeCategorySummary } from '../types/assessment'

interface MistakePracticeModalProps {
  category: MistakeCategorySummary
  onClose: () => void
}

export function MistakePracticeModal({ category, onClose }: MistakePracticeModalProps) {
  const [step, setStep] = useState(0)
  const [selected, setSelected] = useState<string | null>(null)
  const [correctCount, setCorrectCount] = useState(0)
  const [finished, setFinished] = useState(false)

  const exercise = category.exercises[step]
  const isAnswered = selected !== null
  const isCorrect = selected === exercise?.answer

  const handleChoose = (option: string) => {
    if (isAnswered) return
    setSelected(option)
    if (option === exercise.answer) {
      setCorrectCount((prev) => prev + 1)
    }
  }

  const handleNext = () => {
    if (step + 1 >= category.exercises.length) {
      setFinished(true)
    } else {
      setStep((prev) => prev + 1)
      setSelected(null)
    }
  }

  const handleRestart = () => {
    setStep(0)
    setSelected(null)
    setCorrectCount(0)
    setFinished(false)
  }

  return createPortal(
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm p-4"
      role="dialog"
      aria-modal="true"
      aria-label={`Practice ${category.category}`}
    >
      <div className="glass-card w-full max-w-lg p-6 relative border border-white/15 shadow-2xl">
        <button
          type="button"
          onClick={onClose}
          aria-label="Close practice modal"
          className="absolute top-4 right-4 rounded-lg p-1.5 text-slate-400 hover:bg-white/[0.08] hover:text-white cursor-pointer"
        >
          <X className="h-5 w-5" />
        </button>

        <div className="flex items-center gap-2 text-xs font-semibold text-cyan-300">
          <Sparkles className="h-4 w-4" />
          Targeted Drill • {category.category}
        </div>

        {finished ? (
          <div className="mt-6 text-center py-4">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-emerald-500/15 border border-emerald-400/30 text-emerald-300">
              <CheckCircle2 className="h-8 w-8" />
            </div>
            <h3 className="mt-4 font-heading text-2xl font-bold text-white">
              You scored {correctCount} / {category.exercises.length}
            </h3>
            <p className="mt-2 text-sm text-slate-300">
              {correctCount === category.exercises.length
                ? `Sharp work! Try using these ${category.category.toLowerCase()} patterns in your next speaking session.`
                : 'Solid practice run. Review the hints and try once more to lock the pattern in.'}
            </p>
            <div className="mt-6 flex flex-wrap justify-center gap-3">
              <button
                type="button"
                onClick={handleRestart}
                className="btn-secondary inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-medium cursor-pointer"
              >
                <RotateCcw className="h-4 w-4" />
                Retry drill
              </button>
              <button
                type="button"
                onClick={onClose}
                className="btn-primary rounded-xl px-5 py-2.5 text-sm cursor-pointer"
              >
                Done
              </button>
            </div>
          </div>
        ) : (
          <div className="mt-4">
            <div className="flex items-center justify-between text-xs text-slate-400 mb-2">
              <span>
                Question {step + 1} of {category.exercises.length}
              </span>
              <span>{correctCount} correct</span>
            </div>
            <div className="h-1.5 w-full rounded-full bg-white/10 overflow-hidden mb-5">
              <div
                className="h-full rounded-full bg-gradient-to-r from-violet-500 to-cyan-400 transition-all duration-300"
                style={{ width: `${((step + 1) / category.exercises.length) * 100}%` }}
              />
            </div>

            <h3 className="font-heading text-xl font-bold text-white leading-snug">
              {exercise.prompt.split('___').map((part, i, arr) => (
                <span key={i}>
                  {part}
                  {i < arr.length - 1 && (
                    <span className="inline-block min-w-[74px] mx-1 border-b-2 border-cyan-300 text-center text-cyan-200 px-1">
                      {selected ?? '_____'}
                    </span>
                  )}
                </span>
              ))}
            </h3>

            <div className="mt-5 grid grid-cols-2 gap-2.5">
              {exercise.options.map((option) => {
                let stateClass =
                  'border-white/[0.1] bg-white/[0.04] text-slate-200 hover:bg-white/[0.08] hover:border-violet-400/40'
                if (isAnswered) {
                  if (option === exercise.answer) {
                    stateClass = 'border-emerald-400/50 bg-emerald-500/15 text-emerald-200'
                  } else if (option === selected) {
                    stateClass = 'border-rose-400/50 bg-rose-500/15 text-rose-200'
                  } else {
                    stateClass = 'border-white/[0.06] bg-white/[0.02] text-slate-500'
                  }
                }
                return (
                  <button
                    key={option}
                    type="button"
                    disabled={isAnswered}
                    onClick={() => handleChoose(option)}
                    className={`rounded-xl border px-4 py-3 text-sm font-semibold transition-all cursor-pointer disabled:cursor-default ${stateClass}`}
                  >
                    {option}
                  </button>
                )
              })}
            </div>

            {isAnswered && (
              <div
                className={`mt-4 flex items-start gap-2.5 rounded-xl border p-3.5 text-xs ${
                  isCorrect
                    ? 'border-emerald-400/25 bg-emerald-500/10 text-emerald-100'
                    : 'border-amber-400/25 bg-amber-500/10 text-amber-100'
                }`}
              >
                {isCorrect ? (
                  <CheckCircle2 className="h-4 w-4 shrink-0 mt-0.5 text-emerald-300" />
                ) : (
                  <XCircle className="h-4 w-4 shrink-0 mt-0.5 text-rose-300" />
                )}
                <div>
                  <p className="font-semibold">
                    {isCorrect ? 'Correct!' : `Best choice: "${exercise.answer}"`}
                  </p>
                  <p className="mt-0.5 opacity-90">{exercise.hint}</p>
                </div>
              </div>
            )}

            <div className="mt-5 flex justify-end">
              <button
                type="button"
                disabled={!isAnswered}
                onClick={handleNext}
                className="btn-primary rounded-xl px-5 py-2.5 text-sm disabled:opacity-40 disabled:pointer-events-none cursor-pointer"
              >
                {step + 1 >= category.exercises.length ? 'See summary' : 'Next question'}
              </button>
            </div>
          </div>
        )}
      </div>
    </div>,
    document.body,
  )
}
