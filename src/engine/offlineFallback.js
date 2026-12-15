import { getUnrevealedClaims } from './gameEngine.js';

const PLAYFUL_CHATS = [
  'Hehe, good one Detective! Ask me about where I was or what I saw!',
  'Ooh, you are super friendly! Want to ask me another clue question?',
  'Haha, nice try! Ask me about the missing treasure instead!',
];

export function findBestMatchingClaim(cleanedInput, episode, revealedClaimIds) {
  const unrevealed = getUnrevealedClaims(episode, revealedClaimIds);
  const lower = (cleanedInput || '').toLowerCase();
  const tokens = new Set(lower.split(/[^a-z0-9:]+/).filter(Boolean));

  let bestClaim = null;
  let bestScore = 0;

  for (const claim of unrevealed) {
    const explicitKeywords = (episode.keywords?.[claim.id] || []).map((w) =>
      w.toLowerCase()
    );
    const labelWords = claim.shortLabel
      .toLowerCase()
      .split(/\W+/)
      .filter((w) => w.length > 2 && !explicitKeywords.includes(w));

    let score = 0;
    for (const kw of explicitKeywords) {
      if (tokens.has(kw)) {
        score += 4;
      } else if (kw.length >= 3 && lower.includes(kw)) {
        score += 2;
      }
    }

    for (const lw of labelWords) {
      if (tokens.has(lw)) {
        score += 2;
      } else if (lw.length >= 4 && lower.includes(lw)) {
        score += 1;
      }
    }

    if (score > bestScore) {
      bestScore = score;
      bestClaim = claim;
    }
  }

  return { claim: bestClaim, score: bestScore };
}

export function getOfflineReply({
  cleanedInput,
  episode,
  revealedClaimIds,
  isInjectionAttempt,
  preferredClaimId = null,
}) {
  const unrevealed = getUnrevealedClaims(episode, revealedClaimIds);

  if (isInjectionAttempt) {
    return {
      dialogue:
        'Hehe, nice try Detective! My lips are sealed—ask me a mystery question instead!',
      revealed_claim_id: null,
      mood: 'calm',
      child_intent_summary: 'You teased the suspect playfully!',
      source: 'offline',
    };
  }

  const lower = (cleanedInput || '').toLowerCase();
  let bestClaim = preferredClaimId
    ? unrevealed.find((c) => c.id === preferredClaimId) || null
    : null;

  if (!bestClaim) {
    bestClaim = findBestMatchingClaim(cleanedInput, episode, revealedClaimIds).claim;
  }

  // If the child asked a general investigative question ("what happened", "did you", "tell me"),
  // generously reveal the next unrevealed claim so the game never feels stuck.
  const isGeneralQuestion =
    /\b(what|where|when|who|how|why|did|tell|clue|do|happen|truth)\b/i.test(lower);

  if (!bestClaim && isGeneralQuestion && unrevealed.length > 0) {
    bestClaim = unrevealed[0];
  }

  if (bestClaim) {
    const alreadyRevealedCount = revealedClaimIds.length;
    const mood = alreadyRevealedCount >= 1 ? 'nervous' : 'calm';
    const shortTopic = bestClaim.shortLabel.toLowerCase().replace(/^was /, '');

    return {
      dialogue: bestClaim.fact,
      revealed_claim_id: bestClaim.id,
      mood,
      child_intent_summary: `You asked about ${shortTopic.slice(0, 32)}!`,
      source: 'offline',
    };
  }

  if (unrevealed.length === 0) {
    return {
      dialogue:
        'Whoa, I already told you everything! Look closely at your Clue Board!',
      revealed_claim_id: null,
      mood: 'nervous',
      child_intent_summary: 'You checked in with the suspect!',
      source: 'offline',
    };
  }

  const line = PLAYFUL_CHATS[revealedClaimIds.length % PLAYFUL_CHATS.length];
  return {
    dialogue: line,
    revealed_claim_id: null,
    mood: 'calm',
    child_intent_summary: 'You chatted with the suspect!',
    source: 'offline',
  };
}
