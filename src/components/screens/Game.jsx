import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { SuspectAvatar } from '../Characters/Mascot.jsx';
import SpeechBubble from '../SpeechBubble.jsx';
import MicButton from '../MicButton.jsx';
import ClueBoard from '../ClueBoard.jsx';
import HintChips from '../HintChips.jsx';
import { usePatientVoice } from '../../hooks/usePatientVoice.js';
import { getDeterministicHints } from '../../engine/gameEngine.js';
import { askSuspect } from '../../engine/geminiClient.js';

const MOOD_BADGE = {
  calm: { label: 'Calm', emoji: '😊', cls: 'bg-emerald-50 text-emerald-800 border-emerald-200' },
  nervous: { label: 'Nervous!', emoji: '😅', cls: 'bg-amber-100 text-amber-900 border-amber-300' },
  busted: { label: 'Busted!', emoji: '😳', cls: 'bg-rose-100 text-rose-900 border-rose-300' },
};

export default function Game({
  state,
  dispatch,
  episode,
  ageBand,
  tts,
  onOpenIntro,
}) {
  const voice = usePatientVoice();
  const [showHints, setShowHints] = useState(true);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const idleTimerRef = useRef(null);

  const hints = useMemo(
    () =>
      getDeterministicHints(
        episode,
        state.revealedClaimIds,
        Math.max(ageBand.hintCount, 3)
      ),
    [episode, state.revealedClaimIds, ageBand.hintCount]
  );

  // Speak opening line on entering case
  useEffect(() => {
    tts.speak(episode.openingLine, { suspectId: episode.suspectId });
    return () => tts.stop();
  }, [episode.id]); // eslint-disable-line react-hooks/exhaustive-deps

  // Gentle auto-reveal of Biscuit's HintChips after inactivity
  const resetIdleTimer = useCallback(() => {
    if (idleTimerRef.current) clearTimeout(idleTimerRef.current);
    idleTimerRef.current = setTimeout(() => {
      setShowHints(true);
    }, ageBand.hintDelayMs);
  }, [ageBand.hintDelayMs]);

  useEffect(() => {
    if (voice.listening || state.isThinking) {
      if (idleTimerRef.current) clearTimeout(idleTimerRef.current);
      return undefined;
    }
    resetIdleTimer();
    return () => {
      if (idleTimerRef.current) clearTimeout(idleTimerRef.current);
    };
  }, [
    voice.listening,
    state.isThinking,
    state.revealedClaimIds.length,
    resetIdleTimer,
  ]);

  const sendQuestion = useCallback(
    async (rawQuestion, preferredClaimId = null) => {
      const text = (rawQuestion || '').trim();
      if (!text) {
        const gentle = 'Want to try again? Take your time!';
        dispatch({ type: 'SET_GENTLE_NOTICE', message: gentle });
        tts.speak(gentle, { suspectId: episode.suspectId });
        return;
      }

      tts.stop();
      dispatch({ type: 'SET_THINKING', value: true, userText: text });

      const reply = await askSuspect({
        rawTranscript: text,
        episode,
        ageBand,
        revealedClaimIds: state.revealedClaimIds,
        recentHistory: state.history,
        preferredClaimId,
      });

      dispatch({
        type: 'APPLY_SUSPECT_REPLY',
        reply,
        userText: text,
        userSummary: reply.child_intent_summary,
      });

      tts.speak(reply.dialogue, { suspectId: episode.suspectId });
    },
    [ageBand, dispatch, episode, state.history, state.revealedClaimIds, tts]
  );

  const handleStartListening = () => {
    tts.stop();
    dispatch({ type: 'SET_GENTLE_NOTICE', message: '' });
    voice.start();
  };

  const handleStopListening = () => {
    const captured = voice.stop();
    voice.reset();
    sendQuestion(captured);
  };

  const handleSelectHint = (hint) => {
    sendQuestion(hint.text, hint.isBoardHint ? null : hint.id);
  };

  const handleCaughtYou = () => {
    tts.stop();
    dispatch({ type: 'CHECK_CAUGHT_YOU' });
  };

  const handleClearSelection = () => {
    state.selectedClueIds.forEach((id) =>
      dispatch({ type: 'TOGGLE_SELECT_CLUE', claimId: id })
    );
  };

  // Speak gentle feedback when a non-winning match or friendly nudge happens
  useEffect(() => {
    if (
      state.gentleNotice &&
      (state.gentleNotice.startsWith('Hmm,') ||
        state.gentleNotice.startsWith('Awesome catch!'))
    ) {
      tts.speak(state.gentleNotice, { suspectId: episode.suspectId });
    }
  }, [state.gentleNotice]); // eslint-disable-line react-hooks/exhaustive-deps

  const moodInfo = MOOD_BADGE[state.mood] || MOOD_BADGE.calm;
  const newCluePinned =
    state.gentleNotice === 'New clue pinned to your board!';

  return (
    <main className="max-w-6xl mx-auto px-4 pb-28 lg:pb-6 pt-1">
      {/* Compact Case Status & Navigation Strip */}
      <div className="mb-3 rounded-2xl bg-white/85 border-2 border-slate-200/80 px-4 py-2 shadow-sm flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2.5 min-w-0">
          <h1 className="font-display font-bold text-lg md:text-xl text-slate-900 truncate">
            {episode.caseTitle}
          </h1>
          <span
            className={`shrink-0 px-2.5 py-0.5 rounded-full border text-xs font-extrabold ${moodInfo.cls}`}
          >
            {moodInfo.emoji} {moodInfo.label}
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-2 text-xs font-bold">
          <span className="px-2.5 py-1 rounded-full bg-amber-100 text-amber-900">
            📋 Clues: {state.revealedClaimIds.length}/{episode.claims.length}
          </span>
          <span className="px-2.5 py-1 rounded-full bg-emerald-100 text-emerald-900">
            🎉 Fibs Caught: {state.caughtPairs.length}/
            {ageBand.contradictionsToWin}
          </span>
          {onOpenIntro && (
            <button
              type="button"
              onClick={() => {
                tts.stop();
                onOpenIntro();
              }}
              className="px-3 py-1 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-700 transition-transform hover:scale-105"
            >
              📖 Story Intro
            </button>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
        {/* LEFT COLUMN: Suspect + Speech + Upfront Questions + Mic */}
        <div className="lg:col-span-7 flex flex-col gap-3">
          {/* Suspect Avatar side-by-side with SpeechBubble so everything fits above the fold */}
          <div className="flex flex-col sm:flex-row items-center sm:items-start gap-3">
            <SuspectAvatar
              suspectId={episode.suspectId}
              mood={state.mood}
              speaking={tts.speaking}
              mouthOpen={tts.mouthOpen}
              className="w-28 h-28 sm:w-32 sm:h-32 shrink-0"
            />

            <div className="flex-1 w-full min-w-0">
              <SpeechBubble
                suspectName={episode.suspect}
                dialogue={state.dialogue}
                childIntent={state.childIntent}
                lastUserText={state.lastUserText}
                isThinking={state.isThinking}
                speaking={tts.speaking}
                loadingAudio={tts.loadingAudio}
                replySource={state.replySource}
                history={state.history}
                textSizeClass={ageBand.bubbleTextSize}
                onReplay={() =>
                  tts.speak(state.dialogue, { suspectId: episode.suspectId })
                }
                onStopSpeaking={() => tts.stop()}
              />
            </div>
          </div>

          {/* Upfront short questions right in view — zero scrolling required */}
          <HintChips
            hints={hints}
            visible={showHints}
            onShowHints={() => setShowHints((v) => !v)}
            onSelectHint={handleSelectHint}
            wearingHat={state.seriesId === 'series3'}
            disabled={state.isThinking || voice.listening}
          />

          <MicButton
            supported={voice.supported}
            listening={voice.listening}
            liveTranscript={voice.transcript}
            disabled={state.isThinking}
            holdMode={state.holdMode}
            onToggleHoldMode={() => dispatch({ type: 'TOGGLE_HOLD_MODE' })}
            onStart={handleStartListening}
            onStop={handleStopListening}
            onSubmitText={(txt) => sendQuestion(txt)}
          />
        </div>

        {/* RIGHT COLUMN (Desktop / Tablet): Clue Board */}
        <div className="hidden lg:block lg:col-span-5 sticky top-4">
          <ClueBoard
            episode={episode}
            revealedClaimIds={state.revealedClaimIds}
            selectedClueIds={state.selectedClueIds}
            caughtPairs={state.caughtPairs}
            contradictionsToWin={ageBand.contradictionsToWin}
            gentleNotice={state.gentleNotice}
            onToggleClue={(claimId) =>
              dispatch({ type: 'TOGGLE_SELECT_CLUE', claimId })
            }
            onClearSelection={handleClearSelection}
            onCaughtYou={handleCaughtYou}
          />
        </div>
      </div>

      {/* MOBILE COLLAPSIBLE BOTTOM DRAWER FOR CLUE BOARD */}
      <div className="lg:hidden fixed bottom-0 inset-x-0 z-30">
        <AnimatePresence>
          {drawerOpen && (
            <motion.div
              initial={{ y: '100%' }}
              animate={{ y: 0 }}
              exit={{ y: '100%' }}
              transition={{ type: 'spring', stiffness: 280, damping: 28 }}
              className="max-h-[75vh] overflow-y-auto px-3 pb-3 bg-amber-50/95 backdrop-blur-sm border-t-4 border-amber-300 shadow-2xl rounded-t-3xl"
            >
              <div className="flex justify-center py-2">
                <button
                  type="button"
                  onClick={() => setDrawerOpen(false)}
                  aria-label="Close Clue Board"
                  className="min-h-[48px] px-6 rounded-full bg-white border-2 border-amber-300 font-display font-bold text-slate-800"
                >
                  Hide Clues ⬇️
                </button>
              </div>
              <ClueBoard
                episode={episode}
                revealedClaimIds={state.revealedClaimIds}
                selectedClueIds={state.selectedClueIds}
                caughtPairs={state.caughtPairs}
                contradictionsToWin={ageBand.contradictionsToWin}
                gentleNotice={state.gentleNotice}
                onToggleClue={(claimId) =>
                  dispatch({ type: 'TOGGLE_SELECT_CLUE', claimId })
                }
                onClearSelection={handleClearSelection}
                onCaughtYou={handleCaughtYou}
              />
            </motion.div>
          )}
        </AnimatePresence>

        {!drawerOpen && (
          <div className="p-3 bg-white/95 border-t-2 border-amber-200 shadow-lg">
            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              className={`w-full min-h-[60px] rounded-3xl font-display font-bold text-lg flex items-center justify-center gap-3 shadow-md transition-all ${
                newCluePinned
                  ? 'bg-emerald-400 hover:bg-emerald-500 text-slate-900 ring-4 ring-emerald-200'
                  : 'bg-amber-400 hover:bg-amber-500 text-slate-900'
              }`}
            >
              <span aria-hidden="true">📋</span>
              <span>
                {newCluePinned
                  ? `New Clue! Open Board (${state.revealedClaimIds.length})`
                  : `Clue Board (${state.revealedClaimIds.length} clues · ${state.caughtPairs.length}/${ageBand.contradictionsToWin} fibs)`}
              </span>
              <span aria-hidden="true">⬆️</span>
            </button>
          </div>
        )}
      </div>
    </main>
  );
}
