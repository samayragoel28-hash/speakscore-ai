import { Link } from 'react-router-dom'
import {
  ArrowRight,
  Brain,
  FileAudio,
  Globe2,
  Mic,
  SearchCheck,
  Sparkles,
  TrendingUp,
} from 'lucide-react'
import { BrandLogo } from '../components/BrandLogo'
import { GlassCard } from '../components/GlassCard'
import { ScoreRing } from '../components/ScoreRing'
import { Waveform } from '../components/Waveform'

const features = [
  {
    icon: SearchCheck,
    title: 'Explainable scores',
    description:
      'No black-box numbers. Every score opens up to show speaking pace, filler words, pauses, vocabulary variety, and exact confidence level.',
    accent: 'text-cyan-300 bg-cyan-500/15 border-cyan-400/25',
  },
  {
    icon: Brain,
    title: 'Remembers your mistakes',
    description:
      'SpeakScore AI tracks recurring preposition, tense, and article patterns across sessions and generates quick fill-in drills to fix them.',
    accent: 'text-violet-300 bg-violet-500/15 border-violet-400/25',
  },
  {
    icon: Globe2,
    title: 'Fair to every accent',
    description:
      'We measure intelligibility—not whether you sound American or British. Accent differences are respected and never marked as errors.',
    accent: 'text-emerald-300 bg-emerald-500/15 border-emerald-400/25',
  },
]

const steps = [
  { num: '01', icon: Mic, title: 'Record', desc: 'Answer an IELTS, interview, or daily prompt with an optional 30s prep timer.' },
  { num: '02', icon: FileAudio, title: 'Transcribe', desc: 'Word-level timestamps map every syllable, pause, and filler in context.' },
  { num: '03', icon: Sparkles, title: 'Analyze', desc: 'Get evidence-backed scores across fluency, vocabulary, grammar, and pronunciation.' },
  { num: '04', icon: TrendingUp, title: 'Improve', desc: 'Practice your top recurring mistakes and watch your progress climb week by week.' },
]

