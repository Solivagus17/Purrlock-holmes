import React, { useState } from 'react';

export default function MicButton({
  supported,
  listening,
  liveTranscript = '',
  disabled,
  holdMode,
  onToggleHoldMode,
  onStart,
  onStop,
  onSubmitText,
}) {
  const [typedQuestion, setTypedQuestion] = useState('');

  const handleTapClick = () => {
    if (disabled) return;
    if (listening) {
      onStop();
    } else {
      onStart();
    }
  };

  const handleHoldStart = (e) => {
    if (disabled || !holdMode) return;
    e.preventDefault();
    if (!listening) onStart();
  };

  const handleHoldEnd = (e) => {
    if (!holdMode) return;
    e.preventDefault();
    if (listening) onStop();
  };

  const handleTextSubmit = (e) => {
    e.preventDefault();
    const trimmed = typedQuestion.trim();
    if (!trimmed || disabled || listening) return;
    onSubmitText(trimmed);
    setTypedQuestion('');
  };

  return (
    <div className="flex flex-col gap-2.5 w-full">
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5 w-full">
        {supported && (
          <div className="relative flex items-center justify-center shrink-0">
            {listening && (
              <span
                aria-hidden="true"
                className="absolute inset-0 rounded-full bg-emerald-300/60 animate-pulse-ring pointer-events-none"
              />
            )}

            <button
              type="button"
              disabled={disabled}
              onClick={holdMode ? undefined : handleTapClick}
              onPointerDown={holdMode ? handleHoldStart : undefined}
              onPointerUp={holdMode ? handleHoldEnd : undefined}
              onPointerLeave={holdMode && listening ? handleHoldEnd : undefined}
              onKeyDown={
                holdMode
                  ? (e) => {
                      if (
                        (e.key === ' ' || e.key === 'Enter') &&
                        !listening &&
                        !disabled
                      ) {
                        e.preventDefault();
                        onStart();
                      }
                    }
                  : undefined
              }
              onKeyUp={
                holdMode
                  ? (e) => {
                      if ((e.key === ' ' || e.key === 'Enter') && listening) {
                        e.preventDefault();
                        onStop();
                      }
                    }
                  : undefined
              }
              aria-label={
                listening
                  ? "I'm done talking, send my question"
                  : holdMode
                    ? 'Hold to talk'
                    : 'Tap to talk'
              }
              aria-pressed={listening}
              className={`relative z-10 w-full sm:w-auto min-h-[60px] px-6 py-3 rounded-full font-display font-bold text-lg shadow-lg hover:shadow-xl hover:-translate-y-0.5 hover:scale-105 border-4 transition-all duration-150 active:scale-95 flex items-center justify-center gap-2.5 ${
                listening
                  ? 'bg-emerald-500 hover:bg-emerald-600 border-emerald-200 text-white'
                  : 'bg-sky-500 hover:bg-sky-600 border-sky-200 text-white'
              } ${disabled ? 'opacity-60 cursor-not-allowed' : ''}`}
            >
              <span className="text-2xl" aria-hidden="true">
                {listening ? '✅' : '🎙️'}
              </span>
              <span>
                {listening
                  ? holdMode
                    ? 'Let go to send'
                    : "I'm done!"
                  : holdMode
                    ? 'Hold to Talk'
                    : 'Tap to Talk'}
              </span>
            </button>
          </div>
        )}

        {/* Always-available text input right alongside the mic */}
        {!listening && (
          <form
            onSubmit={handleTextSubmit}
            className="flex-1 flex gap-2 bg-white/95 p-1.5 rounded-2xl border-2 border-slate-200 shadow-sm"
          >
            <input
              type="text"
              value={typedQuestion}
              onChange={(e) => setTypedQuestion(e.target.value)}
              placeholder={
                supported ? 'Or type a question...' : 'Ask a question...'
              }
              aria-label="Ask the suspect a question by typing"
              disabled={disabled}
              className="flex-1 min-w-0 min-h-[44px] px-3 rounded-xl bg-slate-50 border border-slate-200 text-sm md:text-base font-semibold text-slate-800 placeholder:text-slate-400"
            />
            <button
              type="submit"
              disabled={disabled || !typedQuestion.trim()}
              className="min-h-[44px] px-4 rounded-xl bg-sky-500 hover:bg-sky-600 disabled:opacity-45 text-white font-display font-bold text-sm md:text-base shadow-sm transition-all duration-150 hover:scale-105 active:scale-95"
            >
              Ask
            </button>
          </form>
        )}
      </div>

      {/* Zero-pressure status / mic mode toggle */}
      {supported && (
        <div
          className="min-h-[28px] flex items-center justify-start"
          aria-live="polite"
        >
          {listening ? (
            <div className="w-full flex flex-col gap-1.5 px-4 py-2 rounded-2xl bg-emerald-50 border-2 border-emerald-300 text-emerald-950">
              <div className="flex items-center gap-2.5 font-display font-semibold text-sm">
                <span className="flex items-end gap-1 h-3.5" aria-hidden="true">
                  <span className="w-1.5 h-2 bg-emerald-600 rounded-full animate-bounce-soft" />
                  <span
                    className="w-1.5 h-3.5 bg-emerald-500 rounded-full animate-bounce-soft"
                    style={{ animationDelay: '0.2s' }}
                  />
                  <span
                    className="w-1.5 h-2.5 bg-emerald-600 rounded-full animate-bounce-soft"
                    style={{ animationDelay: '0.4s' }}
                  />
                </span>
                <span>I&apos;m listening... take your time</span>
              </div>
              <p className="text-sm md:text-base font-bold text-slate-800 bg-white/85 rounded-xl px-3 py-1.5 border border-emerald-200">
                {liveTranscript ? (
                  <>
                    <span className="text-emerald-700 mr-1.5">You&apos;re saying:</span>
                    <span>&ldquo;{liveTranscript}&rdquo;</span>
                  </>
                ) : (
                  <span className="text-slate-400 font-semibold">
                    Start speaking whenever you&apos;re ready...
                  </span>
                )}
              </p>
            </div>
          ) : (
            <button
              type="button"
              onClick={onToggleHoldMode}
              className="text-xs font-semibold text-slate-600 hover:text-slate-900 px-3 py-1 rounded-full bg-white/80 hover:bg-white border border-slate-200 transition-colors"
            >
              Mic mode: {holdMode ? 'Hold to Talk' : 'Tap to Talk'} · Switch
            </button>
          )}
        </div>
      )}
    </div>
  );
}
