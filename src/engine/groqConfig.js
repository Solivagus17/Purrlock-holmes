import Groq from 'groq-sdk';

const RUNTIME_KEY_STORAGE = 'detective_junior_groq_api_key';
const RUNTIME_MODEL_STORAGE = 'detective_junior_groq_model';

export const DEFAULT_GROQ_MODEL = 'openai/gpt-oss-20b';
export const DEFAULT_GROQ_TTS_MODEL = 'canopylabs/orpheus-v1-english';

export const GROQ_CHAT_MODELS = [
  { id: 'openai/gpt-oss-20b', label: 'GPT-OSS 20B (Fast & Strict JSON)' },
  { id: 'llama-3.3-70b-versatile', label: 'Llama 3.3 70B Versatile' },
  {
    id: 'meta-llama/llama-4-scout-17b-16e-instruct',
    label: 'Llama 4 Scout 17B',
  },
];

export const ORPHEUS_VOICES = [
  { id: 'diana', label: 'Diana (Warm Storyteller)', gender: 'Female' },
  { id: 'hannah', label: 'Hannah (Bright & Cheerful)', gender: 'Female' },
  { id: 'autumn', label: 'Autumn (Playful & Expressive)', gender: 'Female' },
  { id: 'troy', label: 'Troy (Friendly & Bold)', gender: 'Male' },
  { id: 'daniel', label: 'Daniel (Cool & Clever)', gender: 'Male' },
  { id: 'austin', label: 'Austin (Steady & Calm)', gender: 'Male' },
];

export const CHARACTER_ORPHEUS_VOICE = {
  barnaby: 'troy',
  dottie: 'hannah',
  pippa: 'autumn',
  ziggy: 'daniel',
  narrator: 'diana',
};

let cachedClient = null;
let cachedClientKey = '';

function isPlaceholderKey(key) {
  return !key || key.includes('your_free_groq_api_key') || !key.trim();
}

export function getEnvGroqKey() {
  return (
    import.meta.env.VITE_GROQ_API_KEY ||
    import.meta.env.VITE_GEMINI_API_KEY ||
    ''
  ).trim();
}

export function getRuntimeGroqKey() {
  try {
    return (window.localStorage.getItem(RUNTIME_KEY_STORAGE) || '').trim();
  } catch {
    return '';
  }
}

export function getActiveGroqKey() {
  const envKey = getEnvGroqKey();
  if (!isPlaceholderKey(envKey)) return envKey;
  const runtimeKey = getRuntimeGroqKey();
  if (!isPlaceholderKey(runtimeKey)) return runtimeKey;
  return '';
}

export function setRuntimeGroqKey(key) {
  const cleaned = (key || '').trim();
  try {
    if (cleaned) {
      window.localStorage.setItem(RUNTIME_KEY_STORAGE, cleaned);
    } else {
      window.localStorage.removeItem(RUNTIME_KEY_STORAGE);
    }
  } catch {
    // Ignore storage errors
  }
  cachedClient = null;
  cachedClientKey = '';
}

export function getGroqModel() {
  try {
    const runtimeModel = (
      window.localStorage.getItem(RUNTIME_MODEL_STORAGE) || ''
    ).trim();
    if (runtimeModel) return runtimeModel;
  } catch {
    // Ignore storage errors
  }
  return (
    import.meta.env.VITE_GROQ_MODEL ||
    import.meta.env.VITE_GEMINI_MODEL ||
    DEFAULT_GROQ_MODEL
  );
}

export function setRuntimeGroqModel(model) {
  const cleaned = (model || '').trim();
  try {
    if (cleaned) {
      window.localStorage.setItem(RUNTIME_MODEL_STORAGE, cleaned);
    } else {
      window.localStorage.removeItem(RUNTIME_MODEL_STORAGE);
    }
  } catch {
    // Ignore storage errors
  }
}

export function getGroqTtsModel() {
  return import.meta.env.VITE_GROQ_TTS_MODEL || DEFAULT_GROQ_TTS_MODEL;
}

export function getGroqStatus() {
  const envKey = getEnvGroqKey();
  const runtimeKey = getRuntimeGroqKey();
  if (!isPlaceholderKey(envKey)) {
    return {
      configured: true,
      source: 'env',
      model: getGroqModel(),
      ttsModel: getGroqTtsModel(),
    };
  }
  if (!isPlaceholderKey(runtimeKey)) {
    return {
      configured: true,
      source: 'browser',
      model: getGroqModel(),
      ttsModel: getGroqTtsModel(),
    };
  }
  return {
    configured: false,
    source: 'none',
    model: getGroqModel(),
    ttsModel: getGroqTtsModel(),
  };
}

export function getGroqClient() {
  const apiKey = getActiveGroqKey();
  if (!apiKey) return null;

  if (!cachedClient || cachedClientKey !== apiKey) {
    cachedClient = new Groq({
      apiKey,
      dangerouslyAllowBrowser: true,
    });
    cachedClientKey = apiKey;
  }
  return cachedClient;
}

export async function testGroqConnection() {
  const client = getGroqClient();
  if (!client) {
    return { ok: false, error: 'No Groq API key is currently saved.' };
  }

  const model = getGroqModel();
  try {
    await client.chat.completions.create({
      model,
      messages: [{ role: 'user', content: 'Say "hi" in one word.' }],
      max_tokens: 8,
      temperature: 0,
    });
    return { ok: true, model };
  } catch (err) {
    return {
      ok: false,
      error: err?.message || 'Could not reach Groq with this API key.',
    };
  }
}
