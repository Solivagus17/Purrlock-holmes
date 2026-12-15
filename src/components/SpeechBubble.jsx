import React, { useState } from 'react';
import { motion } from 'framer-motion';

export default function SpeechBubble({
  suspectName,
  dialogue,
  childIntent,
  lastUserText = '',
  isThinking,
  speaking,
  loadingAudio = false,
  replySource = '',
  history = [],
  textSizeClass = 'text-lg',
  onReplay,
  onStopSpeaking,
}) {
  const [showHistory, setShowHistory] = useState(false);

  return (
    <div className="w-full space-y-2">
      {/* Kid's actual transcript / question */}
      {(lastUserText || (childIntent && !isThinking)) && (
        <motion.div
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex flex-wrap items-center gap-2"
        >
          {lastUserText && (
            <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-2xl bg-sky-100 border-2 border-sky-300 text-sky-950 font-bold text-xs md:text-sm shadow-xs">
              <span aria-hidden="true">🧒</span>
              <span>You: &ldquo;{lastUserText}&rdquo;</span>
            </span>
          )}
          {!lastUserText && childIntent && !isThinking && (
            <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-sky-100 border border-sky-300 text-sky-900 font-semibold text-xs md:text-sm">
              <span aria-hidden="true">💬</span>
              <span>{childIntent}</span>
            </span>
          )}
        </motion.div>
      )}

      {/* Suspect reply bubble */}
      <div
        aria-live="polite"
        aria-atomic="true"
        className="relative bg-white rounded-3xl p-5 shadow-md border-4 border-slate-200"
      >
        <div className="flex items-start justify-between gap-3">
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 mb-1">
              <p className="text-xs font-extrabold uppercase tracking-wider text-slate-500">
                {suspectName}
              </p>
              {replySource && !isThinking && (
                <span className="text-[11px] font-bold px-2 py-0.5 rounded-full bg-slate-100 text-slate-500">
                  {replySource === 'groq' ? 'Smart AI' : 'Story Mode'}
                </span>
              )}
            </div>

            {isThinking ? (
              <div
                aria-label={`${suspectName} is thinking`}
                className="flex items-center gap-2 py-2"
              >
                <span className="w-3.5 h-3.5 rounded-full bg-amber-400 animate-bounce-soft" />
                <span
                  className="w-3.5 h-3.5 rounded-full bg-sky-400 animate-bounce-soft"
                  style={{ animationDelay: '0.2s' }}
                />
                <span
                  className="w-3.5 h-3.5 rounded-full bg-violet-400 animate-bounce-soft"
                  style={{ animationDelay: '0.4s' }}
                />
              </div>
            ) : (
              <p
                className={`font-display font-semibold text-slate-800 ${textSizeClass}`}
              >
                &ldquo;{dialogue}&rdquo;
              </p>
            )}
          </div>

          {!isThinking && dialogue && (
            <button
              type="button"
              onClick={speaking ? onStopSpeaking : onReplay}
              aria-label={speaking ? 'Stop speaking' : 'Hear reply again'}
              title={speaking ? 'Stop speaking' : 'Hear reply again'}
              className={`shrink-0 min-h-[56px] min-w-[56px] rounded-2xl border-2 flex items-center justify-center text-2xl transition-transform active:scale-95 ${
                speaking
                  ? 'bg-amber-200 border-amber-400'
                  : loadingAudio
                    ? 'bg-sky-50 border-sky-300 animate-pulse'
                    : 'bg-slate-50 hover:bg-amber-50 border-slate-200'
              }`}
            >
              <span aria-hidden="true">
                {speaking ? '⏹️' : loadingAudio ? '⏳' : '🔊'}
              </span>
            </button>
          )}
        </div>

        {history.length > 0 && (
          <div className="mt-3 pt-2.5 border-t border-slate-100 flex justify-end">
            <button
              type="button"
              onClick={() => setShowHistory((v) => !v)}
              className="text-xs font-bold text-slate-500 hover:text-slate-800 px-2.5 py-1 rounded-lg hover:bg-slate-100"
            >
              {showHistory
                ? 'Hide Chat Log ▲'
                : `Chat Log (${Math.ceil(history.length / 2)}) ▼`}
            </button>
          </div>
        )}

        {showHistory && history.length > 0 && (
          <div className="mt-2 max-h-40 overflow-y-auto space-y-1.5 pr-1 text-sm border-t border-slate-100 pt-2">
            {history.map((item, idx) => (
              <div
                key={idx}
                className={`px-3 py-1.5 rounded-xl ${
                  item.role === 'user'
                    ? 'bg-sky-50 text-sky-900 font-semibold'
                    : 'bg-amber-50/70 text-slate-800'
                }`}
              >
                <span className="font-bold mr-1">
                  {item.role === 'user' ? 'You:' : `${suspectName}:`}
                </span>
                <span>{item.content}</span>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
