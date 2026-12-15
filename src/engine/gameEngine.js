export function makePairKey(idA, idB) {
  return [idA, idB].sort().join('::');
}

export function revealClaim(revealedClaimIds, claimId, episode) {
  if (!claimId || !episode) return revealedClaimIds;
  const exists = episode.claims.some((c) => c.id === claimId);
  if (!exists || revealedClaimIds.includes(claimId)) {
    return revealedClaimIds;
  }
  return [...revealedClaimIds, claimId];
}

export function getUnrevealedClaims(episode, revealedClaimIds) {
  if (!episode) return [];
  return episode.claims.filter((c) => !revealedClaimIds.includes(c.id));
}

export function isContradictionPair(idA, idB, episode) {
  if (!idA || !idB || idA === idB || !episode) return null;
  const targetKey = makePairKey(idA, idB);
  const matched = episode.contradictions.some(
    ([a, b]) => makePairKey(a, b) === targetKey
  );
  return matched ? targetKey : null;
}

export function validatePair(selectedIds, caughtPairKeys, episode) {
  if (!selectedIds || selectedIds.length !== 2) {
    return { status: 'incomplete', pairKey: null };
  }
  const [idA, idB] = selectedIds;
  const pairKey = isContradictionPair(idA, idB, episode);
  if (!pairKey) {
    return { status: 'no_match', pairKey: null };
  }
  if (caughtPairKeys.includes(pairKey)) {
    return { status: 'already_caught', pairKey };
  }
  return { status: 'match', pairKey };
}

export function hasWonEpisode(caughtPairKeys, contradictionsToWin) {
  return caughtPairKeys.length >= contradictionsToWin;
}

const IRREGULAR_PAST_TO_BASE = {
  saw: 'see',
  heard: 'hear',
  went: 'go',
  did: 'do',
  had: 'have',
  cast: 'cast',
  flew: 'fly',
  ate: 'eat',
  made: 'make',
  came: 'come',
  built: 'build',
  said: 'say',
  stayed: 'stay',
  visited: 'visit',
  locked: 'lock',
  checked: 'check',
  planned: 'plan',
  carried: 'carry',
  spotted: 'spot',
  opened: 'open',
  sounded: 'sound',
};

