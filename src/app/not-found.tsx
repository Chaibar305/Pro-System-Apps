'use client';

import React from 'react';
import Link from 'next/link';
import { useLocale } from '@/context/LocaleContext';
import { Terminal, ArrowRight } from 'lucide-react';

export default function NotFound() {
  const { t, dir } = useLocale();

  return (
    <main
      dir={dir}
      className="min-h-screen flex items-center justify-center bg-slate-50 dark:bg-[#0B0F17] text-slate-800 dark:text-slate-100 px-4 py-16"
    >
      <div className="w-full max-w-2xl rounded-3xl border border-slate-200/80 dark:border-slate-800/80 bg-white/80 dark:bg-slate-900/60 shadow-2xl p-8 sm:p-10">
        <div className="flex items-center justify-center">
          <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-emerald-500 via-teal-500 to-emerald-700 p-0.5 shadow-lg shadow-emerald-500/20">
            <div className="w-full h-full rounded-[14px] bg-slate-50 dark:bg-[#0B0F17] flex items-center justify-center">
              <Terminal className="w-6 h-6 text-emerald-600 dark:text-emerald-400" />
            </div>
          </div>
        </div>

        <h1 className="mt-6 text-4xl sm:text-5xl font-black tracking-tight text-slate-900 dark:text-white text-center">
          {t('notFound.title', 'Page introuvable')}
        </h1>

        <p className="mt-4 text-sm sm:text-base text-center text-slate-600 dark:text-slate-400 leading-relaxed">
          {t(
            'notFound.description',
            'La page que vous recherchez n’existe pas. Revenez à l’accueil pour accéder aux sections du site.'
          )}
        </p>

        <div className="mt-8 flex flex-col sm:flex-row items-stretch sm:items-center gap-3 justify-center">
          <Link
            href="/"
            className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-emerald-500 via-teal-500 to-emerald-600 text-slate-950 font-black text-sm uppercase tracking-wider shadow-lg shadow-emerald-500/20 hover:from-emerald-400 hover:to-teal-500 transition-transform hover:scale-[1.01] active:scale-[0.99]"
          >
            {t('notFound.backHome', 'Retour à l’accueil')}
            <ArrowRight className="w-4 h-4 rtl:rotate-180" />
          </Link>

          <a
            href="/#contact"
            className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-white dark:bg-slate-900/50 border border-slate-200 dark:border-slate-800 text-slate-800 dark:text-slate-100 font-bold text-sm hover:border-emerald-500/50 hover:text-emerald-700 dark:hover:text-emerald-300 transition-colors"
          >
            {t('notFound.contactCta', 'Contacter PSA')}
          </a>
        </div>
      </div>
    </main>
  );
}
