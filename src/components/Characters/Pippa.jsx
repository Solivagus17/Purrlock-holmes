import React from 'react';

export default function Pippa({
  mood = 'calm',
  speaking = false,
  mouthOpen = false,
  victory = false,
  className = 'w-52 h-52',
}) {
  const animClass = victory
    ? 'animate-bounce-soft'
    : mood === 'busted'
      ? 'animate-shake'
      : mood === 'nervous'
        ? 'animate-wobble'
        : 'animate-breathe';

  return (
    <svg
      viewBox="0 0 220 220"
      className={`${className} character-origin ${animClass}`}
      role="img"
      aria-label={`Pippa Puddlewick the Fox looking ${mood}`}
    >
      {/* Wizard Robe */}
      <path d="M52 214 Q110 148 168 214 Z" fill="#6D28D9" />
      <circle cx="88" cy="192" r="4" fill="#FDE047" />
      <circle cx="132" cy="196" r="4" fill="#FDE047" />
      <circle cx="110" cy="180" r="5" fill="#FDE047" />

      {/* Fox Ears */}
      <polygon points="56,96 42,38 92,68" fill="#EA580C" />
      <polygon points="61,88 52,52 84,71" fill="#FED7AA" />
      <polygon points="164,96 178,38 128,68" fill="#EA580C" />
      <polygon points="159,88 168,52 136,71" fill="#FED7AA" />

      {/* Head */}
      <ellipse cx="110" cy="112" rx="60" ry="52" fill="#F97316" />
      {/* White fox cheeks */}
      <path d="M52 118 Q80 156 110 156 Q140 156 168 118 Q138 126 110 112 Q82 126 52 118 Z" fill="#FFF7ED" />

      {/* Wizard Hat */}
      <ellipse cx="110" cy="66" rx="58" ry="12" fill="#5B21B6" />
      <polygon points="72,64 114,8 148,64" fill="#7C3AED" />
      <rect x="78" y="55" width="64" height="9" rx="4" fill="#FACC15" />

      {/* Eyes */}
      <g className="eye-blink animate-blink">
        <circle cx="84" cy="106" r="9.5" fill="#1E1B4B" />
        <circle cx={mood === 'nervous' ? 88 : 87} cy="103" r="3.5" fill="#FFFFFF" />
        <circle cx="136" cy="106" r="9.5" fill="#1E1B4B" />
        <circle cx={mood === 'nervous' ? 140 : 139} cy="103" r="3.5" fill="#FFFFFF" />
      </g>

      {/* Nose */}
      <ellipse cx="110" cy="122" rx="9" ry="6" fill="#1E1B4B" />

      {mood === 'nervous' && (
        <path d="M164 92 Q172 104 164 110 Q156 104 164 92Z" fill="#38BDF8" />
      )}

      {/* Mouth */}
      {speaking && mouthOpen ? (
        <ellipse cx="110" cy="138" rx="10" ry="8" fill="#7F1D1D" />
      ) : mood === 'busted' ? (
        <circle cx="110" cy="138" r="9" fill="#7F1D1D" />
      ) : mood === 'nervous' ? (
        <path d="M98 139 Q104 134 110 139 Q116 144 122 139" stroke="#1E1B4B" strokeWidth="3.5" fill="none" strokeLinecap="round" />
      ) : (
        <path d="M97 135 Q110 146 123 135" stroke="#1E1B4B" strokeWidth="3.5" fill="none" strokeLinecap="round" />
      )}

      {/* Busted reveal: Silly Enchanted Polka-Dot Sock */}
      {mood === 'busted' && (
        <g transform="translate(150, 128) rotate(-14)">
          <path d="M10 0 L28 0 L28 32 Q28 46 42 46 L42 58 L18 58 Q8 58 8 44 Z" fill="#A78BFA" stroke="#4C1D95" strokeWidth="2.5" />
          <circle cx="19" cy="14" r="3.5" fill="#FDE047" />
          <circle cx="18" cy="30" r="3.5" fill="#FDE047" />
          <circle cx="30" cy="51" r="3.5" fill="#FDE047" />
        </g>
      )}
    </svg>
  );
}
