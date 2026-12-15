import React from 'react';

export default function TopBar({
  screen,
  seriesTitle,
  caseTitle,
  showBack = true,
  onBack,
  onGoHome,
  onGoSeries,
  muted,
  onToggleMute,
  onOpenSettings,
  totalStars = 0,
  groqConnected = false,
}) {
  const showHomeShortcut = screen !== 'Splash' && screen !== 'SeriesSelect';

  return (
    <header className="w-full max-w-6xl mx-auto px-4 pt-3 pb-2 flex flex-wrap items-center justify-between gap-2">
      {/* Left Navigation: Back + Home + Breadcrumb */}
      <div className="flex items-center gap-2 min-w-0">
        {showBack && (
          <button
            type="button"
            onClick={onBack}
            aria-label="Go back"
            className="min-h-[52px] min-w-[52px] px-3.5 rounded-2xl bg-white/95 hover:bg-white shadow-sm hover:shadow-md hover:-translate-y-0.5 hover:scale-105 border-2 border-slate-200 hover:border-slate-300 flex items-center justify-center gap-1.5 font-display font-bold text-slate-800 text-base transition-all duration-150 active:scale-95"
          >
            <svg
              className="w-5 h-5"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="3"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M15 18l-6-6 6-6" />
            </svg>
            <span className="hidden sm:inline">Back</span>
          </button>
        )}

        {showHomeShortcut && (
          <button
            type="button"
            onClick={onGoHome}
            aria-label="All Series"
            title="All Series"
            className="min-h-[52px] px-3.5 rounded-2xl bg-white/95 hover:bg-white shadow-sm hover:shadow-md hover:-translate-y-0.5 hover:scale-105 border-2 border-slate-200 hover:border-slate-300 flex items-center justify-center gap-1.5 font-display font-bold text-slate-700 text-base transition-all duration-150 active:scale-95"
          >
            <span aria-hidden="true">🏠</span>
            <span className="hidden md:inline">Series</span>
          </button>
        )}

        {/* Breadcrumb trail on medium+ viewports */}
        {seriesTitle && screen !== 'SeriesSelect' && (
          <nav
            aria-label="Location breadcrumb"
            className="hidden lg:flex items-center gap-1.5 px-3 py-1.5 rounded-2xl bg-white/75 border border-slate-200 text-sm font-semibold text-slate-600 max-w-md truncate"
          >
            <button
              type="button"
              onClick={onGoSeries}
              className="hover:text-slate-900 underline-offset-2 hover:underline truncate"
            >
              {seriesTitle}
            </button>
            {caseTitle && (screen === 'Intro' || screen === 'Game' || screen === 'Win') && (
              <>
                <span aria-hidden="true" className="text-slate-400">
                  ›
                </span>
                <span className="text-slate-900 font-bold truncate">
                  {caseTitle}
                </span>
              </>
            )}
          </nav>
        )}
      </div>

      {/* Right Controls: Stars, Voice & Setup, Sound Toggle */}
      <div className="flex items-center gap-2">
        <div
          aria-label={`Total stars earned: ${totalStars}`}
          className="min-h-[52px] px-4 rounded-2xl bg-amber-100 border-2 border-amber-300 shadow-sm flex items-center gap-1.5 font-display font-bold text-lg text-amber-900"
        >
          <span className="text-xl" aria-hidden="true">
            ⭐
          </span>
          <span>{totalStars}</span>
        </div>

        <button
          type="button"
          onClick={onOpenSettings}
          aria-label="Speaker voice and sound settings"
          className="min-h-[52px] px-3.5 rounded-2xl bg-white/95 hover:bg-white shadow-sm hover:shadow-md hover:-translate-y-0.5 hover:scale-105 border-2 border-slate-200 hover:border-sky-300 flex items-center gap-1.5 font-display font-bold text-slate-800 text-base transition-all duration-150 active:scale-95"
        >
          <span className="text-lg" aria-hidden="true">
            🎙️
          </span>
          <span className="hidden sm:inline">Voices</span>
          <span
            title={groqConnected ? 'Studio voices & smart replies active' : 'Standard story mode'}
            className={`w-2.5 h-2.5 rounded-full ${
              groqConnected ? 'bg-emerald-500' : 'bg-amber-400'
            }`}
          />
        </button>

        <button
          type="button"
          onClick={onToggleMute}
          aria-label={muted ? 'Turn sound on' : 'Turn sound off'}
          aria-pressed={muted}
          className={`min-h-[52px] min-w-[52px] px-3.5 rounded-2xl shadow-sm hover:shadow-md hover:-translate-y-0.5 hover:scale-105 border-2 flex items-center justify-center gap-1.5 font-display font-bold text-base transition-all duration-150 active:scale-95 ${
            muted
              ? 'bg-rose-50 border-rose-200 text-rose-800'
              : 'bg-white/95 hover:bg-white border-slate-200 text-slate-800'
          }`}
        >
          <span className="text-xl" aria-hidden="true">
            {muted ? '🔇' : '🔊'}
          </span>
          <span className="hidden sm:inline">{muted ? 'Muted' : 'Sound'}</span>
        </button>
      </div>
    </header>
  );
}
