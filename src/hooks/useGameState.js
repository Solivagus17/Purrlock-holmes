import { useEffect, useReducer } from 'react';
import { getEpisodeById, getNextEpisode } from '../data/index.js';
import { getAgeBand } from '../config/ageBands.js';
import {
  revealClaim,
  validatePair,
  hasWonEpisode,
  calculateStars,
} from '../engine/gameEngine.js';

const STORAGE_KEY = 'detective_junior_stars_v1';

function loadSavedStars() {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw);
    return parsed && typeof parsed === 'object' ? parsed : {};
  } catch {
    return {};
  }
}

function saveStars(starsMap) {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(starsMap));
  } catch {
    // Ignore storage quota or private-browsing errors
  }
}

function createInitialState() {
  return {
    screen: 'Splash',
    seriesId: 'series1',
    episodeId: 's1_ep1',
    starsByEpisode: loadSavedStars(),
    muted: false,
    holdMode: false,

    // Active case state
    revealedClaimIds: [],
    selectedClueIds: [],
    caughtPairs: [],
    mood: 'calm',
    dialogue: '',
    childIntent: '',
    lastUserText: '',
    gentleNotice: '',
    replySource: '',
    isThinking: false,
    history: [],
    lastEarnedStars: 0,
  };
}

function gameReducer(state, action) {
  switch (action.type) {
    case 'GO_SCREEN':
      return { ...state, screen: action.screen, gentleNotice: '' };

    case 'SELECT_SERIES':
      return {
        ...state,
        seriesId: action.seriesId,
        screen: 'EpisodeSelect',
        gentleNotice: '',
      };

    case 'START_EPISODE_INTRO': {
      const ep = getEpisodeById(state.seriesId, action.episodeId);
      return {
        ...state,
        episodeId: ep.id,
        screen: 'Intro',
        revealedClaimIds: [],
        selectedClueIds: [],
        caughtPairs: [],
        mood: 'calm',
        dialogue: ep.openingLine,
        childIntent: '',
        lastUserText: '',
        gentleNotice: '',
        replySource: '',
        isThinking: false,
        history: [],
      };
    }

    case 'ENTER_GAME': {
      const ep = getEpisodeById(state.seriesId, state.episodeId);
      return {
        ...state,
        screen: 'Game',
        dialogue: ep.openingLine,
        mood: 'calm',
        childIntent: '',
        lastUserText: '',
        gentleNotice: '',
        replySource: '',
      };
    }

    case 'TOGGLE_MUTE':
      return { ...state, muted: !state.muted };

    case 'TOGGLE_HOLD_MODE':
      return { ...state, holdMode: !state.holdMode };

    case 'SET_THINKING':
      return {
        ...state,
        isThinking: action.value,
        lastUserText: action.userText !== undefined ? action.userText : state.lastUserText,
        gentleNotice: '',
      };

    case 'SET_GENTLE_NOTICE':
      return { ...state, gentleNotice: action.message };

    case 'APPLY_SUSPECT_REPLY': {
      const ep = getEpisodeById(state.seriesId, state.episodeId);
      const nextRevealed = revealClaim(
        state.revealedClaimIds,
        action.reply.revealed_claim_id,
        ep
      );
      const recordedUserLine = action.userText || action.userSummary;
      const nextHistory = [
        ...state.history.slice(-6),
        ...(recordedUserLine
          ? [{ role: 'user', content: recordedUserLine }]
          : []),
        { role: 'assistant', content: action.reply.dialogue },
      ];

      return {
        ...state,
        isThinking: false,
        revealedClaimIds: nextRevealed,
        mood: action.reply.mood || 'calm',
        dialogue: action.reply.dialogue,
        childIntent: action.reply.child_intent_summary || '',
        lastUserText: action.userText || state.lastUserText,
        replySource: action.reply.source || '',
        gentleNotice: action.reply.revealed_claim_id
          ? 'New clue pinned to your board!'
          : '',
        history: nextHistory,
      };
    }

    case 'TOGGLE_SELECT_CLUE': {
      const id = action.claimId;
      if (state.selectedClueIds.includes(id)) {
        return {
          ...state,
          selectedClueIds: state.selectedClueIds.filter((c) => c !== id),
          gentleNotice: '',
        };
      }
      const nextSelected =
        state.selectedClueIds.length >= 2
          ? [state.selectedClueIds[1], id]
          : [...state.selectedClueIds, id];
      return {
        ...state,
        selectedClueIds: nextSelected,
        gentleNotice: '',
      };
    }

    case 'CHECK_CAUGHT_YOU': {
      const ep = getEpisodeById(state.seriesId, state.episodeId);
      const ageBand = getAgeBand(state.seriesId);
      const result = validatePair(state.selectedClueIds, state.caughtPairs, ep);

      if (result.status === 'no_match') {
        return {
          ...state,
          selectedClueIds: [],
          gentleNotice: 'Hmm, those two fit together! Keep looking!',
        };
      }

      if (result.status === 'already_caught') {
        return {
          ...state,
          selectedClueIds: [],
          gentleNotice: 'You already caught that mix-up! Try two other clues!',
        };
      }

      if (result.status === 'match') {
        const nextCaught = [...state.caughtPairs, result.pairKey];
        const won = hasWonEpisode(nextCaught, ageBand.contradictionsToWin);

        if (won) {
          const earned = calculateStars(
            state.revealedClaimIds.length,
            ep.claims.length
          );
          const prevStars = state.starsByEpisode[ep.id] || 0;
          const nextStars = {
            ...state.starsByEpisode,
            [ep.id]: Math.max(prevStars, earned),
          };
          return {
            ...state,
            caughtPairs: nextCaught,
            selectedClueIds: [],
            mood: 'busted',
            dialogue: ep.outro,
            gentleNotice: 'Busted! You solved the mystery!',
            starsByEpisode: nextStars,
            lastEarnedStars: earned,
            screen: 'Win',
          };
        }

        const remaining = ageBand.contradictionsToWin - nextCaught.length;
        return {
          ...state,
          caughtPairs: nextCaught,
          selectedClueIds: [],
          mood: 'nervous',
          dialogue: 'Whoa! Good catch! Okay, uh, maybe I got mixed up on that one...',
          gentleNotice: `Awesome catch! Find ${remaining} more mix-up${remaining > 1 ? 's' : ''}!`,
        };
      }

      return state;
    }

    case 'PLAY_NEXT_EPISODE': {
      const nextEp = getNextEpisode(state.seriesId, state.episodeId);
      if (!nextEp) {
        return { ...state, screen: 'SeriesSelect', gentleNotice: '' };
      }
      return {
        ...state,
        episodeId: nextEp.id,
        screen: 'Intro',
        revealedClaimIds: [],
        selectedClueIds: [],
        caughtPairs: [],
        mood: 'calm',
        dialogue: nextEp.openingLine,
        childIntent: '',
        lastUserText: '',
        gentleNotice: '',
        isThinking: false,
        history: [],
      };
    }

    case 'GO_BACK': {
      const backMap = {
        SeriesSelect: 'Splash',
        EpisodeSelect: 'SeriesSelect',
        Intro: 'EpisodeSelect',
        Game: 'EpisodeSelect',
        Win: 'EpisodeSelect',
      };
      return {
        ...state,
        screen: backMap[state.screen] || 'Splash',
        gentleNotice: '',
        isThinking: false,
      };
    }

    case 'RESET_ALL_PROGRESS':
      try {
        window.localStorage.removeItem(STORAGE_KEY);
      } catch {
        // Ignore storage errors
      }
      return {
        ...state,
        screen: 'SeriesSelect',
        seriesId: 'series1',
        episodeId: 's1_ep1',
        starsByEpisode: {},
        revealedClaimIds: [],
        selectedClueIds: [],
        caughtPairs: [],
        mood: 'calm',
        dialogue: '',
        childIntent: '',
        lastUserText: '',
        gentleNotice: '',
        replySource: '',
        isThinking: false,
        history: [],
        lastEarnedStars: 0,
      };

    default:
      return state;
  }
}

export function useGameState() {
  const [state, dispatch] = useReducer(gameReducer, undefined, createInitialState);

  useEffect(() => {
    saveStars(state.starsByEpisode);
  }, [state.starsByEpisode]);

  const totalStars = Object.values(state.starsByEpisode).reduce(
    (sum, n) => sum + (Number(n) || 0),
    0
  );

  const isEpisodeUnlocked = () => true;

  return { state, dispatch, totalStars, isEpisodeUnlocked };
}
