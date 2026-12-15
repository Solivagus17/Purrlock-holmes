import React from 'react';
import Barnaby from './Barnaby.jsx';
import Pippa from './Pippa.jsx';
import Ziggy from './Ziggy.jsx';

export function Dottie({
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
      aria-label={`Dottie the Duck looking ${mood}`}
    >
      {/* Body */}
      <ellipse cx="110" cy="178" rx="60" ry="40" fill="#FDE047" />
      {/* Wing */}
      <ellipse cx="64" cy="172" rx="22" ry="14" fill="#FACC15" transform="rotate(-18 64 172)" />
      {/* Head */}
      <circle cx="110" cy="100" r="56" fill="#FEF08A" />
      {/* Cute tuft */}
      <path d="M104 45 Q110 26 118 44 Q124 30 126 48" stroke="#FACC15" strokeWidth="7" fill="none" strokeLinecap="round" />
      {/* Cheeks */}
      <circle cx="70" cy="112" r="9" fill="#FDA4AF" opacity="0.65" />
      <circle cx="150" cy="112" r="9" fill="#FDA4AF" opacity="0.65" />

      {/* Eyes */}
      <g className="eye-blink animate-blink">
        <circle cx="86" cy="92" r="9.5" fill="#1E293B" />
        <circle cx={mood === 'nervous' ? 90 : 89} cy="89" r="3.5" fill="#FFFFFF" />
        <circle cx="134" cy="92" r="9.5" fill="#1E293B" />
        <circle cx={mood === 'nervous' ? 138 : 137} cy="89" r="3.5" fill="#FFFFFF" />
      </g>

      {mood === 'nervous' && (
        <path d="M162 76 Q170 88 162 94 Q154 88 162 76Z" fill="#38BDF8" />
      )}

      {/* Beak */}
      <ellipse cx="110" cy="118" rx="22" ry={speaking && mouthOpen ? 14 : 10} fill="#FB923C" />
      {speaking && mouthOpen && (
        <ellipse cx="110" cy="122" rx="12" ry="6" fill="#9A3412" />
      )}

      {/* Busted reveal: Giggle Balloon */}
      {mood === 'busted' && (
        <g transform="translate(152, 82)">
          <ellipse cx="24" cy="28" rx="20" ry="24" fill="#F472B6" />
          <path d="M16 26 Q24 34 32 26" stroke="#FFFFFF" strokeWidth="3" fill="none" strokeLinecap="round" />
          <path d="M24 52 Q20 76 28 96" stroke="#F59E0B" strokeWidth="3" fill="none" />
        </g>
      )}
    </svg>
  );
}

export function SuspectAvatar({ suspectId, ...props }) {
  switch (suspectId) {
    case 'pippa':
      return <Pippa {...props} />;
    case 'ziggy':
      return <Ziggy {...props} />;
    case 'dottie':
      return <Dottie {...props} />;
    case 'barnaby':
    default:
      return <Barnaby {...props} />;
  }
}

