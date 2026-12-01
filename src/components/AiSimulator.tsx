'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useLocale } from '@/context/LocaleContext';
import {
  Calculator,
  Bot,
  Zap,
  Clock,
  TrendingUp,
  ArrowRight,
  Sparkles,
} from 'lucide-react';

interface AiSimulatorProps {
  onApplyAutomation?: (serviceId: string) => void;
}

export default function AiSimulator({ onApplyAutomation }: AiSimulatorProps) {
  const { t, formatPrice, dir } = useLocale();

  // State for the interactive simulator inputs
  const [sector, setSector] = useState<'ecommerce' | 'services' | 'realestate' | 'tourism' | 'industry' | 'clinic'>('ecommerce');
  const [teamSize, setTeamSize] = useState<number>(4);
  const [hoursPerWeek, setHoursPerWeek] = useState<number>(14);
  const [hourlyRateMAD, setHourlyRateMAD] = useState<number>(90); // Average hourly cost in MAD

  // Calculations
  const efficiencyFactor = 0.72;
  const weeklyHoursSaved = Math.round(teamSize * hoursPerWeek * efficiencyFactor);
  const annualHoursSaved = weeklyHoursSaved * 48; // 48 working weeks
  const annualSavingsMAD = annualHoursSaved * hourlyRateMAD;
  const estimatedInvestmentMAD = 15000;
  const projectedRoiPercent = Math.round((annualSavingsMAD / estimatedInvestmentMAD) * 100);

  const handleApplyClick = () => {
    if (onApplyAutomation) {
      onApplyAutomation('ai-agents-whatsapp');
    }
    const contactSection = document.getElementById('contact');
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const sectors = [
    { id: 'ecommerce', label: t('aiSimulator.sectors.ecommerce', 'E-commerce & Distribution') },
    { id: 'services', label: t('aiSimulator.sectors.services', 'Société de Services & Conseils') },
    { id: 'realestate', label: t('aiSimulator.sectors.realestate', 'Immobilier & Promotion') },
    { id: 'tourism', label: t('aiSimulator.sectors.tourism', 'Tourisme, Voyage & Hôtellerie') },
    { id: 'industry', label: t('aiSimulator.sectors.industry', 'Industrie, Logistique & Négoce') },
    { id: 'clinic', label: t('aiSimulator.sectors.clinic', 'Cabinet Médical & Santé') },
  ];

  return (
    <section id="ai-simulator" className="py-24 relative overflow-hidden bg-slate-100/70 dark:bg-[#090D15] border-y border-slate-200 dark:border-slate-800/80 transition-colors duration-300" dir={dir}>
      {/* Glow ambient background lights */}
      <div className="absolute top-1/2 left-1/4 -translate-y-1/2 w-80 h-80 bg-emerald-600/10 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute top-1/3 right-1/4 -translate-y-1/2 w-80 h-80 bg-teal-600/10 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-700 dark:text-emerald-400 text-xs font-bold tracking-wider uppercase mb-4">
            <Calculator className="w-3.5 h-3.5" />
            <span>{t('aiSimulator.sectionBadge', 'Simulateur de Rentabilité Opérationnelle')}</span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-slate-900 dark:text-white tracking-tight">
            {t('aiSimulator.title', 'Combien d’Heures & d’Argent l’IA Peut-Elle Vous Faire Gagner ?')}
          </h2>

          <p className="text-sm sm:text-base text-slate-600 dark:text-slate-400 mt-4 leading-relaxed">
            {t(
              'aiSimulator.subtitle',
              'Testez notre calculateur dynamique basé sur vos flux actuels de demandes clients, saisies de commandes et tâches manuelles.'
            )}
          </p>
        </div>

        {/* Interactive Simulator Grid */}
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start"
        >
          {/* Controls Column (Inputs) */}
          <div className="lg:col-span-6 p-6 sm:p-8 rounded-3xl bg-white dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 shadow-xl space-y-6">
            <div className="flex items-center gap-2.5 pb-4 border-b border-slate-200 dark:border-slate-800 text-sm font-bold text-slate-900 dark:text-white">
              <Sparkles className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
              <span>Paramètres Opérationnels de Votre Entreprise</span>
            </div>

            {/* Sector Select */}
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-2.5">
                {t('aiSimulator.sectorLabel', 'Votre secteur d’activité')}
              </label>
              <select
                value={sector}
                onChange={(e) => setSector(e.target.value as any)}
                className="w-full px-4 py-3 rounded-xl bg-slate-50 dark:bg-slate-950/80 border border-slate-300 dark:border-slate-700/80 text-sm text-slate-900 dark:text-white focus:border-emerald-500 focus:outline-none focus:ring-1 focus:ring-emerald-500 transition-colors shadow-sm"
              >
                {sectors.map((s) => (
                  <option key={s.id} value={s.id} className="bg-white dark:bg-slate-900 text-slate-900 dark:text-white">
                    {s.label}
                  </option>
                ))}
              </select>
            </div>

            {/* Team Size Slider */}
            <div>
              <div className="flex items-center justify-between mb-2">
                <label className="text-xs font-semibold text-slate-700 dark:text-slate-300">
                  {t('aiSimulator.teamSizeLabel', 'Taille de l’équipe opérationnelle dédiée aux tâches répétitives :')}
                </label>
                <span className="text-sm font-extrabold text-emerald-700 dark:text-emerald-400 font-mono bg-emerald-500/10 px-2.5 py-0.5 rounded-lg border border-emerald-500/20">
                  {teamSize} {t('aiSimulator.employees', 'collaborateurs')}
                </span>
              </div>
              <input
                type="range"
                min="1"
                max="30"
                value={teamSize}
                onChange={(e) => setTeamSize(Number(e.target.value))}
                className="w-full accent-emerald-500 h-2 bg-slate-200 dark:bg-slate-800 rounded-lg cursor-pointer"
              />
              <div className="flex justify-between text-[11px] text-slate-400 dark:text-slate-500 mt-1">
                <span>1 personne</span>
                <span>15 personnes</span>
                <span>30 personnes</span>
              </div>
            </div>

            {/* Hours spent slider */}
            <div>
              <div className="flex items-center justify-between mb-2">
                <label className="text-xs font-semibold text-slate-700 dark:text-slate-300">
                  {t(
                    'aiSimulator.hoursSpentLabel',
                    'Heures hebdomadaires perdues en saisie manuelle / support client par personne :'
                  )}
                </label>
                <span className="text-sm font-extrabold text-cyan-700 dark:text-cyan-400 font-mono bg-cyan-500/10 px-2.5 py-0.5 rounded-lg border border-cyan-500/20">
                  {hoursPerWeek} {t('aiSimulator.hoursPerWeek', 'heures/semaine')}
                </span>
              </div>
              <input
                type="range"
                min="4"
                max="35"
                value={hoursPerWeek}
                onChange={(e) => setHoursPerWeek(Number(e.target.value))}
                className="w-full accent-teal-500 h-2 bg-slate-200 dark:bg-slate-800 rounded-lg cursor-pointer"
              />
              <div className="flex justify-between text-[11px] text-slate-400 dark:text-slate-500 mt-1">
                <span>4h / sem</span>
                <span>20h / sem</span>
                <span>35h / sem</span>
              </div>
            </div>

            {/* Hourly Rate slider */}
            <div>
              <div className="flex items-center justify-between mb-2">
                <label className="text-xs font-semibold text-slate-700 dark:text-slate-300">
                  {t('aiSimulator.hourlyCostLabel', 'Coût horaire moyen estimé :')}
                </label>
                <span className="text-sm font-extrabold text-emerald-700 dark:text-emerald-400 font-mono bg-emerald-500/10 px-2.5 py-0.5 rounded-lg border border-emerald-500/20">
                  {formatPrice(hourlyRateMAD)} / h
                </span>
              </div>
              <input
                type="range"
                min="40"
                max="300"
                step="10"
                value={hourlyRateMAD}
                onChange={(e) => setHourlyRateMAD(Number(e.target.value))}
                className="w-full accent-emerald-500 h-2 bg-slate-200 dark:bg-slate-800 rounded-lg cursor-pointer"
              />
              <div className="flex justify-between text-[11px] text-slate-400 dark:text-slate-500 mt-1">
                <span>{formatPrice(40)}</span>
                <span>{formatPrice(150)}</span>
                <span>{formatPrice(300)}</span>
              </div>
            </div>
          </div>

          {/* Results & Live Diagnostic Column */}
          <div className="lg:col-span-6 space-y-6">
            {/* Projected Metrics Card */}
            <div className="p-6 sm:p-8 rounded-3xl bg-gradient-to-br from-white to-slate-50 dark:from-[#0F172A] dark:to-[#0A101D] border border-slate-200 dark:border-slate-700/80 shadow-2xl relative overflow-hidden">
              <div className="absolute top-0 right-0 w-40 h-40 bg-emerald-500/10 rounded-full blur-2xl pointer-events-none" />

              <span className="text-xs font-bold uppercase tracking-wider text-emerald-700 dark:text-emerald-400 flex items-center gap-2">
                <TrendingUp className="w-4 h-4" />
                {t('aiSimulator.resultsTitle', 'Impact Projeté de l’Écosystème PSA (Agents IA + n8n) :')}
              </span>

              {/* Big Metrics Grid */}
              <div className="grid grid-cols-2 gap-4 mt-6">
                <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-900/90 border border-slate-200 dark:border-slate-800 shadow-sm">
                  <div className="flex items-center gap-2 text-slate-500 dark:text-slate-400 text-xs mb-1">
                    <Clock className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
                    <span>{t('aiSimulator.hoursSavedWeekly', 'Heures gagnées / sem')}</span>
                  </div>
                  <div className="text-3xl sm:text-4xl font-black text-emerald-600 dark:text-emerald-400 font-mono">
                    +{weeklyHoursSaved}h
                  </div>
                  <div className="text-[11px] text-slate-500 mt-1">
                    Gagnées chaque semaine
                  </div>
                </div>

                <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-900/90 border border-slate-200 dark:border-slate-800 shadow-sm">
                  <div className="flex items-center gap-2 text-slate-500 dark:text-slate-400 text-xs mb-1">
                    <Zap className="w-3.5 h-3.5 text-cyan-600 dark:text-cyan-400" />
                    <span>{t('aiSimulator.hoursSavedYearly', 'Heures / an libérées')}</span>
                  </div>
                  <div className="text-3xl sm:text-4xl font-black text-cyan-600 dark:text-cyan-400 font-mono">
                    {annualHoursSaved}h
                  </div>
                  <div className="text-[11px] text-slate-500 mt-1">
                    Consacrées à la vente & stratégie
                  </div>
                </div>
              </div>

              {/* Financial Savings Highlight */}
              <div className="mt-5 p-5 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div>
                  <div className="text-xs text-slate-700 dark:text-slate-300 font-medium">
                    {t('aiSimulator.moneySavedYearly', 'Économie annuelle brute estimée')}
                  </div>
                  <div className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white mt-0.5">
                    {formatPrice(annualSavingsMAD)}
                  </div>
                </div>
                <div className="text-right sm:text-left rtl:sm:text-right">
                  <div className="text-[10px] text-slate-500 dark:text-slate-400 font-medium">
                    {t('aiSimulator.roiEstimate', 'Retour sur investissement')}
                  </div>
                  <div className="text-xl font-black text-emerald-600 dark:text-emerald-400 font-mono">
                    {projectedRoiPercent}% ROI
                  </div>
                </div>
              </div>

              {/* Architecture Recommendation */}
              <div className="mt-6 pt-5 border-t border-slate-200 dark:border-slate-800/80">
                <div className="text-xs font-bold text-slate-900 dark:text-white mb-1.5 flex items-center gap-1.5">
                  <Bot className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                  <span>{t('aiSimulator.recommendationTitle', 'Architecture recommandée pour votre structure :')}</span>
                </div>
                <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                  {t(
                    'aiSimulator.recommendationText',
                    'Déploiement d’un agent IA WhatsApp connecté à votre base CRM/ERP via n8n pour qualification instantanée des leads, génération de devis en PDF et synchronisation des stocks.'
                  )}
                </p>
              </div>

              {/* CTA button */}
              <button
                type="button"
                onClick={handleApplyClick}
                className="mt-6 w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-400 hover:to-teal-500 text-slate-950 font-black text-xs uppercase tracking-wider shadow-lg shadow-emerald-500/20 hover:scale-[1.01] active:scale-[0.99] transition-all"
              >
                <span>{t('aiSimulator.ctaSimulate', 'Implémenter cette automatisation')}</span>
                <ArrowRight className="w-4 h-4 rtl:rotate-180" />
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
