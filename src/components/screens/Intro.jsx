import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { SuspectAvatar } from '../Characters/Mascot.jsx';

export default function Intro({ episode, ageBand, tts, onStartGame }) {
  const [panelIdx, setPanelIdx] = useState(0);
  const panel = episode.intro[panelIdx];
  const isFirst = panelIdx === 0;
  const isLast = panelIdx === episode.intro.length - 1;
  const voiceTarget = isLast ? episode.suspectId : 'narrator';

  useEffect(() => {
    tts.speak(`${panel.title}. ${panel.text}`, { suspectId: voiceTarget });
    return () => tts.stop();
  }, [panelIdx, panel.title, panel.text, voiceTarget]); // eslint-disable-line react-hooks/exhaustive-deps

  const handleNext = () => {
    tts.stop();
    if (isLast) {
      onStartGame();
    } else {
      setPanelIdx((i) => i + 1);
    }
  };

  const handlePrev = () => {
    if (isFirst) return;
    tts.stop();
    setPanelIdx((i) => Math.max(0, i - 1));
  };

  const handleSkip = () => {
    tts.stop();
    onStartGame();
  };

  return (
    <main className="max-w-2xl mx-auto px-4 py-6 flex flex-col items-center text-center gap-5">
      <div className="w-full flex items-center justify-between gap-2">
        <div
          className="flex items-center gap-2"
          aria-label={`Story panel ${panelIdx + 1} of ${episode.intro.length}`}
        >
          {episode.intro.map((_, idx) => (
            <button
              key={idx}
              type="button"
              onClick={() => {
                tts.stop();
                setPanelIdx(idx);
              }}
              aria-label={`Go to story step ${idx + 1}`}
              className={`h-3.5 rounded-full transition-all ${
                idx === panelIdx
                  ? 'w-10 bg-amber-400'
                  : 'w-3.5 bg-slate-300 hover:bg-slate-400'
              }`}
            />
          ))}
        </div>

        <button
          type="button"
          onClick={handleSkip}
          className="min-h-[44px] px-4 rounded-full bg-white/85 hover:bg-white border border-slate-200 font-display font-bold text-sm text-slate-600 hover:text-slate-900 shadow-sm"
        >
          Skip Intro ⏭️
        </button>
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={panelIdx}
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -14 }}
          className="relative w-full bg-white rounded-3xl p-8 border-4 border-amber-200 shadow-lg flex flex-col items-center gap-4"
        >
          <button
            type="button"
            onClick={() =>
              tts.speak(`${panel.title}. ${panel.text}`, {
                suspectId: voiceTarget,
              })
            }
            aria-label="Hear story card again"
            className={`absolute top-4 right-4 min-h-[48px] min-w-[48px] px-3 rounded-2xl border-2 flex items-center justify-center gap-1.5 font-display font-bold text-sm transition-transform active:scale-95 ${
              tts.speaking
                ? 'bg-amber-100 border-amber-400 text-amber-900'
                : 'bg-slate-50 hover:bg-amber-50 border-slate-200 text-slate-700'
            }`}
          >
            <span aria-hidden="true">{tts.speaking ? '🗣️' : '🔊'}</span>
            <span className="hidden sm:inline">Listen</span>
          </button>

          {isLast ? (
            <SuspectAvatar
              suspectId={episode.suspectId}
              speaking={tts.speaking}
              mouthOpen={tts.mouthOpen}
              className="w-40 h-40"
            />
          ) : (
            <span className="text-7xl" aria-hidden="true">
              {panel.icon}
            </span>
          )}

          <h1 className="font-display font-bold text-3xl text-slate-900">
            {panel.title}
          </h1>
          <p className={`font-semibold text-slate-700 ${ageBand.fontSize}`}>
            {panel.text}
          </p>
        </motion.div>
      </AnimatePresence>

      <div className="w-full flex items-center justify-center gap-3">
        {!isFirst && (
          <button
            type="button"
            onClick={handlePrev}
            className="min-h-[68px] px-6 rounded-full bg-white hover:bg-slate-50 border-2 border-slate-200 font-display font-bold text-xl text-slate-700 shadow-md transition-transform active:scale-95"
          >
            ⬅️ Back
          </button>
        )}

        <button
          type="button"
          onClick={handleNext}
          className={`min-h-[68px] min-w-[210px] px-8 rounded-full font-display font-bold text-2xl shadow-lg border-4 border-white/70 transition-transform active:scale-95 ${ageBand.theme.accentBg}`}
        >
          {isLast ? 'Start Case! 🔍' : 'Next ➡️'}
        </button>
      </div>
    </main>
  );
}