export function LandingPage() {
  return (
    <div className="min-h-screen bg-[#0B1020] text-slate-100 flex flex-col">
      {/* Top Navbar */}
      <header className="sticky top-0 z-30 border-b border-white/[0.06] bg-[#0B1020]/80 backdrop-blur-xl">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <BrandLogo />
          <nav className="hidden md:flex items-center gap-7 text-sm font-medium text-slate-300">
            <Link to="/practice" className="hover:text-white transition-colors">
              Practice
            </Link>
            <Link to="/results/1" className="hover:text-white transition-colors">
              Sample Report
            </Link>
            <Link to="/dashboard" className="hover:text-white transition-colors">
              Dashboard
            </Link>
            <Link to="/mistakes" className="hover:text-white transition-colors">
              Mistake Memory
            </Link>
          </nav>
          <div className="flex items-center gap-3">
            <Link
              to="/practice"
              className="btn-primary inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs sm:text-sm"
            >
              Start practicing
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>
      </header>

      <main className="flex-1 page-enter">
        {/* Hero Section */}
        <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-14 sm:pt-20 pb-16 sm:pb-24">
          <div className="grid lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-7 text-center lg:text-left">
              <h1 className="font-heading text-4xl sm:text-5xl lg:text-[54px] font-extrabold tracking-tight leading-[1.1] text-white">
                Speak with confidence. Know exactly why you scored what you did.
              </h1>

              <p className="mt-5 text-base sm:text-lg text-slate-300 max-w-2xl mx-auto lg:mx-0 leading-relaxed">
                Practice IELTS, job interviews, and everyday conversations with an AI coach that
                shows the exact speech evidence behind every score, remembers your weak spots,
                and respects every accent.
              </p>

              <div className="mt-8 flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3.5">
                <Link
                  to="/practice"
                  className="btn-primary w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full px-7 py-3.5 text-sm sm:text-base"
                >
                  <Mic className="h-4.5 w-4.5" />
                  Start practicing
                </Link>
                <Link
                  to="/results/1"
                  className="btn-secondary w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full px-6 py-3.5 text-sm sm:text-base font-medium"
                >
                  View sample report
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>

              <div className="mt-8 flex flex-wrap items-center justify-center lg:justify-start gap-x-5 gap-y-2 text-xs text-slate-400">
                <span className="inline-flex items-center gap-1.5 whitespace-nowrap">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-400/80" />
                  No microphone required to explore
                </span>
                <span className="inline-flex items-center gap-1.5 whitespace-nowrap">
                  <span className="h-1.5 w-1.5 rounded-full bg-violet-400/80" />
                  IELTS-inspired transparent scoring
                </span>
                <span className="inline-flex items-center gap-1.5 whitespace-nowrap">
                  <span className="h-1.5 w-1.5 rounded-full bg-cyan-400/80" />
                  Built for global speakers
                </span>
              </div>
            </div>

            {/* Hero Visual Card with Animated Waveform & Mini Score Ring */}
            <div className="lg:col-span-5">
              <div className="relative">
                <div className="absolute -inset-4 rounded-3xl bg-gradient-to-tr from-violet-600/20 via-indigo-500/10 to-cyan-400/20 blur-2xl pointer-events-none" />
                <GlassCard padding="lg" className="relative border-white/12">
                  <div className="flex items-center justify-between gap-3 mb-5">
                    <div>
                      <p className="text-[11px] uppercase tracking-wider text-cyan-300 font-semibold">
                        Live Analysis Preview
                      </p>
                      <p className="text-sm font-semibold text-white mt-0.5">
                        Social media &amp; connection
                      </p>
                    </div>
                    <span className="rounded-full bg-emerald-500/15 border border-emerald-400/25 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-300">
                      118 wpm
                    </span>
                  </div>

                  <div className="rounded-2xl bg-[#0B1020]/75 border border-white/[0.06] py-6 px-4 flex flex-col items-center">
                    <Waveform bars={28} height={74} variant="hero" />
                    <p className="mt-3 text-xs text-slate-400">
                      “I am really <span className="text-amber-300 underline decoration-dotted">interested to learning</span> from...”
                    </p>
                  </div>

                  <div className="mt-5 grid grid-cols-12 gap-4 items-center">
                    <div className="col-span-5 flex justify-center">
                      <ScoreRing score={71} size={104} strokeWidth={8} tone="accent" />
                    </div>
                    <div className="col-span-7 space-y-2.5 text-xs">
                      {[
                        { label: 'Fluency', val: 68, color: 'bg-cyan-400' },
                        { label: 'Vocabulary', val: 74, color: 'bg-violet-400' },
                        { label: 'Grammar', val: 66, color: 'bg-amber-400' },
                        { label: 'Pronunciation', val: 77, color: 'bg-emerald-400' },
                      ].map((row) => (
                        <div key={row.label}>
                          <div className="flex justify-between text-slate-300 mb-1">
                            <span>{row.label}</span>
                            <span className="font-semibold text-white">{row.val}</span>
                          </div>
                          <div className="h-1.5 rounded-full bg-white/10 overflow-hidden">
                            <div
                              className={`h-full rounded-full ${row.color}`}
                              style={{ width: `${row.val}%` }}
                            />
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </GlassCard>
              </div>
            </div>
          </div>
        </section>

        {/* Feature Cards */}
        <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <h2 className="font-heading text-2xl sm:text-3xl font-bold text-white">
              Coaching you can actually trust
            </h2>
            <p className="mt-2.5 text-sm sm:text-base text-slate-400">
              Every score links directly to observable speech habits you can practice today.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-5">
            {features.map(({ icon: Icon, title, description, accent }) => (
              <GlassCard key={title} hover padding="lg">
                <div
                  className={`inline-flex h-11 w-11 items-center justify-center rounded-xl border ${accent}`}
                >
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="mt-4 font-heading text-lg font-bold text-white">{title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-400">{description}</p>
              </GlassCard>
            ))}
          </div>
        </section>

        {/* How It Works 4-Step Strip */}
        <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div>
              <h2 className="font-heading text-2xl sm:text-3xl font-bold text-white">
                How it works
              </h2>
              <p className="mt-1.5 text-sm text-slate-400">
                From raw voice answer to targeted improvement plan in under two minutes.
              </p>
            </div>
            <Link
              to="/record"
              className="text-sm font-semibold text-cyan-300 hover:text-cyan-200 inline-flex items-center gap-1.5"
            >
              Try a mocked recording
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {steps.map(({ num, icon: Icon, title, desc }) => (
              <GlassCard key={num} hover className="relative overflow-hidden">
                <span className="font-heading text-3xl font-extrabold text-white/[0.06] absolute top-3 right-4 select-none">
                  {num}
                </span>
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-violet-500/20 to-cyan-400/20 border border-white/10 text-cyan-300">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="mt-4 font-heading text-base font-bold text-white">{title}</h3>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-400">{desc}</p>
              </GlassCard>
            ))}
          </div>
        </section>
      </main>

      <footer className="border-t border-white/[0.06] py-8 mt-6">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <BrandLogo />
          <p>IELTS-inspired practice scores (not official IELTS band scores). Mock API ready for FastAPI.</p>
        </div>
      </footer>
    </div>
  )
}
