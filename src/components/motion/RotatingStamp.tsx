'use client';

import React from 'react';
import { motion } from 'framer-motion';

interface RotatingStampProps {
  className?: string;
  text?: string;
}

/**
 * RotatingStamp: Kinetic circular SVG stamp with continuous 360° rotation
 * around a central emerald spark emblem.
 */
export default function RotatingStamp({
  className = '',
  text = 'PRO SYSTEM APPS • IA & AUTOMATISATION • ',
}: RotatingStampProps) {
  return (
    <div
      className={`relative inline-flex items-center justify-center w-28 h-28 sm:w-32 sm:h-32 select-none pointer-events-none ${className}`}
      aria-hidden="true"
      dir="ltr"
    >
      {/* Subtle glassmorphic ambient ring */}
      <div className="absolute inset-2 rounded-full bg-white/60 dark:bg-slate-900/50 backdrop-blur-md border border-slate-200/80 dark:border-emerald-500/20 shadow-lg shadow-emerald-500/10" />

      {/* Continuously rotating circular SVG text */}
      <motion.svg
        viewBox="0 0 120 120"
        className="w-full h-full overflow-visible"
        animate={{ rotate: 360 }}
        transition={{
          duration: 20,
          repeat: Infinity,
          ease: 'linear',
        }}
        style={{ willChange: 'transform' }}
      >
        <defs>
          <path
            id="psa-stamp-circle"
            d="M 60, 60 m -44, 0 a 44,44 0 1,1 88,0 a 44,44 0 1,1 -88,0"
          />
        </defs>
        <text className="fill-slate-700 dark:fill-slate-300 text-[9.4px] font-extrabold uppercase tracking-[0.19em]">
          <textPath href="#psa-stamp-circle" startOffset="0%">
            {text}
          </textPath>
        </text>
      </motion.svg>

      {/* Central emerald spark / 4-point star */}
      <motion.div
        className="absolute inset-0 flex items-center justify-center"
        animate={{ scale: [1, 1.15, 1], opacity: [0.85, 1, 0.85] }}
        transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
      >
        <div className="w-9 h-9 rounded-full bg-emerald-500/15 dark:bg-emerald-500/20 border border-emerald-500/30 flex items-center justify-center shadow-[0_0_20px_rgba(16,185,129,0.3)]">
          <svg
            viewBox="0 0 24 24"
            className="w-5 h-5 text-emerald-600 dark:text-emerald-400 fill-current"
          >
            <path d="M12 1L14.8 9.2L23 12L14.8 14.8L12 23L9.2 14.8L1 12L9.2 9.2L12 1Z" />
          </svg>
        </div>
      </motion.div>
    </div>
  );
}
