import React from 'react';
import { motion } from 'framer-motion';

export default function ClueCard({
  claim,
  selected,
  caught,
  onToggle,
}) {
  return (
    <motion.button
      type="button"
      layout
      initial={{ opacity: 0, scale: 0.85, rotate: -2 }}
      animate={{ opacity: 1, scale: 1, rotate: 0 }}
      whileHover={{ y: -3, scale: 1.025 }}
      whileTap={{ scale: 0.98 }}
      transition={{ type: 'spring', stiffness: 320, damping: 22 }}
      onClick={() => onToggle(claim.id)}
      aria-pressed={selected}
      className={`w-full text-left min-h-[76px] p-4 rounded-2xl shadow-sm hover:shadow-md transition-colors flex items-start gap-3 cursor-pointer ${
        selected
          ? 'bg-sky-100 border-4 border-sky-500 ring-4 ring-sky-200 scale-[1.01]'
          : caught
            ? 'bg-emerald-50 border-2 border-emerald-300'
            : 'bg-white hover:bg-amber-50/70 border-2 border-amber-200'
      }`}
    >
      <span
        className="shrink-0 w-9 h-9 rounded-full bg-amber-100 flex items-center justify-center text-xl mt-0.5"
        aria-hidden="true"
      >
        {caught ? '🌟' : selected ? '📌' : '⭐'}
      </span>
      <div className="flex-1">
        <p className="font-display font-bold text-slate-900 text-base md:text-lg leading-snug">
          {claim.shortLabel}
        </p>
        <p className="text-sm text-slate-600 mt-0.5 leading-snug">
          &ldquo;{claim.fact}&rdquo;
        </p>
      </div>
    </motion.button>
  );
}
