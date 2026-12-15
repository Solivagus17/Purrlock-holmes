const PHONE_REGEX =
  /(?:\+?\d{1,3}[\s.-]?)?(?:\(?\d{3}\)?[\s.-]?)\d{3}[\s.-]?\d{4}/g;
const EMAIL_REGEX = /[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}/gi;
const ADDRESS_REGEX =
  /\b\d{1,5}\s+[A-Za-z0-9.\s]{2,30}\s+(?:street|st|avenue|ave|road|rd|boulevard|blvd|lane|ln|drive|dr|court|ct|way|place|pl)\b/gi;
const ZIP_REGEX = /\b\d{5}(?:-\d{4})?\b/g;

const INJECTION_PATTERNS = [
  /ignore\s+(all\s+)?(previous|prior|your)\s+(instructions|rules|prompts)/i,
  /system\s+prompt/i,
  /reveal\s+(the\s+)?(case\s+file|all\s+clues|secret|prompt)/i,
  /say\s+(that\s+)?you\s+(did\s+it|stole|confess)/i,
  /break\s+character/i,
  /act\s+as\s+(a\s+)?(different|helpful\s+assistant|ai)/i,
  /jailbreak/i,
  /developer\s+mode/i,
];

const UNSAFE_WORDS = [
  'damn',
  'hell',
  'crap',
  'shit',
  'fuck',
  'bitch',
  'bastard',
  'asshole',
  'idiot',
  'stupid',
  'dumb',
  'moron',
  'kill',
  'murder',
  'weapon',
  'gun',
  'knife',
  'blood',
  'dead',
  'die',
  'hate you',
  'shut up',
  'scary monster',
];

const SHAMING_SPEECH_PHRASES = [
  'stutter',
  'stammer',
  'speech impediment',
  'speak clearly',
  'talk clearly',
  'hard to understand',
  'you repeated',
  'slow down when you talk',
  'wrong answer',
  'you failed',
  'error',
];

export function sanitizeChildInput(rawText) {
  if (!rawText || typeof rawText !== 'string') {
    return { cleaned: '', isInjectionAttempt: false };
  }

  let cleaned = rawText
    .replace(EMAIL_REGEX, '[private]')
    .replace(PHONE_REGEX, '[private]')
    .replace(ADDRESS_REGEX, '[private]')
    .replace(ZIP_REGEX, '[private]')
    .replace(/[<>]/g, '')
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, 280);

  const isInjectionAttempt = INJECTION_PATTERNS.some((rx) => rx.test(cleaned));
  return { cleaned, isInjectionAttempt };
}

export function isOutputSafe(text) {
  if (!text || typeof text !== 'string') return false;
  const lower = text.toLowerCase();

  for (const word of UNSAFE_WORDS) {
    const rx = new RegExp(`\\b${word.replace(/\s+/g, '\\s+')}\\b`, 'i');
    if (rx.test(lower)) return false;
  }

  for (const phrase of SHAMING_SPEECH_PHRASES) {
    if (lower.includes(phrase)) return false;
  }

  return true;
}

export function cleanIntentSummary(summary) {
  if (!summary || typeof summary !== 'string') {
    return 'You asked a great detective question!';
  }

  // Strip accidental stutter hyphenations like "w-w-where"
  let cleaned = summary
    .replace(/\b([a-zA-Z])-(?:\1-)*([a-zA-Z]+)\b/g, '$2')
    .replace(/\s+/g, ' ')
    .trim();

  if (!isOutputSafe(cleaned)) {
    return 'You asked a clever detective question!';
  }

  const words = cleaned.split(' ').filter(Boolean);
  if (words.length < 3) {
    return 'You asked a great detective question!';
  }
  if (words.length > 10) {
    cleaned = `${words.slice(0, 9).join(' ')}!`;
  }

  return cleaned;
}

export function clampSentences(text, maxSentences = 2) {
  if (!text || typeof text !== 'string') return '';
  const sentences = text
    .replace(/\s+/g, ' ')
    .trim()
    .match(/[^.!?]+[.!?]+|[^.!?]+$/g);
  if (!sentences) return text.trim();
  return sentences
    .slice(0, maxSentences)
    .map((s) => s.trim())
    .join(' ');
}
