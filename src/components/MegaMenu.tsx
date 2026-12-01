'use client';

import React from 'react';
import { useLocale } from '@/context/LocaleContext';
import { Bot, Layers, Globe, Cloud, ArrowRight, Sparkles, CheckCircle2 } from 'lucide-react';
import { ServicePole } from '@/types';

interface MegaMenuProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectPole: (pole: ServicePole) => void;
}

export default function MegaMenu({ isOpen, onClose, onSelectPole }: MegaMenuProps) {
  const { t, locale, dir } = useLocale();

  if (!isOpen) return null;

  const polesConfig = [
    {
      id: 'ai' as ServicePole,
      icon: Bot,
      title: t('megaMenu.poles.ai', 'IA & Automatisation'),
      subtitle: t('megaMenu.poles.aiSubtitle', 'Agents conversationnels WhatsApp, n8n et RAG d’entreprise'),
      color: 'from-emerald-500/20 to-teal-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-500/30',
      badge: 'Spécialité PSA',
      items: [
        'Agents IA WhatsApp 24/7 (Darija, FR, AR, EN)',
        'Pipelines n8n & Webhooks souverains',
        'RAG d’entreprise & Moteurs LLM privés',
        'Automatisation du traitement des leads',
      ],
    },
    {
      id: 'software' as ServicePole,
      icon: Layers,
      title: t('megaMenu.poles.software', 'Logiciels & ERP Métier'),
      subtitle: t('megaMenu.poles.softwareSubtitle', 'Systèmes sur-mesure, gestion commerciale, POS et refactoring'),
      color: 'from-blue-500/20 to-cyan-500/10 text-cyan-600 dark:text-cyan-400 border-cyan-500/30',
      badge: '100% Dédié',
      items: [
        'Développement logiciel 100% sur-mesure',
        'ERP & CRM complet (Ventes, Stocks, Factures)',
        'Point de Vente (POS / Caisse) & Stock direct',
        'Migration, correction de données et refactorisation',
      ],
    },
    {
      id: 'web-mobile' as ServicePole,
      icon: Globe,
      title: t('megaMenu.poles.webMobile', 'Web & Mobile'),
      subtitle: t('megaMenu.poles.webMobileSubtitle', 'Plateformes modernes Next.js, e-commerce et apps iOS/Android'),
      color: 'from-indigo-500/20 to-emerald-500/10 text-teal-600 dark:text-teal-300 border-teal-500/30',
      badge: 'Ultra-rapide',
      items: [
        'Applications Web Next.js 14+ & Supabase',
        'Sites Vitrines d’Exception & E-commerce CRO',
        'Applications mobiles cross-platform iOS & Android',
        'Développement MVP rapide pour startups (3-4 sem)',
      ],
    },
    {
      id: 'cloud' as ServicePole,
      icon: Cloud,
      title: t('megaMenu.poles.cloud', 'Cloud & Sécurité'),
      subtitle: t('megaMenu.poles.cloudSubtitle', 'Infogérance haute disponibilité, sécurisation et hébergement'),
      color: 'from-purple-500/20 to-pink-500/10 text-purple-600 dark:text-purple-400 border-purple-500/30',
      badge: '99.98% SLA',
      items: [
        'Infogérance Cloud DevOps (AWS, Vercel, Docker)',
        'Cybersécurité, audits conformité CNDP & RGPD',
        'Sauvegardes chiffrées automatisées multi-régions',
        'Consultation stratégique & ingénieurs dédiés',
      ],
    },
  ];

  return (
    <div
      className="absolute top-full left-0 right-0 z-40 bg-white/95 dark:bg-[#0B0F17]/95 backdrop-blur-2xl border-b border-slate-200 dark:border-slate-800 shadow-2xl transition-all duration-300 animate-in fade-in slide-in-from-top-2"
      onMouseLeave={onClose}
      dir={dir}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header intro of MegaMenu */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-6 mb-6 border-b border-slate-200 dark:border-slate-800/80 gap-4">
          <div>
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
              <Sparkles className="w-3.5 h-3.5" />
              <span>{t('megaMenu.exploreTitle', 'Catalogue de Solutions Technologiques')}</span>
            </div>
            <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">
              {t(
                'megaMenu.exploreSubtitle',
                'Des architectures logicielles haute précision conçues pour accélérer votre croissance.'
              )}
            </p>
          </div>
          <a
            href="#services"
            onClick={onClose}
            className="inline-flex items-center gap-2 text-xs font-semibold text-emerald-600 dark:text-emerald-400 hover:text-emerald-500 dark:hover:text-emerald-300 transition-colors group"
          >
            <span>{t('megaMenu.viewAll', 'Voir les 20+ solutions dans le catalogue')}</span>
            <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1 rtl:group-hover:-translate-x-1" />
          </a>
        </div>

        {/* 4 Pillars Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {polesConfig.map((pole) => {
            const IconComponent = pole.icon;
            return (
              <div
                key={pole.id}
                onClick={() => {
                  onSelectPole(pole.id);
                  onClose();
                }}
                className="group relative p-5 rounded-2xl bg-slate-50/80 dark:bg-slate-900/50 border border-slate-200/80 dark:border-slate-800/80 hover:border-emerald-500/40 hover:bg-white dark:hover:bg-slate-900/80 shadow-sm transition-all cursor-pointer flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div className={`p-3 rounded-xl border bg-gradient-to-br ${pole.color}`}>
                      <IconComponent className="w-6 h-6" />
                    </div>
                    <span className="text-[10px] uppercase font-bold tracking-wider px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 border border-emerald-500/20">
                      {pole.badge}
                    </span>
                  </div>

                  <h3 className="text-base font-bold text-slate-900 dark:text-white group-hover:text-emerald-600 dark:group-hover:text-emerald-300 transition-colors">
                    {pole.title}
                  </h3>
                  <p className="text-xs text-slate-600 dark:text-slate-400 mt-1.5 leading-relaxed line-clamp-2">
                    {pole.subtitle}
                  </p>

                  <ul className="mt-4 space-y-2 border-t border-slate-200 dark:border-slate-800/60 pt-3">
                    {pole.items.map((item, idx) => (
                      <li key={idx} className="flex items-start gap-2 text-[12px] text-slate-700 dark:text-slate-300">
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-500/80 shrink-0 mt-0.5" />
                        <span className="leading-tight">{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-5 pt-3 border-t border-slate-200 dark:border-slate-800/40 flex items-center justify-between text-xs font-semibold text-emerald-600 dark:text-emerald-400 group-hover:text-emerald-500 dark:group-hover:text-emerald-300">
                  <span>{t('services.quoteBtn', 'Découvrir le pôle')}</span>
                  <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1 rtl:group-hover:-translate-x-1" />
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
