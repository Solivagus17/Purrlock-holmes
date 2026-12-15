import React from 'react';
import { AnimatePresence } from 'framer-motion';
import ClueCard from './ClueCard.jsx';

export default function ClueBoard({
  episode,
  revealedClaimIds,
  selectedClueIds,
  caughtPairs,
  contradictionsToWin,
  gentleNotice,
  onToggleClue,
  onClearSelection,
  onCaughtYou,
}) {
  const revealedClaims = episode.claims.filter((c) =>
    revealedClaimIds.includes(c.id)
  );

  const caughtClaimIds = new Set(
    caughtPairs.flatMap((pairKey) => pairKey.split('::'))
  );

  const canPressCaughtYou = selectedClueIds.length === 2;

  return (
    <section
      aria-label="Clue Board"
      className="h-full flex flex-col bg-white/90 rounded-3xl p-4 md:p-5 border-4 border-amber-200 shadow-lg"
    >
      <div className="flex items-center justify-between gap-2 mb-3">
        <h2 className="font-display font-bold text-xl md:text-2xl text-slate-800 flex items-center gap-2">
          <span aria-hidden="true">📋</span>
          <span>Clue Board</span>
        </h2>

        <div className="flex items-center gap-2">
          {selectedClueIds.length > 0 && onClearSelection && (
            <button
              type="button"
              onClick={onClearSelection}
              className="px-2.5 py-1 rounded-full bg-slate-100 hover:bg-slate-200 font-display font-bold text-xs text-slate-700"
            >
              Clear ({selectedClueIds.length})
            </button>
          )}
          <span className="px-3 py-1 rounded-full bg-amber-100 border border-amber-300 font-display font-bold text-sm text-amber-900">
            {contradictionsToWin > 1
              ? `${caughtPairs.length}/${contradictionsToWin} fibs`
              : `${revealedClaims.length}/${episode.claims.length} clues`}
          </span>
        </div>
      </div>

      {gentleNotice && (
        <div
          role="status"
          aria-live="polite"
          className="mb-3 px-4 py-2.5 rounded-2xl bg-amber-100 border-2 border-amber-300 font-display font-semibold text-amber-950 text-center text-base"
        >
          {gentleNotice}
        </div>
      )}

      <div className="flex-1 overflow-y-auto space-y-3 pr-1 min-h-[160px] max-h-[52vh]">
        {revealedClaims.length === 0 ? (
          <div className="h-full min-h-[160px] rounded-2xl border-2 border-dashed border-slate-300 bg-slate-50/70 flex flex-col items-center justify-center p-6 text-center">
            <span className="text-4xl mb-2" aria-hidden="true">
              🔍
            </span>
            <p className="font-display font-semibold text-slate-600 text-lg">
              Ask a question to pin your first clue!
            </p>
          </div>
        ) : (
          <AnimatePresence>
            {revealedClaims.map((claim) => (
              <ClueCard
                key={claim.id}
                claim={claim}
                selected={selectedClueIds.includes(claim.id)}
                caught={caughtClaimIds.has(claim.id)}
                onToggle={onToggleClue}
              />
            ))}
          </AnimatePresence>
        )}
      </div>

      <div className="pt-4 mt-3 border-t-2 border-slate-100">
        {revealedClaims.length >= 2 && (
          <p className="text-center text-sm font-bold text-slate-600 mb-2">
            {canPressCaughtYou
              ? 'Ready! Tap Caught You! below!'
              : `Tap ${2 - selectedClueIds.length} clue${
                  2 - selectedClueIds.length === 1 ? '' : 's'
                } that don’t match!`}
          </p>
        )}

        <button
          type="button"
          disabled={!canPressCaughtYou}
          onClick={onCaughtYou}
          className={`w-full min-h-[64px] rounded-3xl font-display font-bold text-xl md:text-2xl shadow-md transition-all active:scale-95 flex items-center justify-center gap-2 ${
            canPressCaughtYou
              ? 'bg-amber-400 hover:bg-amber-500 text-slate-900 border-4 border-amber-200 ring-4 ring-amber-200/70'
              : 'bg-slate-200 text-slate-500 cursor-not-allowed'
          }`}
        >
          <span aria-hidden="true">🎉</span>
          <span>Caught You!</span>
        </button>
      </div>
    </section>
  );
}
