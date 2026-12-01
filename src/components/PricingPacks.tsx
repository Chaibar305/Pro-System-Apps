'use client';

import React from 'react';
import { useLocale } from '@/context/LocaleContext';
import { PRICING_PACKS } from '@/data/pricingPacks';
import { PricingPlan } from '@/types';
import { Check, ArrowRight, Zap } from 'lucide-react';

interface PricingPacksProps {
  onSelectPlan?: (planId: string) => void;
}

export default function PricingPacks({ onSelectPlan }: PricingPacksProps) {
  const { t, locale, formatPrice, currency, openPreferenceModal, dir } = useLocale();

  const handleSelectPlan = (planId: string) => {
    onSelectPlan?.(planId);
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="pricing"
      className="py-24 relative overflow-hidden bg-slate-100/70 dark:bg-[#090D15] border-t border-slate-200 dark:border-slate-800/80 transition-colors duration-300"
      dir={dir}
    >
      {/* Glow elements */}
      <div className="absolute top-1/4 right-10 w-96 h-96 bg-emerald-600/10 rounded-full blur-[130px] pointer-events-none" />
      <div className="absolute bottom-10 left-10 w-96 h-96 bg-teal-600/10 rounded-full blur-[130px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-700 dark:text-emerald-400 text-xs font-bold tracking-wider uppercase mb-4">
            <Zap className="w-3.5 h-3.5" />
            <span>{t('pricing.sectionBadge', 'Packs & Formules Transparentes')}</span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-slate-900 dark:text-white tracking-tight">
            {t('pricing.title', 'Des Investissements Clairs, Sans Frais Cachés')}
          </h2>

          <p className="text-sm sm:text-base text-slate-600 dark:text-slate-400 mt-4 leading-relaxed">
            {t(
              'pricing.subtitle',
              'Choisissez la formule adaptée à votre stade d’évolution ou demandez un devis sur mesure.'
            )}
          </p>

          {/* Currency Notice */}
          <div className="mt-6 inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-white dark:bg-slate-900/90 border border-slate-200 dark:border-slate-800 text-xs text-slate-600 dark:text-slate-400 shadow-sm">
            <span>
              Tarifs affichés en{' '}
              <strong className="text-emerald-700 dark:text-emerald-400 font-bold">
                {currency}
              </strong>
            </span>
            <span className="text-slate-400 dark:text-slate-600">•</span>
            <button
              type="button"
              onClick={openPreferenceModal}
              className="text-emerald-700 dark:text-emerald-400 hover:text-emerald-600 dark:hover:text-emerald-300 font-bold underline transition-colors"
            >
              Changer de devise
            </button>
          </div>
        </div>

        {/* Pricing Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8 items-stretch">
          {PRICING_PACKS.map((pack: PricingPlan) => {
            const name = pack.name[locale] || pack.name.fr;
            const tagline = pack.tagline[locale] || pack.tagline.fr;
            const features = pack.features[locale] || pack.features.fr;

            return (
              <div
                key={pack.id}
                className={`relative flex flex-col justify-between p-6 sm:p-7 rounded-3xl transition-all duration-300 hover:shadow-lg hover:translate-y-[-2px] ${
                  pack.popular
                    ? 'bg-gradient-to-b from-white via-slate-50 to-emerald-50/40 dark:from-slate-900 dark:via-slate-900 dark:to-[#0C1E1B] border-2 border-emerald-500 shadow-xl dark:shadow-2xl dark:shadow-emerald-950/40'
                    : 'bg-white/90 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800/80 hover:border-slate-300 dark:hover:border-slate-700 hover:bg-white dark:hover:bg-slate-900/80 shadow-sm'
                }`}
              >
                {/* Popular Ribbon */}
                {pack.popular && (
                  <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full bg-gradient-to-r from-emerald-500 to-teal-500 text-slate-950 text-[10px] font-black uppercase tracking-wider shadow-md">
                    {t('pricing.mostPopular', 'Formule la plus demandée')}
                  </div>
                )}

                <div>
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="text-lg font-bold text-slate-900 dark:text-white">{name}</h3>
                  </div>

                  <p className="text-xs text-slate-600 dark:text-slate-400 min-h-[36px] leading-relaxed">
                    {tagline}
                  </p>

                  {/* Price */}
                  <div className="my-6 pb-6 border-b border-slate-200 dark:border-slate-800">
                    <div className="flex items-baseline gap-2">
                      <span className="text-3xl sm:text-4xl font-black text-slate-900 dark:text-white">
                        {formatPrice(pack.priceMAD)}
                      </span>
                      {pack.isMonthly && (
                        <span className="text-xs text-slate-500 dark:text-slate-400 font-medium">/mois</span>
                      )}
                    </div>
                    <span className="block text-[11px] text-emerald-700 dark:text-emerald-400/90 font-medium mt-1">
                      {pack.isMonthly
                        ? t('pricing.abonnementSansEngagement', 'Abonnement sans engagement')
                        : t('pricing.echelonneParJalons', 'Paiement échelonné par jalons')}
                    </span>
                  </div>

                  {/* Features List */}
                  <div>
                    <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 block mb-3">
                      {t('pricing.included', 'Tout ce qui est inclus :')}
                    </span>
                    <ul className="space-y-2.5">
                      {features.map((feat: string, idx: number) => (
                        <li
                          key={`${pack.id}-feat-${idx}`}
                          className="flex items-start gap-2.5 text-xs text-slate-700 dark:text-slate-300"
                        >
                          <div className="w-4 h-4 rounded-full bg-emerald-500/20 text-emerald-600 dark:text-emerald-400 flex items-center justify-center shrink-0 mt-0.5">
                            <Check className="w-2.5 h-2.5 stroke-[3]" />
                          </div>
                          <span className="leading-tight">{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Card CTA button */}
                <div className="mt-8 pt-4 border-t border-slate-200 dark:border-slate-800/80">
                  <button
                    type="button"
                    onClick={() => handleSelectPlan(pack.id)}
                    className={`w-full inline-flex items-center justify-center gap-2 py-3 rounded-xl text-xs font-bold uppercase tracking-wider transition-all duration-200 ${
                      pack.popular
                        ? 'bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-400 hover:to-teal-400 text-slate-950 shadow-lg shadow-emerald-500/25 hover:scale-[1.02] active:scale-[0.98]'
                        : 'bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-800 dark:text-white hover:text-emerald-700 dark:hover:text-emerald-300 shadow-sm'
                    }`}
                  >
                    <span>{t('pricing.choosePlan', 'Choisir cette formule')}</span>
                    <ArrowRight className="w-3.5 h-3.5 rtl:rotate-180" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {/* Disclaimer */}
        <div className="mt-12 text-center text-sm text-slate-500 dark:text-slate-400">
          {t(
            'pricing.disclaimer',
            'Les prix affichés sont estimés et peuvent varier selon le périmètre exact du projet.'
          )}
        </div>
      </div>
    </section>
  );
}
