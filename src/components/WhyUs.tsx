'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { useLocale } from '@/context/LocaleContext';
import { ShieldCheck, Cpu, Clock, Terminal, CheckCircle2, Award, TrendingUp, Users, Building2 } from 'lucide-react';

export default function WhyUs() {
  const { t, dir } = useLocale();

  const pillars = [
    {
      id: 'custom',
      icon: Terminal,
      title: t('whyUs.pillars.custom.title', '100% Sur-Mesure & Code Propriétaire'),
      desc: t(
        'whyUs.pillars.custom.desc',
        'Aucun template jetable. Vos applications sont conçues selon vos processus métier exacts, avec une propriété intellectuelle totale vous appartenant.'
      ),
      metric: t('whyUs.pillars.custom.metric', '100% Code Dédié'),
      badgeColor: 'text-emerald-700 dark:text-emerald-400 bg-emerald-500/10 border-emerald-500/20',
      highlights: [
        t('whyUs.pillars.custom.highlight1', 'Architecture adaptée à vos workflows'),
        t('whyUs.pillars.custom.highlight2', 'Pas de dépendance à des templates'),
        t('whyUs.pillars.custom.highlight3', 'IP totale transférée au client'),
      ],
    },
    {
      id: 'support',
      icon: Clock,
      title: t('whyUs.pillars.support.title', 'Support Local & Réactivité Immédiate'),
      desc: t(
        'whyUs.pillars.support.desc',
        'Une équipe technique senior basée au Maroc disponible par WhatsApp, téléphone et interventions rapides sur site si nécessaire.'
      ),
      metric: t('whyUs.pillars.support.metric', '< 15 min Délai de réponse'),
      badgeColor: 'text-cyan-700 dark:text-cyan-400 bg-cyan-500/10 border-cyan-500/20',
      highlights: [
        t('whyUs.pillars.support.highlight1', 'Équipe senior locale (Casablanca)'),
        t('whyUs.pillars.support.highlight2', 'WhatsApp direct + hotline 24/7'),
        t('whyUs.pillars.support.highlight3', 'Interventions sur site sous 4h'),
      ],
    },
    {
      id: 'security',
      icon: ShieldCheck,
      title: t('whyUs.pillars.security.title', 'Sécurité, Données & Souveraineté'),
      desc: t(
        'whyUs.pillars.security.desc',
        'Conformité CNDP / RGPD, chiffrement des données de bout en bout, sauvegardes automatisées multi-régions et audits réguliers.'
      ),
      metric: t('whyUs.pillars.security.metric', 'Zero Leak Garantie'),
      badgeColor: 'text-teal-700 dark:text-teal-400 bg-teal-500/10 border-teal-500/20',
      highlights: [
        t('whyUs.pillars.security.highlight1', 'Conformité CNDP + ISO 27001'),
        t('whyUs.pillars.security.highlight2', 'Chiffrement AES-256 + sauvegardes 3 régions'),
        t('whyUs.pillars.security.highlight3', 'Hébergement souverain au Maroc'),
      ],
    },
    {
      id: 'modern',
      icon: Cpu,
      title: t('whyUs.pillars.modern.title', 'Architecture Moderne Haute Performance'),
      desc: t(
        'whyUs.pillars.modern.desc',
        'Next.js 14+, TypeScript, Supabase, Docker et n8n. Des temps de chargement ultra-rapides et une scalabilité sans friction.'
      ),
      metric: t('whyUs.pillars.modern.metric', '99.9% Disponibilité'),
      badgeColor: 'text-emerald-700 dark:text-emerald-400 bg-emerald-500/10 border-emerald-500/20',
      highlights: [
        t('whyUs.pillars.modern.highlight1', 'Stack Edge-First (Vercel + CDN Global)'),
        t('whyUs.pillars.modern.highlight2', 'Type-safe end-to-end (TypeScript strict)'),
        t('whyUs.pillars.modern.highlight3', 'CI/CD automatisé + zero-downtime deploy'),
      ],
    },
  ];

  return (
    <section id="why-us" className="py-28 relative overflow-hidden bg-white dark:bg-[#0B0F17] transition-colors duration-300" dir={dir}>
      {/* Enhanced Background ambient lighting */}
      <div className="absolute inset-0">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[500px] bg-emerald-600/10 rounded-full blur-[150px] pointer-events-none" />
        <div className="absolute top-20 left-20 w-[300px] h-[300px] bg-cyan-500/15 rounded-full blur-[100px] pointer-events-none" />
        <div className="absolute bottom-20 right-20 w-[300px] h-[300px] bg-teal-500/15 rounded-full blur-[100px] pointer-events-none" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        {/* Section Header */}
        <div className="text-center max-w-4xl mx-auto mb-20">
          <div className="inline-flex items-center gap-2.5 px-5 py-2.5 rounded-full bg-gradient-to-r from-emerald-500/10 to-teal-500/10 border border-emerald-500/20 text-emerald-700 dark:text-emerald-400 text-sm font-bold tracking-wider uppercase mb-6 shadow-sm">
            <Award className="w-5 h-5" />
            <span>{t('whyUs.sectionBadge', 'L\'Engagement Pro System Apps')}</span>
          </div>

          <h2 className="text-5xl sm:text-6xl lg:text-7xl font-black text-slate-900 dark:text-white tracking-tight mb-8 leading-[1.1]">
            {t('whyUs.title', 'Pourquoi les Entreprises Exigeantes Nous Font Confiance')}
          </h2>

          <p className="text-xl text-slate-600 dark:text-slate-400 leading-relaxed max-w-3xl mx-auto">
            {t(
              'whyUs.subtitle',
              'Nous ne vendons pas de simples thèmes préconçus : nous forgeons des systèmes d\'information robustes, sécurisés et évolutifs. Chaque engagement est contractuel, mesurable et garanti.'
            )}
          </p>
        </div>

        {/* 4 Pillars Grid - Enhanced */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {pillars.map((pillar, index) => {
            const Icon = pillar.icon;
            return (
              <motion.div
                key={pillar.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-80px' }}
                transition={{
                  duration: 0.55,
                  delay: index * 0.08,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="group relative p-8 rounded-3xl bg-white/90 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800/80 hover:border-emerald-500/40 hover:bg-white dark:hover:bg-slate-900/90 transition-all duration-500 flex flex-col justify-between shadow-sm hover:shadow-2xl hover:-translate-y-1"
              >
                {/* Glow accent */}
                <div className="absolute top-0 right-0 w-24 h-24 bg-emerald-500/10 rounded-full blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                <div>
                  <div className="flex items-center justify-between mb-8">
                    <div className="p-4 rounded-2xl bg-gradient-to-br from-emerald-500/10 to-teal-500/10 border border-emerald-500/20 text-emerald-600 dark:text-emerald-400 group-hover:from-emerald-500/20 group-hover:to-teal-500/20 group-hover:scale-110 transition-all duration-300">
                      <Icon className="w-7 h-7" />
                    </div>
                    <span className={`text-[11px] font-bold tracking-wide px-3 py-1.5 rounded-full border ${pillar.badgeColor}`}>
                      {pillar.metric}
                    </span>
                  </div>

                  <h3 className="text-xl font-bold text-slate-900 dark:text-white group-hover:text-emerald-600 dark:group-hover:text-emerald-300 transition-colors leading-snug mb-5">
                    {pillar.title}
                  </h3>

                  <p className="text-sm text-slate-600 dark:text-slate-400 mb-6 leading-relaxed">
                    {pillar.desc}
                  </p>

                  {/* Highlights */}
                  <ul className="space-y-3">
                    {pillar.highlights.map((highlight, idx) => (
                      <li key={idx} className="flex items-start gap-3">
                        <div className="w-5 h-5 rounded-full bg-emerald-500/20 text-emerald-600 dark:text-emerald-400 flex items-center justify-center shrink-0 mt-0.5">
                          <CheckCircle2 className="w-3 h-3 stroke-[3]" />
                        </div>
                        <span className="text-sm text-slate-700 dark:text-slate-300">{highlight}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-8 pt-6 border-t border-slate-200 dark:border-slate-800/80 flex items-center gap-2.5 text-sm font-semibold text-emerald-700 dark:text-emerald-400">
                  <CheckCircle2 className="w-5 h-5 text-emerald-600 dark:text-emerald-400 shrink-0" />
                  <span>Garantie contractuelle PSA</span>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Trust Badges Row */}
        <div className="mt-20 pt-16 border-t border-slate-200 dark:border-slate-800/80">
          <div className="flex flex-wrap items-center justify-center gap-8 sm:gap-12">
            {[
              { icon: Award, label: t('whyUs.trust.awards', 'Top 3 Agence Tech Maroc 2024') },
              { icon: TrendingUp, label: t('whyUs.trust.growth', '+200% Croissance Client Annuelle') },
              { icon: Users, label: t('whyUs.trust.clients', '50+ Entreprises Accompagnées') },
              { icon: Building2, label: t('whyUs.trust.certifications', 'ISO 9001 / ISO 27001 / CNDP') },
            ].map((item, idx) => (
              <div key={idx} className="flex items-center gap-3 text-slate-600 dark:text-slate-400">
                <item.icon className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
                <span className="text-sm font-medium">{item.label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}