export default function Mascot({ className = 'w-44 h-44' }) {
  return (
    <svg
      viewBox="0 0 220 220"
      className={`${className} character-origin animate-bounce-soft`}
      role="img"
      aria-label="Purrlock Holmes Cute Cat Detective Mascot"
    >
      {/* Curled Cat Tail */}
      <path
        d="M150 182 Q196 170 190 132 Q186 114 172 122"
        stroke="#F59E0B"
        strokeWidth="14"
        strokeLinecap="round"
        fill="none"
      />
      <path
        d="M178 124 Q174 119 172 122"
        stroke="#FFFBEB"
        strokeWidth="10"
        strokeLinecap="round"
        fill="none"
      />

      {/* Body & Cozy Detective Coat */}
      <ellipse cx="110" cy="182" rx="50" ry="32" fill="#D97706" />
      <path d="M72 164 Q110 154 148 164 L156 206 Q110 214 64 206 Z" fill="#B45309" />
      {/* Cream Belly / Scarf */}
      <path d="M90 156 Q110 176 130 156 L122 206 Q110 210 98 206 Z" fill="#FFFBEB" />
      {/* Coat Lapels */}
      <path d="M84 156 L102 178 L88 184 L74 166 Z" fill="#92400E" />
      <path d="M136 156 L118 178 L132 184 L146 166 Z" fill="#92400E" />
      {/* Tiny Gold Detective Badge */}
      <circle cx="90" cy="188" r="7" fill="#FACC15" stroke="#FEF08A" strokeWidth="2" />

      {/* Cat Ears */}
      <path d="M64 86 L50 32 L96 62 Z" fill="#FB923C" stroke="#EA580C" strokeWidth="3" strokeLinejoin="round" />
      <path d="M65 78 L57 44 L88 64 Z" fill="#FDA4AF" />
      <path d="M156 86 L170 32 L124 62 Z" fill="#FB923C" stroke="#EA580C" strokeWidth="3" strokeLinejoin="round" />
      <path d="M155 78 L163 44 L132 64 Z" fill="#FDA4AF" />

      {/* Cat Head */}
      <ellipse cx="110" cy="108" rx="54" ry="48" fill="#FDBA74" />
      {/* Cute Tabby Forehead Stripes */}
      <path d="M100 66 Q102 74 100 80" stroke="#EA580C" strokeWidth="4" strokeLinecap="round" />
      <path d="M110 64 Q110 74 110 82" stroke="#EA580C" strokeWidth="4.5" strokeLinecap="round" />
      <path d="M120 66 Q118 74 120 80" stroke="#EA580C" strokeWidth="4" strokeLinecap="round" />

      {/* Detective Hat sitting neatly between ears */}
      <ellipse cx="110" cy="60" rx="40" ry="8.5" fill="#78350F" />
      <path d="M80 60 Q85 32 110 30 Q135 32 140 60 Z" fill="#B45309" />
      <rect x="81" y="51" width="58" height="6" rx="3" fill="#F59E0B" />

      {/* Rosy Cheeks */}
      <ellipse cx="70" cy="116" rx="9" ry="5.5" fill="#FDA4AF" opacity="0.75" />
      <ellipse cx="150" cy="116" rx="9" ry="5.5" fill="#FDA4AF" opacity="0.75" />

      {/* Big Sparkling Eyes */}
      <g className="eye-blink animate-blink">
        <circle cx="88" cy="100" r="9.5" fill="#1E293B" />
        <circle cx="91" cy="96.5" r="3.5" fill="#FFFFFF" />
        <circle cx="85" cy="103" r="1.5" fill="#FFFFFF" />
        <circle cx="132" cy="100" r="9.5" fill="#1E293B" />
        <circle cx="135" cy="96.5" r="3.5" fill="#FFFFFF" />
        <circle cx="129" cy="103" r="1.5" fill="#FFFFFF" />
      </g>

      {/* Cream Muzzle */}
      <ellipse cx="110" cy="122" rx="22" ry="15" fill="#FFFBEB" />

      {/* Pink Cat Nose */}
      <path d="M104 114 Q110 112 116 114 L111 120 Q110 121 109 120 Z" fill="#F43F5E" />

      {/* Cute :3 Cat Smile */}
      <path
        d="M99 124 Q104.5 131 110 124 Q115.5 131 121 124"
        stroke="#1E293B"
        strokeWidth="3.2"
        fill="none"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* Whiskers */}
      <g stroke="#9A3412" strokeWidth="2.4" strokeLinecap="round" opacity="0.75">
        <path d="M46 108 L68 112" />
        <path d="M44 118 L67 118" />
        <path d="M48 128 L69 124" />
        <path d="M174 108 L152 112" />
        <path d="M176 118 L153 118" />
        <path d="M172 128 L151 124" />
      </g>

      {/* Mini Magnifying Glass held in Right Paw */}
      <g transform="translate(136, 128) rotate(12)">
        <rect x="14" y="28" width="8" height="24" rx="4" fill="#F59E0B" />
        <circle cx="18" cy="18" r="15" fill="#BAE6FD" stroke="#0284C7" strokeWidth="4.5" />
        <circle cx="13" cy="13" r="3" fill="#FFFFFF" opacity="0.9" />
      </g>

      {/* Cute Front Paws */}
      <ellipse cx="80" cy="186" rx="13" ry="9.5" fill="#FDBA74" stroke="#EA580C" strokeWidth="2" />
      <ellipse cx="144" cy="176" rx="12" ry="9.5" fill="#FDBA74" stroke="#EA580C" strokeWidth="2" />
    </svg>
  );
}