function toYouPerspective(text) {
  return text
    .replace(/\b(Barnaby|Dottie|Pippa|Ziggy)'s\b/gi, 'your')
    .replace(/\b(Barnaby|Dottie|Pippa|Ziggy)\b/gi, 'you')
    .replace(/\b(he|she)\b/gi, 'you')
    .replace(/\b(his|her)\b/gi, 'your')
    .replace(/\bhim\b/gi, 'you');
}

export function toShortChildQuestion(rawHint, shortLabel = '') {
  if (!rawHint || typeof rawHint !== 'string') {
    return shortLabel ? `What about ${shortLabel.toLowerCase()}?` : 'Where were you?';
  }

  let q = rawHint
    .trim()
    .replace(/^Ask\s+(?:Barnaby|Dottie|Pippa|Ziggy)\s+/i, '')
    .replace(/^Ask\s+/i, '')
    .replace(/[!?.]+$/, '')
    .trim();

  // "where he/she was ..." -> "Where were you ...?"
  if (/^where\s+(?:he|she|Barnaby|Dottie|Pippa|Ziggy)\s+was\b/i.test(q)) {
    q = q.replace(
      /^where\s+(?:he|she|Barnaby|Dottie|Pippa|Ziggy)\s+was\b/i,
      'Where were you'
    );
    return `${toYouPerspective(q)}?`;
  }

  // "where <something> was" -> "Where was <something>?"
  if (/^where\s+.+\s+was$/i.test(q)) {
    const inner = q.replace(/^where\s+/i, '').replace(/\s+was$/i, '');
    return `Where was ${toYouPerspective(inner)}?`;
  }

  // "where <subject> stayed/parked/came/are hiding..."
  if (/^where\s+/i.test(q)) {
    q = toYouPerspective(q);
    q = q.replace(
      /^where\s+you\s+([a-z]+)\b/i,
      (_, v) => `Where did you ${IRREGULAR_PAST_TO_BASE[v.toLowerCase()] || v}`
    );
    q = q.replace(
      /^where\s+your\s+(.+?)\s+was\s+([a-z]+)$/i,
      'Where was your $1 $2'
    );
    q = q.replace(
      /^where\s+(.+?)\s+(are|were|is|was)\s+(.+)$/i,
      (_, subj, be, rest) => `Where ${be.toLowerCase()} ${subj} ${rest}`
    );
    q = q.replace(
      /^where\s+(.+?)\s+(came)\s+from$/i,
      (_, subj) => `Where did ${subj} come from`
    );
    return `${q.charAt(0).toUpperCase()}${q.slice(1)}?`;
  }

  // "if he/she likes/knows/..." -> "Do you like/know ...?"
  let match = q.match(/^if\s+(?:he|she|Barnaby|Dottie|Pippa|Ziggy)\s+(likes|knows|has)\s+(.+)$/i);
  if (match) {
    const base = match[1].toLowerCase().replace(/s$/, '');
    return `Do you ${base} ${toYouPerspective(match[2])}?`;
  }

  // "if he/she was ..." -> "Were you ...?"
  match = q.match(/^if\s+(?:he|she|Barnaby|Dottie|Pippa|Ziggy)\s+was\s+(.+)$/i);
  if (match) {
    return `Were you ${toYouPerspective(match[1])}?`;
  }

  // "if he/she <past verb> ..." -> "Did you <base verb> ...?"
  match = q.match(/^if\s+(?:he|she|Barnaby|Dottie|Pippa|Ziggy)\s+([a-z]+)\s+(.+)$/i);
  if (match) {
    const verb = match[1].toLowerCase();
    const base = IRREGULAR_PAST_TO_BASE[verb] || verb.replace(/ed$/, '');
    return `Did you ${base} ${toYouPerspective(match[2]).replace(/\s+today$/i, '')}?`;
  }

  // "if his/her <noun> is/was/are ..." -> "Is/Was/Are your <noun> ...?"
  match = q.match(/^if\s+(?:his|her)\s+(.+?)\s+(is|was|are|were)\s+(.+)$/i);
  if (match) {
    const be = match[2].charAt(0).toUpperCase() + match[2].slice(1).toLowerCase();
    return `${be} your ${match[1]} ${toYouPerspective(match[3])}?`;
  }

  // "if <other subject> ..." -> clean Yes/No question
  match = q.match(/^if\s+(.+?)\s+(were|was|visited|sounded|opened|built|said)\s*(.*)$/i);
  if (match) {
    const subj = toYouPerspective(match[1]);
    const verb = match[2].toLowerCase();
    const rest = toYouPerspective(match[3] || '').trim();
    if (verb === 'were' || verb === 'was') {
      return `${verb.charAt(0).toUpperCase()}${verb.slice(1)} ${subj}${rest ? ` ${rest}` : ''}?`;
    }
    const base = IRREGULAR_PAST_TO_BASE[verb] || verb.replace(/ed$/, '');
    return `Did ${subj} ${base}${rest ? ` ${rest}` : ''}?`;
  }

  if (/^if\s+/i.test(q)) {
    return `Did ${toYouPerspective(q.replace(/^if\s+/i, ''))}?`;
  }

  // "what is ..." -> "What's ...?"
  if (/^what\s+is\s+/i.test(q)) {
    return `What's ${toYouPerspective(q.replace(/^what\s+is\s+/i, ''))}?`;
  }

  if (/^what\s+spells\s+she\s+knows/i.test(q)) {
    return 'What spells do you know?';
  }

  if (/^what\s+(?:he|she)\s+did\s+/i.test(q)) {
    return `What did you do ${toYouPerspective(q.replace(/^what\s+(?:he|she)\s+did\s+/i, ''))}?`;
  }

  // "what happened to ..."
  if (/^what\s+/i.test(q)) {
    return `${toYouPerspective(q).charAt(0).toUpperCase()}${toYouPerspective(q).slice(1)}?`;
  }

  // "how he feels about ..." / "how he/she <past> ..."
  if (/^how\s+(?:he|she)\s+feels\s+/i.test(q)) {
    return `How do you feel ${toYouPerspective(q.replace(/^how\s+(?:he|she)\s+feels\s+/i, ''))}?`;
  }
  match = q.match(/^how\s+(?:he|she)\s+([a-z]+)\s+(.+)$/i);
  if (match) {
    const base = IRREGULAR_PAST_TO_BASE[match[1].toLowerCase()] || match[1];
    return `How did you ${base} ${toYouPerspective(match[2])}?`;
  }

  // "why ..."
  if (/^why\s+(?:he|she)\s+was\s+/i.test(q)) {
    return `Why were you ${toYouPerspective(q.replace(/^why\s+(?:he|she)\s+was\s+/i, ''))}?`;
  }
  if (/^why\s+/i.test(q)) {
    return `${toYouPerspective(q).replace(/^why\s+your\s+(.+?)\s+has\s+/i, 'Why does your $1 have ').replace(/^why\s+/i, 'Why ')}?`;
  }

  // "who ..."
  if (/^who\s+/i.test(q)) {
    return `${toYouPerspective(q).charAt(0).toUpperCase()}${toYouPerspective(q).slice(1)}?`;
  }

  // "about ..."
  if (/^about\s+/i.test(q)) {
    return `What about ${toYouPerspective(q.replace(/^about\s+/i, ''))}?`;
  }

  return `${toYouPerspective(q).charAt(0).toUpperCase()}${toYouPerspective(q).slice(1)}?`;
}

export function getDeterministicHints(episode, revealedClaimIds, count = 2) {
  if (!episode) return [];
  const unrevealed = getUnrevealedClaims(episode, revealedClaimIds);
  if (unrevealed.length === 0) {
    return [
      {
        id: 'HINT_CATCH',
        text: 'Tap two clues on the board that do not match!',
        isBoardHint: true,
      },
    ];
  }

  // Prefer pairing one claim from an incomplete contradiction so the child makes smooth progress
  const prioritized = [...unrevealed].sort((a, b) => {
    const aHasPartnerRevealed = episode.contradictions.some(
      ([x, y]) =>
        (x === a.id && revealedClaimIds.includes(y)) ||
        (y === a.id && revealedClaimIds.includes(x))
    );
    const bHasPartnerRevealed = episode.contradictions.some(
      ([x, y]) =>
        (x === b.id && revealedClaimIds.includes(y)) ||
        (y === b.id && revealedClaimIds.includes(x))
    );
    return Number(bHasPartnerRevealed) - Number(aHasPartnerRevealed);
  });

  return prioritized.slice(0, count).map((claim) => {
    const rawHint =
      episode.hintBank[claim.id] || `Ask about ${claim.shortLabel.toLowerCase()}!`;
    return {
      id: claim.id,
      text: toShortChildQuestion(rawHint, claim.shortLabel),
      isBoardHint: false,
    };
  });
}

export function calculateStars(revealedCount, totalClaims) {
  if (revealedCount <= Math.ceil(totalClaims * 0.75)) return 3;
  return 3; // Zero-shame: every solved case celebrates full detective triumph!
}
