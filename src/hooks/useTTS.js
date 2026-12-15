import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  CHARACTER_ORPHEUS_VOICE,
  ORPHEUS_VOICES,
  getGroqClient,
  getGroqStatus,
  getGroqTtsModel,
} from '../engine/groqConfig.js';

const VOICE_PREFS_KEY = 'detective_junior_voice_prefs_v1';
const MAX_AUDIO_CACHE = 30;

const DEFAULT_PREFS = {
  voiceEngine: 'auto', // 'auto' | 'groq' | 'browser'
  groqVoice: 'auto', // 'auto' | Orpheus voice id
  browserVoiceURI: 'auto',
  speedMultiplier: 1.0,
};

function loadVoicePrefs() {
  try {
    const raw = window.localStorage.getItem(VOICE_PREFS_KEY);
    if (!raw) return DEFAULT_PREFS;
    const parsed = JSON.parse(raw);
    return { ...DEFAULT_PREFS, ...(parsed && typeof parsed === 'object' ? parsed : {}) };
  } catch {
    return DEFAULT_PREFS;
  }
}

function saveVoicePrefs(prefs) {
  try {
    window.localStorage.setItem(VOICE_PREFS_KEY, JSON.stringify(prefs));
  } catch {
    // Ignore storage errors
  }
}

export function scoreBrowserVoice(voice) {
  if (!voice || !voice.lang) return -1000;
  const lang = voice.lang.toLowerCase();
  if (!lang.startsWith('en')) return -1000;

  const name = (voice.name || '').toLowerCase();
  let score = 0;

  if (lang === 'en-us' || lang === 'en-gb') score += 20;
  if (voice.localService === false) score += 30;

  // Top-tier neural / online browser voices (Edge & Chrome)
  if (/natural|online/i.test(name)) score += 130;
  if (
    /\b(aria|jenny|ana|guy|emma|andrew|brian|sonia|libby|ryan|ava|serena)\b/i.test(
      name
    )
  ) {
    score += 75;
  }
  if (/google us english|google uk english/i.test(name)) score += 95;

  // High-quality macOS / iOS voices
  if (/\b(samantha|karen|daniel|moira|tessa|allison|susan|nicky)\b/i.test(name)) {
    score += 80;
  }

  // Penalize notoriously robotic legacy desktop voices unless no alternative exists
  if (
    /microsoft (david|zira|mark|hazel|george|heera|ravi)|espeak|\b(fred|albert|ralph|trinoids|whisper)\b/i.test(
      name
    )
  ) {
    score -= 90;
  }

  return score;
}

export function getVoiceQualityLabel(voice) {
  const score = scoreBrowserVoice(voice);
  if (score >= 120) return 'Natural';
  if (score >= 70) return 'Clear';
  return 'Standard';
}

