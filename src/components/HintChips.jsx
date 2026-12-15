import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Biscuit from './Characters/Biscuit.jsx';

export default function HintChips({
  hints,
  visible,
  onShowHints,
  onSelectHint,
  wearingHat = false,
  disabled = false,
}) {
  return (
    <div className="w-full bg-white/85 rounded-3xl p-3 border-2 border-amber-200/90 shadow-sm">
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <Biscuit
            wearingHat={wearingHat}
            wagging={visible}
            className="w-10 h-10 shrink-0"
          />
          <div className="text-left">
            <p className="font-display font-bold text-sm md:text-base text-slate-800 leading-tight">
              Questions to Ask
            </p>
            <p className="text-xs font-semibold text-slate-500">
              Say one aloud or tap!
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={onShowHints}
          aria-expanded={visible}
          aria-label={visible ? 'Hide question ideas' : 'Show question ideas'}
          className="min-h-[38px] px-3 rounded-xl bg-yellow-100 hover:bg-yellow-200 border-2 border-yellow-300 shadow-sm flex items-center gap-1 font-display font-bold text-slate-800 text-xs transition-all duration-150 hover:-translate-y-0.5 hover:scale-105 hover:shadow-md active:scale-95"
        >
          <span aria-hidden="true">💡</span>
          <span>{visible ? 'Hide' : 'Show'}</span>
        </button>
      </div>

      <AnimatePresence>
        {visible && hints.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 4 }}
            className="mt-2 flex flex-wrap gap-2"
          >
            {hints.map((hint) => (
              <motion.button
                key={hint.id}
                type="button"
                disabled={disabled || hint.isBoardHint}
                whileHover={
                  disabled || hint.isBoardHint
                    ? undefined
                    : { y: -3, scale: 1.04 }
                }
                whileTap={
                  disabled || hint.isBoardHint ? undefined : { scale: 0.96 }
                }
                onClick={() => onSelectHint(hint)}
                className="min-h-[42px] px-3.5 py-1.5 rounded-2xl bg-amber-50/70 hover:bg-amber-100 border-2 border-amber-300 hover:border-amber-400 shadow-sm hover:shadow-md font-display font-bold text-slate-800 text-sm text-left transition-colors disabled:opacity-75"
              >
                💬 &ldquo;{hint.text}&rdquo;
              </motion.button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
