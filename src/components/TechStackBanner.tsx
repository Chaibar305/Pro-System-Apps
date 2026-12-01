'use client';

import React from 'react';
import { useLocale } from '@/context/LocaleContext';
import { TECH_STACK } from '@/data/techStack';
import { Code2 } from 'lucide-react';

export default function TechStackBanner() {
  const { t, dir } = useLocale();

  // Duplicate tech stack list for smooth seamless infinite marquee looping
  const duplicatedStack = [...TECH_STACK, ...TECH_STACK];

  return (
    <section className="py-14 border-y border-slate-200 dark:border-slate-800/80 bg-white/50 dark:bg-[#090D14] relative overflow-hidden transition-colors duration-300" dir={dir}>
      {/* Side gradient overlays for seamless fading */}
      <div className="absolute top-0 bottom-0 left-0 w-24 sm:w-40 bg-gradient-to-r from-white dark:from-[#090D14] via-white/90 dark:via-[#090D14]/90 to-transparent z-10 pointer-events-none" />
      <div className="absolute top-0 bottom-0 right-0 w-24 sm:w-40 bg-gradient-to-l from-white dark:from-[#090D14] via-white/90 dark:via-[#090D14]/90 to-transparent z-10 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-6 text-center">
        <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-emerald-700 dark:text-emerald-400">
          <Code2 className="w-3.5 h-3.5" />
          <span>{t('techStack.title', 'Technologies Modernes & Écosystème Haute Performance')}</span>
        </div>
        <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
          {t(
            'techStack.subtitle',
            'Zéro compromis sur la robustesse, la scalabilité et la sécurité de vos données.'
          )}
        </p>
      </div>

      {/* Marquee Container */}
      <div className="relative w-full overflow-hidden flex items-center py-2">
        <div className="animate-marquee flex gap-4 sm:gap-6 items-center">
          {duplicatedStack.map((tech, idx) => (
            <div
              key={`${tech.name}-${idx}`}
              className="flex items-center gap-3 px-5 py-3 rounded-2xl bg-white dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 hover:border-emerald-500/40 hover:bg-slate-50 dark:hover:bg-slate-800/60 transition-all duration-200 group shrink-0 shadow-sm hover:shadow-md"
            >
              <div className="w-2.5 h-2.5 rounded-full bg-emerald-500 dark:bg-emerald-400 group-hover:scale-125 transition-transform shadow-[0_0_8px_#10B981]" />
              <div className="flex flex-col">
                <span className="text-sm font-bold text-slate-900 dark:text-white group-hover:text-emerald-600 dark:group-hover:text-emerald-300 transition-colors">
                  {tech.name}
                </span>
                <span className="text-[10px] text-slate-500 dark:text-slate-400 font-mono tracking-tight">
                  {tech.badge}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
