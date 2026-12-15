import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ALL_SERIES } from '../../data/index.js';
import { getAgeBand } from '../../config/ageBands.js';
import { SuspectAvatar } from '../Characters/Mascot.jsx';

export default function SeriesSelect({
  starsByEpisode,
  totalStars = 0,
  onSelectSeries,
  onResetAll,
}) {
  const [confirmReset, setConfirmReset] = useState(false);

  return (
    <main className="max-w-5xl mx-auto px-4 py-6">
      <div className="text-center mb-6 space-y-1">
        <h1 className="font-display font-bold text-3xl md:text-4xl text-slate-900">
          Pick Your Adventure!
        </h1>
        <p className="font-semibold text-slate-600 text-base md:text-lg">
          Choose a detective series to explore its mysteries
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {ALL_SERIES.map((series, idx) => {
          const band = getAgeBand(series.id);
          const earned = series.episodes.reduce(
            (sum, ep) => sum + (starsByEpisode[ep.id] || 0),
            0
          );
          const maxStars = series.episodes.length * 3;
          const pct = Math.round((earned / maxStars) * 100);

          return (
            <motion.button
              key={series.id}
              type="button"
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              whileHover={{ y: -10, scale: 1.035 }}
              whileTap={{ scale: 0.97 }}
              transition={{
                opacity: { delay: idx * 0.08, duration: 0.25 },
                y: { type: 'spring', stiffness: 320, damping: 20 },
                scale: { type: 'spring', stiffness: 340, damping: 20 },
              }}
              onClick={() => onSelectSeries(series.id)}
              className={`group min-h-[320px] rounded-3xl p-6 bg-gradient-to-b ${series.colours.card} border-4 ${series.colours.border} shadow-lg hover:shadow-2xl hover:ring-4 hover:ring-white/80 transition-shadow cursor-pointer flex flex-col items-center text-center gap-3`}
            >
              <div className="flex items-center justify-between w-full">
                <span
                  className={`px-3 py-1 rounded-full text-xs font-extrabold uppercase tracking-wide ${series.colours.pill}`}
                >
                  {band.ageHint}
                </span>
                <span className="px-3 py-1 rounded-full bg-white/90 text-amber-900 text-xs font-extrabold shadow-xs">
                  ⭐ {earned}/{maxStars}
                </span>
              </div>

              <div className="transition-transform duration-200 group-hover:scale-110 group-hover:-rotate-2">
                <SuspectAvatar suspectId={series.mascot} className="w-32 h-32" />
              </div>

              <h2 className="min-h-[3.75rem] flex items-center justify-center font-display font-bold text-2xl text-slate-900 leading-snug">
                {series.title}
              </h2>

              <p className="min-h-[2.75rem] flex items-center justify-center font-semibold text-slate-700 text-sm md:text-base leading-snug">
                {series.tagline}
              </p>

              {/* Progress + Clear CTA */}
              <div className="w-full mt-auto pt-2 space-y-2.5">
                <div className="w-full h-2 rounded-full bg-white/70 overflow-hidden">
                  <div
                    className="h-full bg-amber-400 rounded-full transition-all"
                    style={{ width: `${pct}%` }}
                  />
                </div>
                <div className="w-full min-h-[48px] rounded-2xl bg-white/95 group-hover:bg-slate-900 group-hover:text-white border border-slate-200/80 font-display font-bold text-slate-900 text-base flex items-center justify-center gap-2 shadow-sm transition-colors duration-150">
                  <span>Open {series.episodes.length} Cases</span>
                  <span
                    aria-hidden="true"
                    className="transition-transform duration-150 group-hover:translate-x-1"
                  >
                    →
                  </span>
                </div>
              </div>
            </motion.button>
          );
        })}
      </div>

      {onResetAll && (
        <div className="mt-8 flex justify-center">
          {!confirmReset ? (
            <button
              type="button"
              disabled={totalStars === 0}
              onClick={() => setConfirmReset(true)}
              className={`min-h-[48px] px-5 rounded-2xl border-2 font-display font-bold text-sm shadow-sm transition-all duration-150 flex items-center gap-2 ${
                totalStars > 0
                  ? 'bg-white/95 hover:bg-rose-50 border-slate-200 hover:border-rose-300 text-slate-700 hover:text-rose-800 hover:-translate-y-0.5 hover:scale-105 hover:shadow-md active:scale-95'
                  : 'bg-white/50 border-slate-200/70 text-slate-400 cursor-not-allowed'
              }`}
            >
              <span aria-hidden="true">↺</span>
              <span>
                {totalStars > 0
                  ? 'Reset All Solved Cases'
                  : 'All Cases Ready to Solve'}
              </span>
            </button>
          ) : (
            <div className="flex flex-wrap items-center justify-center gap-2.5 px-4 py-2.5 rounded-2xl bg-rose-50 border-2 border-rose-200 shadow-sm">
              <span className="font-display font-bold text-sm text-rose-900">
                Reset all stars and solved cases?
              </span>
              <button
                type="button"
                onClick={() => {
                  onResetAll();
                  setConfirmReset(false);
                }}
                className="min-h-[40px] px-4 rounded-xl bg-rose-500 hover:bg-rose-600 text-white font-display font-bold text-sm shadow-sm transition-transform hover:scale-105 active:scale-95"
              >
                Yes, Reset All
              </button>
              <button
                type="button"
                onClick={() => setConfirmReset(false)}
                className="min-h-[40px] px-3.5 rounded-xl bg-white hover:bg-slate-100 border border-slate-200 text-slate-700 font-display font-bold text-sm"
              >
                Cancel
              </button>
            </div>
          )}
        </div>
      )}
    </main>
  );
}
