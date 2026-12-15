import React from 'react';

export default function Biscuit({
  wearingHat = false,
  wagging = false,
  className = 'w-20 h-20',
}) {
  return (
    <svg
      viewBox="0 0 140 140"
      className={`${className} character-origin ${wagging ? 'animate-wobble' : 'animate-breathe'}`}
      role="img"
      aria-label="Biscuit the Beagle sidekick"
    >
      {/* Tail */}
      <path
        d="M110 105 Q128 84 122 68"
        stroke="#B45309"
        strokeWidth="10"
        strokeLinecap="round"
        fill="none"
      />
      {/* Body */}
      <ellipse cx="70" cy="112" rx="38" ry="24" fill="#FEF3C7" />
      <ellipse cx="70" cy="108" rx="28" ry="12" fill="#38BDF8" />

      {/* Floppy Beagle Ears */}
      <ellipse cx="32" cy="72" rx="15" ry="28" fill="#92400E" transform="rotate(14 32 72)" />
      <ellipse cx="108" cy="72" rx="15" ry="28" fill="#92400E" transform="rotate(-14 108 72)" />

      {/* Head */}
      <circle cx="70" cy="64" r="34" fill="#FDE68A" />
      <ellipse cx="70" cy="74" rx="18" ry="14" fill="#FFFFFF" />

      {/* Optional Detective Hat (Series 3) */}
      {wearingHat && (
        <g>
          <ellipse cx="70" cy="34" rx="30" ry="7" fill="#0F766E" />
          <path d="M46 34 Q70 10 94 34 Z" fill="#14B8A6" />
          <rect x="48" y="29" width="44" height="5" fill="#FACC15" />
        </g>
      )}

      {/* Eyes */}
      <g className="eye-blink animate-blink">
        <circle cx="57" cy="58" r="5.5" fill="#1E293B" />
        <circle cx="59" cy="56" r="2" fill="#FFFFFF" />
        <circle cx="83" cy="58" r="5.5" fill="#1E293B" />
        <circle cx="85" cy="56" r="2" fill="#FFFFFF" />
      </g>

      {/* Nose & happy smile */}
      <ellipse cx="70" cy="69" rx="6.5" ry="4.5" fill="#1E293B" />
      <path d="M61 78 Q70 86 79 78" stroke="#1E293B" strokeWidth="3" fill="none" strokeLinecap="round" />
    </svg>
  );
}
