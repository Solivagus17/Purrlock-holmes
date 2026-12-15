import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import { SuspectAvatar } from '../Characters/Mascot.jsx';
import { fireCelebrationConfetti } from '../Confetti.js';

export default function Win({
  episode,
  starsEarned,
  hasNextEpisode,
  tts,
  onNextEpisode,
  onReplayCase,
  onBackToEpisodes,
}) {
  useEffect(() => {
    fireCelebrationConfetti();
    tts.speak(`Case solved! ${episode.outro}`, { suspectId: episode.suspectId });
    return () => tts.stop();
  }, [episode.id]); // eslint-disable-line react-hooks/exhaustive-deps

  return (
    <main className="max-w-2xl mx-auto px-4 py-6 flex flex-col items-center text-center gap-5">
      <motion.div
        initial={{ scale: 0.85, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        className="w-full bg-white rounded-3xl p-7 border-4 border-amber-300 shadow-xl flex flex-col items-center gap-4"
      >
        <div
          className="text-5xl tracking-widest"
          aria-label={`You earned ${starsEarned} stars`}
        >
          {'⭐'.repeat(starsEarned)}
        </div>

        <h1 className="font-display font-bold text-4xl text-slate-900">
          Case Solved!
        </h1>

        <SuspectAvatar
          suspectId={episode.suspectId}
          mood="busted"
          victory
          speaking={tts.speaking}
          mouthOpen={tts.mouthOpen}
          className="w-48 h-48"
        />

        <p className="font-display font-semibold text-xl text-slate-800 leading-relaxed">
          &ldquo;{episode.outro}&rdquo;
        </p>

        <div className="w-full p-4 rounded-2xl bg-sky-50 border-2 border-sky-200 font-display font-semibold text-sky-900 text-lg">
          ✨ {episode.nextTeaser}
        </div>

        <div className="w-full pt-2 flex flex-col sm:flex-row gap-3 justify-center">
          <button
            type="button"
            onClick={() => {
              tts.stop();
              onNextEpisode();
            }}
            className="min-h-[68px] flex-1 px-8 rounded-full bg-amber-400 hover:bg-amber-500 border-4 border-amber-200 shadow-lg font-display font-bold text-2xl text-slate-900 transition-transform active:scale-95"
          >
            {hasNextEpisode ? 'Next Case! ➡️' : 'All Series! 🌟'}
          </button>

          <button
            type="button"
            onClick={() => {
              tts.stop();
              onReplayCase();
            }}
            className="min-h-[68px] px-5 rounded-full bg-sky-100 hover:bg-sky-200 font-display font-bold text-lg text-sky-900 transition-transform active:scale-95"
          >
            Replay
          </button>

          <button
            type="button"
            onClick={() => {
              tts.stop();
              onBackToEpisodes();
            }}
            className="min-h-[68px] px-5 rounded-full bg-slate-100 hover:bg-slate-200 font-display font-bold text-lg text-slate-800 transition-transform active:scale-95"
          >
            Cases
          </button>
        </div>
      </motion.div>
    </main>
  );
}
