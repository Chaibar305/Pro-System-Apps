'use client';

import React, { useState, useEffect } from 'react';
import { useLocale, CURRENCIES } from '@/context/LocaleContext';
import { Locale, Currency } from '@/types';
import { X, Check, Globe, Coins } from 'lucide-react';

interface LanguageOption {
  code: Locale;
  label: string;
  nativeName: string;
  flag: string;
  dir: 'ltr' | 'rtl';
}

const LANGUAGES: LanguageOption[] = [
  { code: 'fr', label: 'Français', nativeName: 'Français', flag: '🇫🇷', dir: 'ltr' },
  { code: 'ar', label: 'Arabe', nativeName: 'العربية (المغرب / الشرق الأوسط)', flag: '🇲🇦', dir: 'rtl' },
  { code: 'en', label: 'Anglais', nativeName: 'English (US / Global)', flag: '🇺🇸', dir: 'ltr' },
  { code: 'es', label: 'Espagnol', nativeName: 'Español', flag: '🇪🇸', dir: 'ltr' },
];

export default function LanguageCurrencyModal() {
  const {
    locale,
    currency,
    isPreferenceModalOpen,
    closePreferenceModal,
    setLocaleAndCurrency,
    t,
    dir,
  } = useLocale();

  const [selectedLocale, setSelectedLocale] = useState<Locale>(locale);
  const [selectedCurrency, setSelectedCurrency] = useState<Currency>(currency);

  useEffect(() => {
    if (isPreferenceModalOpen) {
      setSelectedLocale(locale);
      setSelectedCurrency(currency);
    }
  }, [isPreferenceModalOpen, locale, currency]);

  if (!isPreferenceModalOpen) return null;

  const handleApply = () => {
    setLocaleAndCurrency(selectedLocale, selectedCurrency);
    closePreferenceModal();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 dark:bg-black/75 backdrop-blur-md transition-opacity animate-in fade-in duration-200"
      onClick={closePreferenceModal}
      role="dialog"
      aria-modal="true"
    >
      <div
        className="relative w-full max-w-lg bg-white dark:bg-[#0F172A] border border-slate-200 dark:border-slate-700/80 rounded-3xl shadow-2xl p-6 sm:p-8 text-slate-800 dark:text-slate-100 overflow-hidden"
        onClick={(e) => e.stopPropagation()}
        dir={dir}
      >
        {/* Glow backdrop accent */}
        <div className="absolute -top-24 -right-24 w-48 h-48 bg-emerald-500/15 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -bottom-24 -left-24 w-48 h-48 bg-teal-500/15 rounded-full blur-3xl pointer-events-none" />

        {/* Modal Header */}
        <div className="flex items-center justify-between pb-4 border-b border-slate-200 dark:border-slate-800">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20">
              <Globe className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-xl font-bold text-slate-900 dark:text-white tracking-tight">
                {t('modal.title', 'Préférences régionales')}
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                {t('modal.subtitle', 'Personnalisez votre langue et votre devise.')}
              </p>
            </div>
          </div>
          <button
            onClick={closePreferenceModal}
            className="p-2 text-slate-400 hover:text-slate-700 dark:hover:text-white rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800/80 transition-colors"
            aria-label={t('modal.closeBtn', 'Fermer')}
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="py-6 space-y-6">
          {/* Language Selector */}
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-3">
              {t('modal.languageLabel', 'Langue d’affichage')}
            </label>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {LANGUAGES.map((lang) => {
                const isSelected = selectedLocale === lang.code;
                return (
                  <button
                    key={lang.code}
                    type="button"
                    onClick={() => setSelectedLocale(lang.code)}
                    className={`flex items-center justify-between p-3 rounded-xl border text-left transition-all ${
                      isSelected
                        ? 'border-emerald-500 bg-emerald-500/10 text-slate-900 dark:text-white shadow-sm shadow-emerald-500/20'
                        : 'border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-900/50 text-slate-700 dark:text-slate-300 hover:border-slate-300 dark:hover:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800/50'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <span className="text-2xl" role="img" aria-label={lang.label}>
                        {lang.flag}
                      </span>
                      <div>
                        <div className="text-sm font-semibold">{lang.label}</div>
                        <div className="text-[11px] text-slate-500 dark:text-slate-400">{lang.nativeName}</div>
                      </div>
                    </div>
                    {isSelected && (
                      <div className="w-5 h-5 rounded-full bg-emerald-500 flex items-center justify-center text-slate-950">
                        <Check className="w-3.5 h-3.5 stroke-[3]" />
                      </div>
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Currency Selector */}
          <div>
            <div className="flex items-center justify-between mb-3">
              <label className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 flex items-center gap-1.5">
                <Coins className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
                {t('modal.currencyLabel', 'Devise de facturation & estimation')}
              </label>
              <span className="text-[11px] text-emerald-700 dark:text-emerald-400 font-medium">
                {CURRENCIES[selectedCurrency].symbol}
              </span>
            </div>
            <div className="grid grid-cols-3 gap-3">
              {(Object.keys(CURRENCIES) as Currency[]).map((currKey) => {
                const curr = CURRENCIES[currKey];
                const isSelected = selectedCurrency === currKey;
                return (
                  <button
                    key={currKey}
                    type="button"
                    onClick={() => setSelectedCurrency(currKey)}
                    className={`flex flex-col items-center justify-center py-3.5 px-3 rounded-xl border text-center transition-all ${
                      isSelected
                        ? 'border-emerald-500 bg-emerald-500/10 text-slate-900 dark:text-white shadow-sm shadow-emerald-500/20'
                        : 'border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-900/50 text-slate-700 dark:text-slate-300 hover:border-slate-300 dark:hover:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800/50'
                    }`}
                  >
                    <span className="text-lg font-bold text-emerald-600 dark:text-emerald-400 mb-0.5">
                      {curr.symbol}
                    </span>
                    <span className="text-xs font-semibold">{curr.code}</span>
                    <span className="text-[10px] text-slate-400 dark:text-slate-500 mt-0.5 truncate max-w-full">
                      {currKey === 'MAD' ? 'Maroc' : currKey === 'EUR' ? 'Europe' : 'Global'}
                    </span>
                  </button>
                );
              })}
            </div>
            <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-2.5 leading-relaxed">
              {t(
                'modal.currencyHint',
                'Les montants seront convertis en temps réel selon les taux de change applicables.'
              )}
            </p>
          </div>
        </div>

        {/* Modal Actions */}
        <div className="flex items-center justify-end gap-3 pt-4 border-t border-slate-200 dark:border-slate-800">
          <button
            type="button"
            onClick={closePreferenceModal}
            className="px-4 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 text-sm font-medium text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800/80 transition-colors"
          >
            {t('modal.closeBtn', 'Annuler')}
          </button>
          <button
            type="button"
            onClick={handleApply}
            className="px-6 py-2.5 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-400 hover:to-teal-500 text-slate-950 font-bold text-sm shadow-lg shadow-emerald-500/20 transition-all hover:scale-[1.02] active:scale-[0.98]"
          >
            {t('modal.applyBtn', 'Appliquer les préférences')}
          </button>
        </div>
      </div>
    </div>
  );
}
