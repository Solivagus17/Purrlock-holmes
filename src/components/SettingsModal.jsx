import React, { useState } from 'react';
import {
  GROQ_CHAT_MODELS,
  getGroqModel,
  getGroqStatus,
  getRuntimeGroqKey,
  setRuntimeGroqKey,
  setRuntimeGroqModel,
  testGroqConnection,
} from '../engine/groqConfig.js';
import { getVoiceQualityLabel } from '../hooks/useTTS.js';

const SPEED_OPTIONS = [
  { label: 'Gentle (0.9x)', value: 0.9 },
  { label: 'Natural (1.0x)', value: 1.0 },
  { label: 'Brisk (1.1x)', value: 1.1 },
];

export default function SettingsModal({
  open,
  initialTab = 'voice',
  onClose,
  tts,
  currentSuspectId = 'narrator',
  totalStars = 0,
  onResetAll,
  onGroqKeyChange,
}) {
  const [tab, setTab] = useState(initialTab);
  const [keyInput, setKeyInput] = useState(() => getRuntimeGroqKey());
  const [showKey, setShowKey] = useState(false);
  const [selectedModel, setSelectedModel] = useState(() => getGroqModel());
  const [testingKey, setTestingKey] = useState(false);
  const [keyStatusMsg, setKeyStatusMsg] = useState({ type: '', text: '' });
  const [confirmReset, setConfirmReset] = useState(false);

  React.useEffect(() => {
    if (open) {
      setTab(initialTab);
      setKeyInput(getRuntimeGroqKey());
      setSelectedModel(getGroqModel());
      setKeyStatusMsg({ type: '', text: '' });
      setConfirmReset(false);
    }
  }, [open, initialTab]);

  if (!open) return null;

  const groqStatus = getGroqStatus();

  const handleSaveAndTest = async (e) => {
    e.preventDefault();
    const trimmed = keyInput.trim();
    setRuntimeGroqModel(selectedModel);

    if (!trimmed) {
      setRuntimeGroqKey('');
      onGroqKeyChange?.();
      setKeyStatusMsg({
        type: 'info',
        text: 'Cleared browser API key. Using Offline Story Mode.',
      });
      return;
    }

    setRuntimeGroqKey(trimmed);
    onGroqKeyChange?.();
    setTestingKey(true);
    setKeyStatusMsg({ type: 'info', text: 'Testing connection to Groq...' });

    const result = await testGroqConnection();
    setTestingKey(false);

    if (result.ok) {
      setKeyStatusMsg({
        type: 'success',
        text: `Connected! Model "${result.model}" and Orpheus voice are ready.`,
      });
    } else {
      setKeyStatusMsg({
        type: 'error',
        text: `Saved in browser, but test failed: ${result.error}`,
      });
    }
  };

  const handleClearKey = () => {
    setKeyInput('');
    setRuntimeGroqKey('');
    onGroqKeyChange?.();
    setKeyStatusMsg({
      type: 'info',
      text: 'Removed browser API key.',
    });
  };

  const handleTestSpeaker = () => {
    tts.speak(
      "Hi Detective! I'm ready to help you solve today's mystery!",
      { suspectId: currentSuspectId }
    );
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="settings-modal-title"
      className="fixed inset-0 z-50 bg-slate-900/55 backdrop-blur-sm flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div
        className="bg-white rounded-3xl max-w-lg w-full max-h-[90vh] overflow-y-auto p-6 text-left shadow-2xl border-4 border-sky-200 space-y-5"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between gap-3">
          <h2
            id="settings-modal-title"
            className="font-display font-bold text-2xl text-slate-900"
          >
            Sound &amp; Voice Setup
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close settings"
            className="min-h-[44px] min-w-[44px] rounded-2xl bg-slate-100 hover:bg-slate-200 font-display font-bold text-lg text-slate-700"
          >
            ✕
          </button>
        </div>

        {/* Tabs */}
        <div className="grid grid-cols-2 gap-2 p-1 rounded-2xl bg-slate-100">
          <button
            type="button"
            onClick={() => setTab('voice')}
            className={`min-h-[46px] rounded-xl font-display font-bold text-base transition-colors ${
              tab === 'voice'
                ? 'bg-white text-slate-900 shadow-sm'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            🔊 Speaker Voice
          </button>
          <button
            type="button"
            onClick={() => setTab('groq')}
            className={`min-h-[46px] rounded-xl font-display font-bold text-base transition-colors ${
              tab === 'groq'
                ? 'bg-white text-slate-900 shadow-sm'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            ✨ Smart Sound Key
          </button>
        </div>

        {tab === 'voice' ? (
          <div className="space-y-4">
            <div className="p-3.5 rounded-2xl bg-sky-50 border-2 border-sky-200 flex items-center justify-between gap-3">
              <div>
                <p className="text-xs font-extrabold uppercase tracking-wider text-sky-700">
                  Active Speaker
                </p>
                <p className="font-display font-bold text-slate-900 text-base">
                  {tts.activeEngineLabel || 'Browser Voice'}
                </p>
              </div>
              <button
                type="button"
                onClick={handleTestSpeaker}
                disabled={tts.loadingAudio}
                className="min-h-[48px] px-4 rounded-2xl bg-sky-500 hover:bg-sky-600 text-white font-display font-bold text-sm shadow-sm active:scale-95 disabled:opacity-60"
              >
                {tts.loadingAudio ? 'Loading...' : 'Test Voice 🔊'}
              </button>
            </div>

            {tts.lastTtsNote && (
              <div className="text-xs font-semibold text-amber-900 bg-amber-50 border border-amber-200 rounded-xl p-3 space-y-2">
                <p>{tts.lastTtsNote}</p>
                <a
                  href="https://console.groq.com/playground?model=canopylabs%2Forpheus-v1-english"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-amber-200/80 hover:bg-amber-300 text-amber-950 font-bold"
                >
                  Open Orpheus in Groq Console to Accept Terms ↗
                </a>
              </div>
            )}

            {/* Engine mode */}
            <div className="space-y-1.5">
              <label className="block font-display font-bold text-sm text-slate-700">
                Voice Source
              </label>
              <div className="grid grid-cols-3 gap-2">
                {[
                  { id: 'auto', label: 'Auto (Best)' },
                  { id: 'groq', label: 'Studio Voice' },
                  { id: 'browser', label: 'Browser' },
                ].map((opt) => {
                  const disabled = opt.id === 'groq' && !groqStatus.configured;
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      disabled={disabled}
                      onClick={() => tts.updatePrefs({ voiceEngine: opt.id })}
                      className={`min-h-[44px] px-2 rounded-xl border-2 font-display font-bold text-sm transition-colors ${
                        tts.prefs.voiceEngine === opt.id
                          ? 'bg-amber-100 border-amber-400 text-slate-900'
                          : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50'
                      } ${disabled ? 'opacity-45 cursor-not-allowed' : ''}`}
                    >
                      {opt.label}
                    </button>
                  );
                })}
              </div>
              {!groqStatus.configured && (
                <button
                  type="button"
                  onClick={() => setTab('groq')}
                  className="text-xs text-sky-700 hover:underline font-bold"
                >
                  + Add a free sound key in the &ldquo;Smart Sound Key&rdquo; tab for Studio Voices →
                </button>
              )}
            </div>

            {/* Studio character voice selector */}
            {groqStatus.configured && tts.prefs.voiceEngine !== 'browser' && (
              <div className="space-y-1.5">
                <label
                  htmlFor="orpheus-voice-select"
                  className="block font-display font-bold text-sm text-slate-700"
                >
                  Character Voice
                </label>
                <select
                  id="orpheus-voice-select"
                  value={tts.prefs.groqVoice}
                  onChange={(e) => tts.updatePrefs({ groqVoice: e.target.value })}
                  className="w-full min-h-[48px] px-3 rounded-2xl border-2 border-slate-200 bg-slate-50 font-semibold text-slate-800"
                >
                  <option value="auto">Auto (Unique voice per character)</option>
                  {tts.orpheusVoices.map((v) => (
                    <option key={v.id} value={v.id}>
                      {v.label} ({v.gender})
                    </option>
                  ))}
                </select>
              </div>
            )}

            {/* Browser voice selector */}
            <div className="space-y-1.5">
              <label
                htmlFor="browser-voice-select"
                className="block font-display font-bold text-sm text-slate-700"
              >
                Browser Fallback / Offline Voice
              </label>
              <select
                id="browser-voice-select"
                value={tts.prefs.browserVoiceURI}
                onChange={(e) =>
                  tts.updatePrefs({ browserVoiceURI: e.target.value })
                }
                className="w-full min-h-[48px] px-3 rounded-2xl border-2 border-slate-200 bg-slate-50 font-semibold text-slate-800"
              >
                <option value="auto">
                  Auto Best ({tts.bestBrowserVoice?.name || 'System Default'})
                </option>
                {tts.browserVoices.map((v) => (
                  <option key={v.voiceURI} value={v.voiceURI}>
                    [{getVoiceQualityLabel(v)}] {v.name} ({v.lang})
                  </option>
                ))}
              </select>
              <p className="text-xs text-slate-500">
                Tip: Voices labeled <strong>[Natural]</strong> (such as Microsoft Edge Online Natural or Google voices) sound much warmer than legacy system voices.
              </p>
            </div>

            {/* Speaking speed */}
            <div className="space-y-1.5">
              <span className="block font-display font-bold text-sm text-slate-700">
                Speaking Speed
              </span>
              <div className="grid grid-cols-3 gap-2">
                {SPEED_OPTIONS.map((opt) => (
                  <button
                    key={opt.value}
                    type="button"
                    onClick={() =>
                      tts.updatePrefs({ speedMultiplier: opt.value })
                    }
                    className={`min-h-[44px] rounded-xl border-2 font-display font-bold text-sm ${
                      tts.prefs.speedMultiplier === opt.value
                        ? 'bg-sky-100 border-sky-400 text-sky-950'
                        : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50'
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>
          </div>
        ) : (
          <div className="space-y-4">
            <div
              className={`p-3.5 rounded-2xl border-2 ${
                groqStatus.configured
                  ? 'bg-emerald-50 border-emerald-200 text-emerald-950'
                  : 'bg-amber-50 border-amber-200 text-amber-950'
              }`}
            >
              <p className="font-display font-bold text-base">
                {groqStatus.configured
                  ? `✅ Smart Sound Connected (${groqStatus.source === 'env' ? 'via .env' : 'saved in browser'})`
                  : 'ℹ️ Standard Story Mode (Add a Free Sound Key Below)'}
              </p>
              <p className="text-xs font-semibold mt-1 opacity-85">
                Story engine: <code>{groqStatus.model}</code> · Voice:{' '}
                <code>{groqStatus.ttsModel}</code>
              </p>
            </div>

            <form onSubmit={handleSaveAndTest} className="space-y-3">
              <div className="space-y-1.5">
                <label
                  htmlFor="groq-key-input"
                  className="block font-display font-bold text-sm text-slate-800"
                >
                  Smart Sound &amp; Story Key (Saved Only in This Browser)
                </label>
                <div className="flex gap-2">
                  <div className="relative flex-1">
                    <input
                      id="groq-key-input"
                      type={showKey ? 'text' : 'password'}
                      value={keyInput}
                      onChange={(e) => setKeyInput(e.target.value)}
                      placeholder="gsk_..."
                      className="w-full min-h-[48px] pl-3 pr-11 rounded-2xl border-2 border-slate-200 bg-slate-50 text-sm font-semibold text-slate-800"
                    />
                    <button
                      type="button"
                      onClick={() => setShowKey((s) => !s)}
                      aria-label={showKey ? 'Hide API key' : 'Show API key'}
                      className="absolute right-2 top-1/2 -translate-y-1/2 px-2 py-1 text-sm text-slate-500 hover:text-slate-800"
                    >
                      {showKey ? '🙈' : '👁️'}
                    </button>
                  </div>
                </div>
              </div>

              <div className="space-y-1.5">
                <label
                  htmlFor="groq-model-select"
                  className="block font-display font-bold text-sm text-slate-800"
                >
                  Suspect AI Model
                </label>
                <select
                  id="groq-model-select"
                  value={selectedModel}
                  onChange={(e) => {
                    setSelectedModel(e.target.value);
                    setRuntimeGroqModel(e.target.value);
                  }}
                  className="w-full min-h-[46px] px-3 rounded-2xl border-2 border-slate-200 bg-slate-50 text-sm font-semibold text-slate-800"
                >
                  {GROQ_CHAT_MODELS.map((m) => (
                    <option key={m.id} value={m.id}>
                      {m.label}
                    </option>
                  ))}
                </select>
              </div>

              <div className="flex flex-wrap gap-2">
                <button
                  type="submit"
                  disabled={testingKey}
                  className="flex-1 min-h-[48px] px-4 rounded-2xl bg-sky-500 hover:bg-sky-600 disabled:opacity-60 text-white font-display font-bold text-sm shadow-sm"
                >
                  {testingKey ? 'Testing...' : 'Save & Test Key'}
                </button>
                {groqStatus.source === 'browser' && (
                  <button
                    type="button"
                    onClick={handleClearKey}
                    className="min-h-[48px] px-4 rounded-2xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-display font-bold text-sm"
                  >
                    Clear Key
                  </button>
                )}
              </div>

              {keyStatusMsg.text && (
                <p
                  role="status"
                  className={`text-xs font-bold p-2.5 rounded-xl border ${
                    keyStatusMsg.type === 'success'
                      ? 'bg-emerald-50 border-emerald-200 text-emerald-800'
                      : keyStatusMsg.type === 'error'
                        ? 'bg-rose-50 border-rose-200 text-rose-800'
                        : 'bg-slate-50 border-slate-200 text-slate-700'
                  }`}
                >
                  {keyStatusMsg.text}
                </p>
              )}

              <p className="text-xs text-slate-500 leading-relaxed">
                Anyone can paste their own free key from{' '}
                <a
                  href="https://console.groq.com/keys"
                  target="_blank"
                  rel="noreferrer"
                  className="text-sky-700 underline font-semibold"
                >
                  console.groq.com/keys
                </a>
                . It stays in your browser&apos;s <code>localStorage</code> and never leaves your device except when calling Groq directly. (To unlock Orpheus voices, accept the <code>canopylabs/orpheus-v1-english</code> terms once in Groq Console.)
              </p>
            </form>
          </div>
        )}

        {onResetAll && (
          <div className="pt-2 border-t border-slate-100 flex flex-wrap items-center justify-between gap-2">
            {!confirmReset ? (
              <button
                type="button"
                disabled={totalStars === 0}
                onClick={() => setConfirmReset(true)}
                className="min-h-[42px] px-3.5 rounded-xl border border-slate-200 bg-slate-50 hover:bg-rose-50 hover:border-rose-200 hover:text-rose-800 disabled:opacity-45 disabled:cursor-not-allowed font-display font-bold text-xs text-slate-600"
              >
                ↺ Reset All Solved Cases ({totalStars} ⭐)
              </button>
            ) : (
              <div className="w-full flex flex-wrap items-center justify-between gap-2 p-2.5 rounded-xl bg-rose-50 border border-rose-200">
                <span className="font-display font-bold text-xs text-rose-900">
                  Reset all stars &amp; cases?
                </span>
                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      onResetAll();
                      setConfirmReset(false);
                      onClose();
                    }}
                    className="px-3 py-1.5 rounded-lg bg-rose-500 hover:bg-rose-600 text-white font-display font-bold text-xs"
                  >
                    Yes, Reset
                  </button>
                  <button
                    type="button"
                    onClick={() => setConfirmReset(false)}
                    className="px-3 py-1.5 rounded-lg bg-white border border-slate-200 text-slate-700 font-display font-bold text-xs"
                  >
                    Cancel
                  </button>
                </div>
              </div>
            )}
          </div>
        )}

        <button
          type="button"
          onClick={onClose}
          className="w-full min-h-[54px] rounded-2xl bg-amber-400 hover:bg-amber-500 text-slate-900 font-display font-bold text-lg shadow-sm"
        >
          Done!
        </button>
      </div>
    </div>
  );
}
