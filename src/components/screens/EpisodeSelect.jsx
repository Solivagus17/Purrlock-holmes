import React from 'react';
import { motion } from 'framer-motion';
import { getAgeBand } from '../../config/ageBands.js';
import { SuspectAvatar } from '../Characters/Mascot.jsx';

export default function EpisodeSelect({
  series,
  starsByEpisode,
  isEpisodeUnlocked,
  onStartEpisode,
}) {
  const ageBand = getAgeBand(series.id);
  const firstUnsolvedIdx = series.episodes.findIndex(
    (ep) => !(starsByEpisode[ep.id] > 0)
  );

  return (
    <main className="max-w-4xl mx-auto px-4 py-6">
      <div className="text-center mb-6 space-y-2">
        <span
          className={`inline-block px-3.5 py-1 rounded-full text-xs font-extrabold uppercase tracking-wider border ${ageBand.theme.softBadge}`}
        >
          {ageBand.ageHint} · Catch {ageBand.contradictionsToWin} fib
          {ageBand.contradictionsToWin > 1 ? 's' : ''} per case
        </span>
        <h1 className="font-display font-bold text-3xl md:text-4xl text-slate-900">
          {series.title}
        </h1>
        <p className="font-semibold text-slate-600 text-base md:text-lg">
          Pick any mystery below to start investigating!
        </p>
      </div>

      <div className="space-y-4">
        {series.episodes.map((ep, idx) => {
          const unlocked = isEpisodeUnlocked(series, idx);
          const stars = starsByEpisode[ep.id] || 0;
          const isUpNext = idx === firstUnsolvedIdx;

          return (
            <motion.button
              key={ep.id}
              type="button"
              disabled={!unlocked}
              initial={{ opacity: 0, x: -12 }}
              animate={{ opacity: 1, x: 0 }}
              whileHover={{ y: -5, scale: 1.02 }}
              whileTap={{ scale: 0.985 }}
              transition={{
                opacity: { delay: idx * 0.08, duration: 0.25 },
                y: { type: 'spring', stiffness: 320, damping: 20 },
                scale: { type: 'spring', stiffness: 340, damping: 20 },
              }}
              onClick={() => onStartEpisode(ep.id)}
              className={`group w-full min-h-[116px] p-5 rounded-3xl border-4 shadow-md hover:shadow-xl flex items-center gap-4 text-left transition-shadow cursor-pointer ${
                isUpNext
                  ? 'bg-white hover:bg-amber-50/80 border-amber-300 hover:border-amber-400'
                  : 'bg-white hover:bg-amber-50/70 border-slate-200 hover:border-amber-300'
              }`}
            >
              <div className="shrink-0 transition-transform duration-200 group-hover:scale-110">
                <SuspectAvatar
                  suspectId={ep.suspectId}
                  className="w-20 h-20"
                />
              </div>

              <div className="flex-1 min-w-0">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-xs font-extrabold uppercase tracking-wider text-slate-500">
                    Case {ep.episodeNumber}
                  </span>
                  {isUpNext && (
                    <span className="px-2.5 py-0.5 rounded-full bg-amber-100 border border-amber-300 text-amber-900 text-xs font-extrabold">
                      Up Next ✨
                    </span>
                  )}
                  {stars > 0 && (
                    <span className="px-2.5 py-0.5 rounded-full bg-emerald-100 border border-emerald-300 text-emerald-900 text-xs font-extrabold">
                      Solved
                    </span>
                  )}
                </div>
                <h2 className="font-display font-bold text-xl md:text-2xl text-slate-900 leading-snug mt-0.5">
                  {ep.caseTitle}
                </h2>
                <p className="font-semibold text-slate-600 text-sm md:text-base">
                  Suspect: {ep.suspect}
                </p>
              </div>

              <div className="shrink-0 flex flex-col items-end gap-1.5">
                <div
                  className="text-xl tracking-widest"
                  aria-label={`${stars} of 3 stars`}
                >
                  {'⭐'.repeat(stars)}
                  {'☆'.repeat(3 - stars)}
                </div>
                <span className="px-4 py-1.5 rounded-full bg-amber-400 group-hover:bg-amber-500 text-slate-900 font-display font-bold text-base shadow-sm transition-transform duration-150 group-hover:scale-105">
                  {stars > 0 ? 'Replay' : 'Play! →'}
                </span>
              </div>
            </motion.button>
          );
        })}
      </div>
    </main>
  );
}
