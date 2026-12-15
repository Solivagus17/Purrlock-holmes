import { useCallback, useEffect, useRef, useState } from 'react';

function getSpeechRecognitionCtor() {
  if (typeof window === 'undefined') return null;
  return window.SpeechRecognition || window.webkitSpeechRecognition || null;
}

export function usePatientVoice() {
  const RecognitionCtor = getSpeechRecognitionCtor();
  const supported = Boolean(RecognitionCtor);

  const [listening, setListening] = useState(false);
  const [transcript, setTranscript] = useState('');
  const [permissionBlocked, setPermissionBlocked] = useState(false);

  const recognitionRef = useRef(null);
  const isListeningRef = useRef(false);
  const finalTranscriptRef = useRef('');
  const interimTranscriptRef = useRef('');
  const restartTimerRef = useRef(null);

  const clearRestartTimer = () => {
    if (restartTimerRef.current) {
      clearTimeout(restartTimerRef.current);
      restartTimerRef.current = null;
    }
  };

  const launchRecognition = useCallback(() => {
    const Ctor = getSpeechRecognitionCtor();
    if (!Ctor || !isListeningRef.current) return;

    try {
      const rec = new Ctor();
      rec.continuous = true;
      rec.interimResults = true;
      rec.lang = 'en-US';
      rec.maxAlternatives = 1;

      rec.onresult = (event) => {
        let newFinal = '';
        let currentInterim = '';

        for (let i = event.resultIndex; i < event.results.length; i += 1) {
          const piece = event.results[i][0]?.transcript || '';
          if (event.results[i].isFinal) {
            newFinal += `${piece} `;
          } else {
            currentInterim += piece;
          }
        }

        if (newFinal) {
          finalTranscriptRef.current = `${finalTranscriptRef.current} ${newFinal}`
            .replace(/\s+/g, ' ')
            .trim();
        }
        interimTranscriptRef.current = currentInterim.trim();

        const combined = `${finalTranscriptRef.current} ${interimTranscriptRef.current}`
          .replace(/\s+/g, ' ')
          .trim();
        setTranscript(combined);
      };

      rec.onerror = (event) => {
        // Patient Voice: never surface speech errors to the child.
        // "no-speech" and "aborted" simply flow into onend, which silently restarts.
        if (
          event.error === 'not-allowed' ||
          event.error === 'service-not-allowed'
        ) {
          isListeningRef.current = false;
          setListening(false);
          setPermissionBlocked(true);
        }
      };

      rec.onend = () => {
        // Browsers automatically end continuous recognition after pauses.
        // While the child has NOT tapped "I'm done!", silently restart and keep accumulating.
        if (isListeningRef.current) {
          if (interimTranscriptRef.current) {
            finalTranscriptRef.current =
              `${finalTranscriptRef.current} ${interimTranscriptRef.current}`
                .replace(/\s+/g, ' ')
                .trim();
            interimTranscriptRef.current = '';
          }
          clearRestartTimer();
          restartTimerRef.current = setTimeout(() => {
            if (isListeningRef.current) {
              launchRecognition();
            }
          }, 80);
        }
      };

      recognitionRef.current = rec;
      rec.start();
    } catch {
      if (isListeningRef.current) {
        clearRestartTimer();
        restartTimerRef.current = setTimeout(() => {
          if (isListeningRef.current) launchRecognition();
        }, 200);
      }
    }
  }, []);

  const start = useCallback(() => {
    if (!supported) return;
    clearRestartTimer();
    finalTranscriptRef.current = '';
    interimTranscriptRef.current = '';
    setTranscript('');
    setPermissionBlocked(false);
    isListeningRef.current = true;
    setListening(true);
    launchRecognition();
  }, [supported, launchRecognition]);

  const stop = useCallback(() => {
    isListeningRef.current = false;
    clearRestartTimer();
    setListening(false);

    if (recognitionRef.current) {
      try {
        recognitionRef.current.onend = null;
        recognitionRef.current.stop();
      } catch {
        // Ignore stop race conditions
      }
      recognitionRef.current = null;
    }

    const combined = `${finalTranscriptRef.current} ${interimTranscriptRef.current}`
      .replace(/\s+/g, ' ')
      .trim();
    setTranscript(combined);
    return combined;
  }, []);

  const reset = useCallback(() => {
    finalTranscriptRef.current = '';
    interimTranscriptRef.current = '';
    setTranscript('');
  }, []);

  useEffect(() => {
    return () => {
      isListeningRef.current = false;
      clearRestartTimer();
      if (recognitionRef.current) {
        try {
          recognitionRef.current.onend = null;
          recognitionRef.current.abort();
        } catch {
          // Safe unmount cleanup
        }
      }
    };
  }, []);

  return {
    supported: supported && !permissionBlocked,
    listening,
    start,
    stop,
    transcript,
    reset,
  };
}
