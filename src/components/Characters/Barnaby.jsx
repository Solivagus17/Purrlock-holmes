import React from 'react';

export default function Barnaby({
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
      aria-label={`Barnaby the Bear looking ${mood}`}
    >
      {/* Ears */}
      <circle cx="52" cy="54" r="24" fill="#9C6644" />
      <circle cx="52" cy="54" r="13" fill="#DDB892" />
      <circle cx="168" cy="54" r="24" fill="#9C6644" />
      <circle cx="168" cy="54" r="13" fill="#DDB892" />

      {/* Body */}
      <ellipse cx="110" cy="182" rx="64" ry="44" fill="#9C6644" />
      <ellipse cx="110" cy="185" rx="38" ry="28" fill="#E6CCB2" />
      {/* Bowtie */}
      <polygon points="94,155 110,164 94,173" fill="#38BDF8" />
      <polygon points="126,155 110,164 126,173" fill="#38BDF8" />
      <circle cx="110" cy="164" r="6" fill="#0284C7" />

      {/* Head */}
      <circle cx="110" cy="102" r="62" fill="#B07D56" />

      {/* Muzzle */}
      <ellipse cx="110" cy="122" rx="28" ry="22" fill="#EDE0D4" />
      <ellipse cx="110" cy="112" rx="11" ry="8" fill="#3D2618" />

      {/* Cheeks */}
      <circle cx="67" cy="116" r="10" fill="#F9A8D4" opacity="0.55" />
      <circle cx="153" cy="116" r="10" fill="#F9A8D4" opacity="0.55" />

      {/* Eyes */}
      <g className="eye-blink animate-blink">
        <circle cx="84" cy="92" r="10" fill="#1E293B" />
        <circle cx={mood === 'nervous' ? 88 : 87} cy="89" r="3.5" fill="#FFFFFF" />
        <circle cx="136" cy="92" r="10" fill="#1E293B" />
        <circle cx={mood === 'nervous' ? 140 : 139} cy="89" r="3.5" fill="#FFFFFF" />
      </g>

      {/* Eyebrows */}
      {mood === 'nervous' && (
        <>
          <path d="M70 76 Q84 70 96 78" stroke="#5C3A21" strokeWidth="4.5" fill="none" strokeLinecap="round" />
          <path d="M124 78 Q136 70 150 76" stroke="#5C3A21" strokeWidth="4.5" fill="none" strokeLinecap="round" />
          <path d="M162 72 Q170 84 162 90 Q154 84 162 72Z" fill="#38BDF8" />
        </>
      )}

      {/* Mouth */}
      {speaking && mouthOpen ? (
        <ellipse cx="110" cy="131" rx="11" ry="9" fill="#5C2B29" />
      ) : mood === 'busted' ? (
        <circle cx="110" cy="131" r="10" fill="#5C2B29" />
      ) : mood === 'nervous' ? (
        <path d="M97 132 Q104 127 110 132 Q116 137 123 132" stroke="#3D2618" strokeWidth="4" fill="none" strokeLinecap="round" />
      ) : (
        <path d="M96 128 Q110 140 124 128" stroke="#3D2618" strokeWidth="4" fill="none" strokeLinecap="round" />
      )}

      {/* Busted reveal: Golden Cupcake */}
      {mood === 'busted' && (
        <g transform="translate(148, 138)">
          <polygon points="8,24 44,24 38,48 14,48" fill="#F59E0B" />
          <path d="M6 25 Q12 6 26 8 Q40 6 46 25 Z" fill="#FDE047" />
          <circle cx="26" cy="6" r="5" fill="#FB7185" />
        </g>
      )}
    </svg>
  );
}
