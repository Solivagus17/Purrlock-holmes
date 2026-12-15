import React, { useState } from 'react';
import { motion } from 'framer-motion';
import Mascot from '../Characters/Mascot.jsx';

export default function Splash({
  onPlay,
  onOpenSetup,
  onOpenVoice,
  groqConnected = false,
}) {
  const [showGrownUps, setShowGrownUps] = useState(false);

  return (
    <main className="min-h-screen bg-gradient-to-b from-amber-50 via-sky-50 to-emerald-50 flex flex-col items-center justify-center p-6 text-center">
      <motion.div
        initial={{ opacity: 0, scale: 0.94 }}
        animate={{ opacity: 1, scale: 1 }}
        className="max-w-xl w-full flex flex-col items-center gap-6"
      >
        <Mascot className="w-44 h-44 md:w-52 md:h-52" />

        <div className="space-y-2">
          <h1 className="font-display font-bold text-5xl md:text-6xl text-slate-900 tracking-tight">
            Purrlock Holmes
          </h1>
          <p className="font-display font-semibold text-xl md:text-2xl text-slate-600">
            Ask clues. Catch silly fibs. Take your time!
          </p>
        </div>

        {/* Simple 3-step visual overview */}
        <div className="grid grid-cols-3 gap-2.5 w-full">
          {[
            { icon: '🎙️', title: '1. Ask', sub: 'Speak or type' },
            { icon: '📋', title: '2. Pin Clues', sub: 'Listen closely' },
            { icon: '🎉', title: '3. Catch Fibs', sub: 'Match 2 clues!' },
          ].map((step) => (
            <div
              key={step.title}
              className="rounded-2xl bg-white/85 border-2 border-amber-200/80 p-3 shadow-sm flex flex-col items-center gap-0.5"
            >
              <span className="text-2xl" aria-hidden="true">
                {step.icon}
              </span>
              <span className="font-display font-bold text-slate-900 text-sm md:text-base">
                {step.title}
              </span>
              <span className="text-xs font-semibold text-slate-500">
                {step.sub}
              </span>
            </div>
          ))}
        </div>

        <button
          type="button"
          onClick={onPlay}
          className="min-h-[76px] min-w-[260px] px-10 rounded-full bg-amber-400 hover:bg-amber-500 border-4 border-amber-200 shadow-xl hover:shadow-2xl hover:-translate-y-1 hover:scale-105 font-display font-bold text-3xl text-slate-900 transition-all duration-150 active:scale-95"
        >
          Play! 🔍
        </button>

        <div className="flex flex-wrap items-center justify-center gap-3 pt-1">
          <button
            type="button"
            onClick={onOpenVoice}
            className="min-h-[48px] px-4 rounded-2xl bg-white/90 hover:bg-white border-2 border-slate-200 hover:border-sky-300 text-slate-700 font-display font-bold text-sm shadow-sm hover:shadow-md hover:-translate-y-0.5 hover:scale-105 transition-all duration-150 flex items-center gap-2"
          >
            <span aria-hidden="true">🔊</span>
            <span>Speaker Voice</span>
          </button>

          <button
            type="button"
            onClick={onOpenSetup}
            className="min-h-[48px] px-4 rounded-2xl bg-white/95 hover:bg-white border-2 border-sky-200 hover:border-sky-400 text-slate-800 font-display font-bold text-sm shadow-sm hover:shadow-md hover:-translate-y-0.5 hover:scale-105 transition-all duration-150 flex items-center gap-2"
          >
            <span
              className={`w-2.5 h-2.5 rounded-full ${
                groqConnected ? 'bg-emerald-500' : 'bg-amber-400'
              }`}
            />
            <span>{groqConnected ? 'Smart Sound On' : '✨ Sound Setup'}</span>
          </button>

          <button
            type="button"
            onClick={() => setShowGrownUps(true)}
            className="min-h-[48px] px-4 rounded-2xl bg-amber-100/90 hover:bg-amber-200/90 border-2 border-amber-300 text-amber-950 font-display font-bold text-sm shadow-sm hover:shadow-md hover:-translate-y-0.5 hover:scale-105 transition-all duration-150 flex items-center gap-1.5"
          >
            <span aria-hidden="true">🌟</span>
            <span>Parent Guide</span>
          </button>
        </div>
      </motion.div>

      {showGrownUps && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="grownups-title"
          className="fixed inset-0 z-50 bg-slate-900/50 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setShowGrownUps(false)}
        >
          <div
            className="bg-white rounded-3xl max-w-md w-full p-6 text-left shadow-2xl border-4 border-amber-200 space-y-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center gap-2.5">
              <span className="text-3xl" aria-hidden="true">
                🐾
              </span>
              <h2
                id="grownups-title"
                className="font-display font-bold text-2xl text-slate-900"
              >
                Welcome, Parents &amp; Teachers!
              </h2>
            </div>

            <div className="space-y-3">
              <div className="p-3.5 rounded-2xl bg-amber-50 border border-amber-200">
                <p className="font-display font-bold text-slate-900 text-base">
                  🎉 Speaking Confidence Through Play
                </p>
                <p className="text-sm text-slate-700 mt-0.5 leading-relaxed">
                  Purrlock Holmes turns screen time into interactive storytelling—so kids can chat with silly characters, ask questions out loud, and feel proud solving mysteries.
                </p>
              </div>

              <div className="p-3.5 rounded-2xl bg-sky-50 border border-sky-200">
                <p className="font-display font-bold text-slate-900 text-base">
                  💬 Patient, Stutter-Friendly Listening
                </p>
                <p className="text-sm text-slate-700 mt-0.5 leading-relaxed">
                  Zero countdown timers, zero pause cutoffs, and zero penalties. Kids speak at their own rhythm while suspects always respond warmly.
                </p>
              </div>

              <div className="p-3.5 rounded-2xl bg-emerald-50 border border-emerald-200">
                <p className="font-display font-bold text-slate-900 text-base">
                  🛡️ Kid-Safe &amp; Private
                </p>
                <p className="text-sm text-slate-700 mt-0.5 leading-relaxed">
                  Microphone audio is never recorded or stored, personal details are stripped before sending text for smart character replies, and progress stays right on this device.
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={() => setShowGrownUps(false)}
              className="w-full min-h-[54px] rounded-2xl bg-amber-400 hover:bg-amber-500 text-slate-900 font-display font-bold text-lg shadow-sm transition-transform hover:scale-[1.02] active:scale-95"
            >
              Awesome, Let&apos;s Play! 🔍
            </button>
          </div>
        </div>
      )}
    </main>
  );
}
