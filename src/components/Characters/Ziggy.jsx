import React from 'react';

export default function Ziggy({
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
      aria-label={`Ziggy Zoomwhistle the Raccoon looking ${mood}`}
    >
      {/* Guard Uniform */}
      <path d="M50 215 Q110 154 170 215 Z" fill="#0F766E" />
      {/* Gold Guard Badge */}
      <polygon points="136,180 140,188 149,189 142,195 144,203 136,199 128,203 130,195 123,189 132,188" fill="#FACC15" />

      {/* Ears */}
      <circle cx="58" cy="66" r="21" fill="#64748B" />
      <circle cx="58" cy="66" r="11" fill="#CBD5E1" />
      <circle cx="162" cy="66" r="21" fill="#64748B" />
      <circle cx="162" cy="66" r="11" fill="#CBD5E1" />

      {/* Raccoon Head */}
      <ellipse cx="110" cy="112" rx="64" ry="54" fill="#94A3B8" />
      {/* Iconic Mask */}
      <ellipse cx="83" cy="108" rx="23" ry="17" fill="#334155" />
      <ellipse cx="137" cy="108" rx="23" ry="17" fill="#334155" />
      <rect x="82" y="102" width="56" height="12" fill="#334155" />

      {/* Snout */}
      <ellipse cx="110" cy="130" rx="24" ry="19" fill="#F1F5F9" />
      <ellipse cx="110" cy="121" rx="9" ry="6.5" fill="#0F172A" />

      {/* Guard Cap */}
      <path d="M62 72 Q110 40 158 72 Z" fill="#115E59" />
      <rect x="56" y="68" width="108" height="10" rx="5" fill="#0F172A" />
      <circle cx="110" cy="60" r="6" fill="#FACC15" />

      {/* Eyes */}
      <g className="eye-blink animate-blink">
        <circle cx="84" cy="108" r="8.5" fill="#FFFFFF" />
        <circle cx={mood === 'nervous' ? 87 : 85} cy="108" r="4.5" fill="#0F172A" />
        <circle cx="136" cy="108" r="8.5" fill="#FFFFFF" />
        <circle cx={mood === 'nervous' ? 139 : 137} cy="108" r="4.5" fill="#0F172A" />
      </g>

      {mood === 'nervous' && (
        <path d="M167 88 Q175 100 167 106 Q159 100 167 88Z" fill="#38BDF8" />
      )}

      {/* Mouth */}
      {speaking && mouthOpen ? (
        <ellipse cx="110" cy="138" rx="10" ry="7.5" fill="#334155" />
      ) : mood === 'busted' ? (
        <circle cx="110" cy="138" r="8.5" fill="#334155" />
      ) : mood === 'nervous' ? (
        <path d="M98 139 Q104 134 110 139 Q116 144 122 139" stroke="#0F172A" strokeWidth="3.5" fill="none" strokeLinecap="round" />
      ) : (
        <path d="M96 135 Q110 144 124 134" stroke="#0F172A" strokeWidth="3.5" fill="none" strokeLinecap="round" />
      )}

      {/* Busted reveal: Clockwork Comet */}
      {mood === 'busted' && (
        <g transform="translate(152, 134)">
          <circle cx="24" cy="24" r="16" fill="#FACC15" stroke="#B45309" strokeWidth="3" />
          <circle cx="24" cy="24" r="6" fill="#FEF08A" />
          <path d="M4 34 L12 28 M8 42 L18 34" stroke="#38BDF8" strokeWidth="3" strokeLinecap="round" />
        </g>
      )}
    </svg>
  );
}
