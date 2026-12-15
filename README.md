# 🐱🔍 Purrlock Holmes

> **A stutter-friendly voice detective game built for confident, pressure-free speaking.**  
> Question silly animated suspects by voice or text—with zero timers and zero pause cutoffs—spot the fibs on your Clue Board, and solve 9 mysteries across 3 age bands.

![Purrlock Holmes Home Screen](docs/screenshots/01-splash.jpg)

---

## 💡 The Story & Pitch

According to the **NIDCD (NIH)**, roughly **5% to 10% of children (around 1 in 10 to 1 in 20 kids)** experience stuttering during childhood. For many kids, the hardest part isn't just the speech itself—it's the anxiety of being rushed, interrupted, or laughed at, which slowly holds them back in classrooms and social circles.

**Consistent, low-pressure speaking practice can change that—at least, it did for me.**

At the same time, kids today grow up around phones and screens and often don't have the patience to sit through traditional speech workbooks or reading drills. Instead of fighting that reality, **Purrlock Holmes uses it to our advantage**: turning screen time into a playful mystery game where kids *want* to talk, ask questions, and catch cartoon suspects in silly lies.

### Why Existing Voice Tech Fails Kids Who Stutter
Most voice assistants and speech games are built for fast, fluent speakers:
- Pause for 1 second to catch your breath? **It cuts you off.**
- Repeat a syllable (`"w-w-where were you?"`)? **It misunderstands or asks you to "speak clearly."**
- Miss a timer? **Game over.**

**Purrlock Holmes flips every one of those rules.**

---

## 📸 App Walkthrough

| Pick Your Adventure (3 Age Bands) | Choose Any Case |
|---|---|
| ![Pick Your Adventure](docs/screenshots/02-series-select.jpg) | ![Case Selection](docs/screenshots/03-episode-select.jpg) |

| Interactive Story Intro | Upfront Questions & Live Gameplay |
|---|---|
| ![Story Intro](docs/screenshots/04-story-intro.jpg) | ![Gameplay Screen](docs/screenshots/05-gameplay.jpg) |

| Live Transcript & Pinned Clues | Studio Voice & Speaker Controls |
|---|---|
| ![Clue Pinned & Chat Log](docs/screenshots/06-clue-pinned.jpg) | ![Speaker Voice Setup](docs/screenshots/07-voice-setup.png) |

**Smart Sound Key Setup & Progress Reset**

![Smart Sound Key Setup](docs/screenshots/08-sound-key-setup.png)

---

## ✨ What Makes Purrlock Holmes Different

| Feature | How It Helps |
|---|---|
| **Patient Voice Loop** (`usePatientVoice`) | Continuously listens across pauses and restarts `SpeechRecognition` silently in the background—nothing submits until the player taps **"I'm done!"** (or switches to **Hold to Talk** or **Typing**). |
| **Zero-Shame AI Guardrails** (`safety.js` + `geminiClient.js`) | Strips stutters/filler seamlessly, blocks shaming or negative phrases, strips PII (emails, phones, addresses), and responds warmly in character without ever commenting on how the child spoke. |
| **Expressive Neural Character Voices** (`useTTS`) | Uses **Groq Orpheus (`canopylabs/orpheus-v1-english`)** for warm, character-specific voices with in-memory WAV caching, plus automatic fallback to ranked **Natural** browser voices. |
| **Upfront Short Questions & Live Transcript** | Shows short, tappable 3–6 word starter questions above the fold alongside a live *"You're saying..."* transcript so kids can speak or tap at their own pace. |
| **Deterministic Mystery Engine** (`gameEngine.js`) | Groq handles natural character banter via strict `json_schema` outputs, while puzzle state, clue pinning, and contradiction validation remain 100% deterministic. |
| **9 Cases Across 3 Age Bands** | Scales sentence length, vocabulary, and puzzle complexity from **Ages 5–8** (1 fib to catch) to **Ages 9–13** (2 fibs) and **Ages 14+** (3 fibs). |
| **Works Online or Offline (BYOK)** | Runs immediately in **Offline Story Mode** with no key, or unlocks full AI dialogue + Orpheus voices via `.env` or an **in-browser Groq API key** modal. |

---

## 🛠️ How Testing Shaped the Build (Iteration Log)

Real playtesting surfaced several friction points that directly shaped the app:
1. **Kids wouldn't scroll for hints:** Suggested questions were originally below the fold and hidden behind a 20-second delay. Moving the suspect avatar side-by-side with the speech bubble put short, child-friendly questions directly upfront with zero scrolling.
2. **Off-topic AI clue slips:** Asking *"What's on your fuzzy paws?"* occasionally triggered Barnaby's chocolate-preference clue instead of his paws clue. Tightening claim keywords, lowering LLM temperature (`0.25`), and adding deterministic topic-targeting in `geminiClient.js` and `offlineFallback.js` keeps suspect replies locked to the child's question.
3. **Robotic built-in voices:** Default browser `speechSynthesis` sounded metallic, so we upgraded to a two-tier speaker using **Studio Voice** (Groq Orpheus) neural voices with ranked browser voice fallback and an in-app **🎙️ Voices** tester.
4. **Live feedback & tactile polish:** Added real-time speech transcripts, hover-pop animations on series/case cards, a cute ginger **Cat Detective** mascot (`Mascot.jsx`), an upbeat **🌟 Parent Guide**, and a **Reset All Solved Cases** option for quick replays and demos.

---

## 🧱 Architecture & Tech Stack