export function useTTS({ muted = false, rate = 0.96, pitch = 1.02 } = {}) {
  const browserSupported =
    typeof window !== 'undefined' && 'speechSynthesis' in window;

  const [prefs, setPrefs] = useState(loadVoicePrefs);
  const [browserVoices, setBrowserVoices] = useState([]);
  const [speaking, setSpeaking] = useState(false);
  const [loadingAudio, setLoadingAudio] = useState(false);
  const [mouthOpen, setMouthOpen] = useState(false);
  const [activeEngineLabel, setActiveEngineLabel] = useState('Browser Voice');
  const [lastTtsNote, setLastTtsNote] = useState('');

  const mouthIntervalRef = useRef(null);
  const audioRef = useRef(null);
  const audioCacheRef = useRef(new Map());
  const requestIdRef = useRef(0);
  const abortRef = useRef(null);

  // Load and sort browser voices (re-runs when voiceschanged fires)
  useEffect(() => {
    if (!browserSupported) return undefined;

    const refreshVoices = () => {
      const list = window.speechSynthesis.getVoices() || [];
      const englishSorted = [...list]
        .filter((v) => v.lang && v.lang.toLowerCase().startsWith('en'))
        .sort((a, b) => scoreBrowserVoice(b) - scoreBrowserVoice(a));
      setBrowserVoices(englishSorted);
    };

    refreshVoices();
    window.speechSynthesis.addEventListener?.('voiceschanged', refreshVoices);
    return () => {
      window.speechSynthesis.removeEventListener?.('voiceschanged', refreshVoices);
    };
  }, [browserSupported]);

  // Persist voice preferences
  useEffect(() => {
    saveVoicePrefs(prefs);
  }, [prefs]);

  const updatePrefs = useCallback((patch) => {
    setPrefs((prev) => ({ ...prev, ...patch }));
  }, []);

  const stopMouthLoop = useCallback(() => {
    if (mouthIntervalRef.current) {
      clearInterval(mouthIntervalRef.current);
      mouthIntervalRef.current = null;
    }
    setMouthOpen(false);
  }, []);

  const startMouthLoop = useCallback(
    (intervalMs = 155) => {
      stopMouthLoop();
      setMouthOpen(true);
      mouthIntervalRef.current = setInterval(() => {
        setMouthOpen((prev) => !prev);
      }, intervalMs);
    },
    [stopMouthLoop]
  );

  const stop = useCallback(() => {
    requestIdRef.current += 1;
    if (abortRef.current) {
      try {
        abortRef.current.abort();
      } catch {
        // Ignore abort error
      }
      abortRef.current = null;
    }

    stopMouthLoop();
    setLoadingAudio(false);
    setSpeaking(false);

    if (audioRef.current) {
      try {
        audioRef.current.pause();
        audioRef.current.currentTime = 0;
        audioRef.current.onended = null;
        audioRef.current.onerror = null;
      } catch {
        // Ignore audio stop errors
      }
      audioRef.current = null;
    }

    if (browserSupported) {
      try {
        window.speechSynthesis.cancel();
      } catch {
        // Ignore synthesis cancel errors
      }
    }
  }, [browserSupported, stopMouthLoop]);

  const bestBrowserVoice = useMemo(() => {
    if (browserVoices.length === 0) return null;
    if (prefs.browserVoiceURI !== 'auto') {
      const chosen = browserVoices.find(
        (v) => v.voiceURI === prefs.browserVoiceURI
      );
      if (chosen) return chosen;
    }
    return browserVoices[0];
  }, [browserVoices, prefs.browserVoiceURI]);

  const speakWithBrowser = useCallback(
    (text, myRequestId) => {
      if (!browserSupported || requestIdRef.current !== myRequestId) return;

      try {
        window.speechSynthesis.cancel();
        const utterance = new SpeechSynthesisUtterance(text);
        utterance.lang = 'en-US';
        // Keep rate & pitch natural to avoid metallic speech-synthesis distortion
        const finalRate = Math.min(
          1.2,
          Math.max(0.8, rate * (prefs.speedMultiplier || 1))
        );
        utterance.rate = finalRate;
        utterance.pitch = Math.min(1.06, Math.max(0.95, pitch));

        if (bestBrowserVoice) {
          utterance.voice = bestBrowserVoice;
          utterance.lang = bestBrowserVoice.lang || 'en-US';
        }

        utterance.onstart = () => {
          if (requestIdRef.current !== myRequestId) return;
          setActiveEngineLabel(
            bestBrowserVoice ? bestBrowserVoice.name : 'Browser Voice'
          );
          setSpeaking(true);
          startMouthLoop(165);
        };

        utterance.onboundary = () => {
          if (requestIdRef.current !== myRequestId) return;
          setMouthOpen((prev) => !prev);
        };

        utterance.onend = () => {
          if (requestIdRef.current !== myRequestId) return;
          stopMouthLoop();
          setSpeaking(false);
        };

        utterance.onerror = () => {
          if (requestIdRef.current !== myRequestId) return;
          stopMouthLoop();
          setSpeaking(false);
        };

        window.speechSynthesis.speak(utterance);
      } catch {
        stopMouthLoop();
        setSpeaking(false);
      }
    },
    [
      bestBrowserVoice,
      browserSupported,
      pitch,
      prefs.speedMultiplier,
      rate,
      startMouthLoop,
      stopMouthLoop,
    ]
  );

  const playBlobUrl = useCallback(
    (url, myRequestId, voiceLabel) => {
      if (requestIdRef.current !== myRequestId) return;
      const audio = new Audio(url);
      audio.playbackRate = Math.min(
        1.25,
        Math.max(0.8, (prefs.speedMultiplier || 1) * (rate < 0.92 ? 0.95 : 1.0))
      );
      audioRef.current = audio;

      audio.onplay = () => {
        if (requestIdRef.current !== myRequestId) return;
        setLoadingAudio(false);
        setSpeaking(true);
        setActiveEngineLabel(`Studio Voice · ${voiceLabel}`);
        startMouthLoop(145);
      };

      audio.onended = () => {
        if (requestIdRef.current !== myRequestId) return;
        stopMouthLoop();
        setSpeaking(false);
        audioRef.current = null;
      };

      audio.onerror = () => {
        if (requestIdRef.current !== myRequestId) return;
        stopMouthLoop();
        setSpeaking(false);
        audioRef.current = null;
      };

      audio.play().catch(() => {
        // If autoplay is blocked on initial screen, stay quiet rather than throwing
        if (requestIdRef.current === myRequestId) {
          stopMouthLoop();
          setLoadingAudio(false);
          setSpeaking(false);
        }
      });
    },
    [prefs.speedMultiplier, rate, startMouthLoop, stopMouthLoop]
  );

  const speak = useCallback(
    async (text, options = {}) => {
      const cleaned = (text || '').trim();
      if (!cleaned || muted) return;

      stop();
      const myRequestId = requestIdRef.current;

      const groqClient = getGroqClient();
      const shouldUseGroq =
        Boolean(groqClient) && prefs.voiceEngine !== 'browser';

      if (!shouldUseGroq) {
        setLastTtsNote('');
        speakWithBrowser(cleaned, myRequestId);
        return;
      }

      const suspectId = options.suspectId || 'narrator';
      const chosenOrpheusVoice =
        prefs.groqVoice !== 'auto'
          ? prefs.groqVoice
          : CHARACTER_ORPHEUS_VOICE[suspectId] || 'diana';
      const cacheKey = `${chosenOrpheusVoice}::${cleaned}`;

      const cachedUrl = audioCacheRef.current.get(cacheKey);
      if (cachedUrl) {
        setLastTtsNote('');
        playBlobUrl(cachedUrl, myRequestId, chosenOrpheusVoice);
        return;
      }

      const controller = new AbortController();
      abortRef.current = controller;
      setLoadingAudio(true);

      try {
        const speechResponse = await groqClient.audio.speech.create(
          {
            model: getGroqTtsModel(),
            voice: chosenOrpheusVoice,
            input: cleaned,
            response_format: 'wav',
          },
          { signal: controller.signal }
        );

        if (requestIdRef.current !== myRequestId) return;

        const audioBlob = await speechResponse.blob();
        const objectUrl = URL.createObjectURL(audioBlob);

        // Evict oldest cached audio URL if cache exceeds bound
        if (audioCacheRef.current.size >= MAX_AUDIO_CACHE) {
          const firstKey = audioCacheRef.current.keys().next().value;
          const oldUrl = audioCacheRef.current.get(firstKey);
          if (oldUrl) URL.revokeObjectURL(oldUrl);
          audioCacheRef.current.delete(firstKey);
        }
        audioCacheRef.current.set(cacheKey, objectUrl);

        setLastTtsNote('');
        playBlobUrl(objectUrl, myRequestId, chosenOrpheusVoice);
      } catch (err) {
        if (requestIdRef.current !== myRequestId) return;
        setLoadingAudio(false);

        const message = err?.message || String(err || '');
        if (message && !/abort/i.test(message)) {
          if (/terms|model_terms_required/i.test(message)) {
            setLastTtsNote(
              'Studio Voice needs a one-time terms acceptance in the voice console before audio can play. Falling back to browser voice for now.'
            );
          } else if (/429|rate.?limit/i.test(message)) {
            setLastTtsNote(
              'Studio Voice rate limit reached (free tier allows ~10 requests/min). Using browser voice.'
            );
          } else {
            setLastTtsNote(
              `Studio Voice unavailable (${message.slice(0, 140)}). Using browser voice.`
            );
          }
        }
        speakWithBrowser(cleaned, myRequestId);
      }
    },
    [muted, playBlobUrl, prefs.groqVoice, prefs.voiceEngine, speakWithBrowser, stop]
  );

  useEffect(() => {
    if (muted) stop();
  }, [muted, stop]);

  useEffect(() => {
    return () => {
      stop();
      audioCacheRef.current.forEach((url) => {
        try {
          URL.revokeObjectURL(url);
        } catch {
          // Ignore revoke errors
        }
      });
      audioCacheRef.current.clear();
    };
  }, [stop]);

  const groqStatus = getGroqStatus();

  return {
    speak,
    stop,
    speaking,
    loadingAudio,
    mouthOpen,
    supported: browserSupported || groqStatus.configured,
    browserVoices,
    orpheusVoices: ORPHEUS_VOICES,
    bestBrowserVoice,
    prefs,
    updatePrefs,
    activeEngineLabel,
    lastTtsNote,
    groqConfigured: groqStatus.configured,
  };
}