- **Frontend:** React 18, Vite 6, Tailwind CSS, Framer Motion, `canvas-confetti`
- **AI & Neural Voice:** `groq-sdk`
  - **Chat / Suspect Brain:** `openai/gpt-oss-20b` with strict `json_schema` structured outputs (and `json_object` fallback)
  - **Neural TTS:** `canopylabs/orpheus-v1-english` (`wav` response + bounded blob cache)
- **Speech Recognition:** Browser Web Speech API (`SpeechRecognition` / `webkitSpeechRecognition`) with continuous pause-tolerant capture + always-on text input fallback

### Project Structure
```text
src/
├── components/
│   ├── Characters/       # Animated SVG cast (Cat Detective Mascot, Barnaby, Pippa, Ziggy, Biscuit)
│   ├── screens/          # Splash, SeriesSelect, EpisodeSelect, Intro, Game, Win
│   ├── ClueBoard.jsx     # Interactive contradiction matching board
│   ├── HintChips.jsx     # Upfront short kid-friendly question chips
│   ├── MicButton.jsx     # Patient Tap/Hold mic + live transcript + text input
│   ├── SettingsModal.jsx # In-browser Speaker Voice & Smart Sound Key setup + Reset
│   ├── SpeechBubble.jsx  # Kid transcript, suspect dialogue, audio replay & chat log
│   └── TopBar.jsx        # Breadcrumb navigation, stars, Voices, sound toggle
├── config/
│   └── ageBands.js       # 3 age-banded difficulty & visual themes
├── data/                 # 3 series × 3 episodes (9 scripted mysteries)
├── engine/
│   ├── gameEngine.js     # Deterministic clue reveal, contradiction checks & short questions
│   ├── geminiClient.js   # Groq structured-output suspect client
│   ├── groqConfig.js     # Env + browser localStorage Groq configuration & connection test
│   ├── offlineFallback.js# Keyword-scored offline suspect engine
│   └── safety.js         # PII stripping & zero-shame output guardrails
└── hooks/
    ├── useGameState.js   # Reducer state + localStorage star persistence + full reset
    ├── usePatientVoice.js# Pause-tolerant continuous speech capture
    └── useTTS.js         # Groq Orpheus WAV TTS + ranked browser voice fallback
```

---

## 🚀 Quick Start

### 1. Install & Run Locally
```bash
npm install
npm run dev
```
Open `http://localhost:5173` (Chrome or Edge recommended for microphone speech recognition; text input and tappable questions work in every browser).

### 2. Free API Key & Canopy Orpheus Voice Setup (100% Free — No Card Needed)
The game works immediately in **Offline Story Mode** with zero setup. To unlock **Smart AI suspect replies** and **Canopy Labs Orpheus neural character voices** (`canopylabs/orpheus-v1-english`), follow these quick steps—it is **completely free** and requires **no credit card**:

#### Step A: Create Your Free Groq API Key
1. Go to [console.groq.com/keys](https://console.groq.com/keys) and sign in with Google, GitHub, or email (no billing details or credit card required).
2. Click **Create API Key**, give it any name (e.g. `purrlock-holmes`), and copy the key starting with `gsk_...`.
3. Add the key to Purrlock Holmes using either option:
   - **Option 1 — Right in the Browser (Easiest):** Open the app, click **✨ Sound Setup** on the home screen (or **🎙️ Voices → ✨ Smart Sound Key** in the top bar), paste your `gsk_...` key, and click **Save & Test Key**. *(Saved only in your browser's `localStorage`.)*
   - **Option 2 — Via `.env` file:** Copy `.env.example` to `.env` in the project root:
     ```env
     VITE_GROQ_API_KEY=gsk_your_free_groq_api_key_here
     VITE_GROQ_MODEL=openai/gpt-oss-20b
     ```

#### Step B: Enable Canopy Labs Orpheus Neural Voices (One-Time Step)
Groq requires a one-time terms acceptance before allowing API calls to Canopy's Orpheus voice model:
1. Open the Orpheus model in Groq Playground: [console.groq.com/playground?model=canopylabs%2Forpheus-v1-english](https://console.groq.com/playground?model=canopylabs%2Forpheus-v1-english)
2. Accept the on-screen model terms once while signed into the same Groq account.
3. Back in Purrlock Holmes, open **🎙️ Voices → 🔊 Speaker Voice** and click **Test Voice 🔊**—you'll hear **Studio Voice** (Canopy Orpheus) immediately!

#### Step C: Completely Free & Automatic Fallback (You Won't Be Charged!)
- **Zero unexpected charges:** Groq's Free Plan has **no credit card on file and no overage fees**. If you ever hit the free quota (e.g., Canopy Orpheus allows ~10 requests/minute and 100 requests/day / 3,600 tokens/day), requests are simply paused until your quota resets—**you will never be billed**.
- **Seamless automatic fallback:** If you run out of tokens/rate limits (or skip accepting Orpheus terms), Purrlock Holmes **automatically reverts to Google / browser Natural voices** (`window.speechSynthesis`) and **Offline Story Mode** so kids can keep playing without any interruption.

### 3. Production Build
```bash
npm run build
```

---

## 🛡️ Privacy & Disclaimer

- **Privacy First:** Microphone audio is processed by the browser and is never recorded or stored. Personal details (emails, phone numbers, street addresses, ZIP codes) are stripped in `safety.js` before sanitized text is sent to Groq. Only star progress, voice preferences, and an optional browser-entered API key are stored locally in `localStorage`.
- **Disclaimer:** Purrlock Holmes is a playful speaking-confidence game, not medical or clinical speech-therapy advice.
