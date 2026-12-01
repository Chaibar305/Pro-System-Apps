'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useLocale } from '@/context/LocaleContext';
import {
  Sparkles,
  ArrowRight,
  Calculator,
  Bot,
  Activity,
  CheckCircle,
  FileText,
  TrendingUp,
  Cpu,
  Zap,
  Calendar,
} from 'lucide-react';
import RotatingStamp from '@/components/motion/RotatingStamp';
import MagneticButton from '@/components/motion/MagneticButton';
import { RevealText, RevealLine } from '@/components/motion/RevealText';
import SpatialHeroOrbit from '@/components/motion/SpatialHeroOrbit';

export default function Hero() {
  const { t, formatPrice, dir, locale } = useLocale();
  const [activeMockupTab, setActiveMockupTab] = useState<'erp' | 'ai'>('ai');
  const isRtl = dir === 'rtl';

  return (
    <section className="relative pt-12 pb-24 md:pt-20 md:pb-32 overflow-x-hidden bg-slate-50 dark:bg-[#0B0F17] transition-colors duration-300" dir={dir}>
      {/* Background neon glows & ambient lights */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[650px] h-[400px] bg-gradient-to-tr from-emerald-500/15 via-teal-500/10 to-transparent rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute top-10 right-10 w-96 h-96 bg-cyan-500/10 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute bottom-10 left-10 w-96 h-96 bg-emerald-500/10 rounded-full blur-[100px] pointer-events-none" />

      {/* Subtle grid pattern */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#64748b0a_1px,transparent_1px),linear-gradient(to_bottom,#64748b0a_1px,transparent_1px)] dark:bg-[linear-gradient(to_right,#1e293b0a_1px,transparent_1px),linear-gradient(to_bottom,#1e293b0a_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Kinetic Rotating Stamp in Top Corner */}
        <div
          className={`hidden md:block absolute top-0 ${
            isRtl ? 'left-4 lg:left-8' : 'right-4 lg:right-8'
          } z-20`}
        >
          <RotatingStamp />
        </div>

        {/* Main Hero Header */}
        <div className="text-center max-w-4xl mx-auto">
          {/* Trust Badge */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-700 dark:text-emerald-400 text-xs font-bold tracking-wide uppercase mb-8 shadow-sm"
          >
            <Sparkles className="w-4 h-4 animate-spin-slow" />
            <span>{t('hero.badge', 'Agence Technologique & Ingénierie Logicielle')}</span>
          </motion.div>

          {/* Main Title with Masked Typographic Reveal */}
          <RevealText
            as="h1"
            stagger={0.08}
            isRtl={isRtl}
            className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-black tracking-tight text-slate-900 dark:text-white leading-[1.15] mb-6"
          >
            <RevealLine>
              <span>{t('hero.titleLine1', 'Nous Bâtissons des Logiciels Sur-Mesure')}</span>
            </RevealLine>
            <RevealLine>
              <span className="text-gradient-emerald">
                {t('hero.titleHighlight', '& des Écosystèmes IA Autonomes')}
              </span>
            </RevealLine>
            <RevealLine className="mt-2">
              <span className="text-slate-700 dark:text-slate-200">
                {t('hero.titleLine2', 'pour Entreprises Ambitieuses.')}
              </span>
            </RevealLine>
          </RevealText>

          {/* Subtitle */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="text-base sm:text-lg md:text-xl text-slate-600 dark:text-slate-300 font-normal leading-relaxed max-w-3xl mx-auto mb-10"
          >
            {t(
              'hero.subtitle',
              'Pro System Apps conçoit des architectures logicielles robustes, des ERP métier souverains et des automatisations n8n / Agents IA WhatsApp qui démultiplient votre rentabilité opérationnelle.'
            )}
          </motion.p>

          {/* CTAs with Magnetic Physics + Free Consultation Booking */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-wrap items-center justify-center gap-3.5 mb-16"
          >
            <MagneticButton
              href="#booking"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-7 py-4 rounded-xl bg-gradient-to-r from-[#0D9488] via-emerald-500 to-[#064E3B] hover:brightness-110 text-white font-black text-xs sm:text-sm uppercase tracking-wider shadow-xl shadow-emerald-500/25 hover:shadow-emerald-500/40 active:scale-95 transition-all duration-200"
            >
              <Calendar className="w-4 h-4" />
              <span>
                {locale === 'ar'
                  ? 'احجز استشارة مجانية (30 دقيقة)'
                  : locale === 'en'
                  ? 'Book a Free Consultation (30 min)'
                  : locale === 'es'
                  ? 'Reservar consulta gratuita (30 min)'
                  : 'Réserver une consultation gratuite (30 min)'}
              </span>
              <ArrowRight className="w-4 h-4 rtl:rotate-180" />
            </MagneticButton>

            <MagneticButton
              href="#contact"
              strength={0.22}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-7 py-4 rounded-xl bg-gradient-to-r from-emerald-500 via-teal-500 to-emerald-600 hover:from-emerald-400 hover:to-teal-500 text-slate-950 font-black text-xs sm:text-sm uppercase tracking-wider shadow-lg shadow-emerald-500/20 active:scale-95 transition-all duration-200"
            >
              <span>{t('hero.primaryCta', 'Lancer votre projet')}</span>
              <ArrowRight className="w-4 h-4 rtl:rotate-180" />
            </MagneticButton>

            <MagneticButton
              href="#ai-simulator"
              strength={0.2}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-6 py-4 rounded-xl bg-white dark:bg-slate-900/80 hover:bg-slate-50 dark:hover:bg-slate-800/90 text-emerald-700 dark:text-emerald-400 border border-slate-300 dark:border-slate-700/80 hover:border-emerald-500/50 font-bold text-xs sm:text-sm tracking-wide shadow-md active:scale-95 transition-all duration-200"
            >
              <Calculator className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
              <span>{t('hero.secondaryCta', 'Simuler votre gain IA')}</span>
            </MagneticButton>
          </motion.div>

          {/* Metrics / Key Stats Grid with Scroll Reveal */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6 pt-6 pb-12 border-y border-slate-200 dark:border-slate-800/60 max-w-4xl mx-auto"
          >
            <div>
              <div className="text-3xl sm:text-4xl font-black text-slate-900 dark:text-white text-gradient-emerald">
                {t('hero.stats.projects', '+50')}
              </div>
              <div className="text-xs text-slate-500 dark:text-slate-400 font-medium mt-1">
                {t('hero.stats.projectsLabel', 'Systèmes livrés avec succès')}
              </div>
            </div>
            <div>
              <div className="text-3xl sm:text-4xl font-black text-slate-900 dark:text-white text-gradient-cyan">
                {t('hero.stats.satisfaction', '99.8%')}
              </div>
              <div className="text-xs text-slate-500 dark:text-slate-400 font-medium mt-1">
                {t('hero.stats.satisfactionLabel', 'Taux de satisfaction client')}
              </div>
            </div>
            <div>
              <div className="text-3xl sm:text-4xl font-black text-slate-900 dark:text-white text-gradient-emerald">
                {t('hero.stats.hoursSaved', '-65%')}
              </div>
              <div className="text-xs text-slate-500 dark:text-slate-400 font-medium mt-1">
                {t('hero.stats.hoursSavedLabel', 'Temps de traitement administratif')}
              </div>
            </div>
            <div>
              <div className="text-3xl sm:text-4xl font-black text-slate-900 dark:text-white text-gradient-cyan">
                {t('hero.stats.support', '24/7')}
              </div>
              <div className="text-xs text-slate-500 dark:text-slate-400 font-medium mt-1">
                {t('hero.stats.supportLabel', 'Surveillance & automatisation continue')}
              </div>
            </div>
          </motion.div>
        </div>

        {/* Interactive 3D Spatial Orbit around PSA Enterprise ERP & AI WhatsApp Agent */}
        <SpatialHeroOrbit isRtl={isRtl} locale={locale}>
          <div className="relative rounded-2xl p-1 bg-gradient-to-b from-slate-200 via-slate-300 to-slate-400 dark:from-slate-700 dark:via-slate-800/50 dark:to-slate-900 shadow-2xl shadow-slate-300/40 dark:shadow-emerald-950/40">
            <div className="rounded-[15px] bg-white dark:bg-[#0F172A] border border-slate-200 dark:border-slate-800 overflow-hidden shadow-inner">
              {/* Mockup Top Window Bar */}
              <div className="flex flex-wrap items-center justify-between px-4 sm:px-6 py-3.5 bg-slate-100 dark:bg-slate-900/90 border-b border-slate-200 dark:border-slate-800 text-xs">
                <div className="flex items-center gap-2">
                  <div className="flex items-center gap-1.5">
                    <span className="w-3 h-3 rounded-full bg-rose-500/80 inline-block" />
                    <span className="w-3 h-3 rounded-full bg-amber-500/80 inline-block" />
                    <span className="w-3 h-3 rounded-full bg-emerald-500/80 inline-block" />
                  </div>
                  <span className="text-slate-400 dark:text-slate-500 mx-2">|</span>
                  <span className="font-mono text-slate-700 dark:text-slate-300 font-semibold truncate">
                    {t('hero.mockup.erpTitle', 'PSA Enterprise Core Engine v3.4')}
                  </span>
                </div>

                <div className="flex items-center gap-2 sm:gap-3 mt-2 sm:mt-0">
                  <span className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 font-mono font-bold text-[11px] border border-emerald-500/20">
                    <span className="w-2 h-2 rounded-full bg-emerald-500 dark:bg-emerald-400 animate-pulse" />
                    {t('hero.mockup.statusOnline', 'SYSTÈME EN LIGNE (99.98% UP)')}
                  </span>

                  {/* Switch mockup view buttons */}
                  <div className="flex items-center bg-slate-200 dark:bg-slate-950 p-1 rounded-lg border border-slate-300 dark:border-slate-800">
                    <button
                      type="button"
                      onClick={() => setActiveMockupTab('ai')}
                      className={`px-2.5 py-1 rounded-md text-[11px] font-bold transition-all ${
                        activeMockupTab === 'ai'
                          ? 'bg-emerald-500 text-slate-950 shadow'
                          : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
                      }`}
                    >
                      Bot IA WhatsApp
                    </button>
                    <button
                      type="button"
                      onClick={() => setActiveMockupTab('erp')}
                      className={`px-2.5 py-1 rounded-md text-[11px] font-bold transition-all ${
                        activeMockupTab === 'erp'
                          ? 'bg-emerald-500 text-slate-950 shadow'
                          : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
                      }`}
                    >
                      Tableau de bord ERP
                    </button>
                  </div>
                </div>
              </div>

              {/* Mockup Content Area */}
              <div className="p-4 sm:p-6 lg:p-8 bg-gradient-to-b from-slate-50 to-white dark:from-[#0B0F17] dark:to-[#0F172A]">
                {activeMockupTab === 'ai' ? (
                  /* View 1: Realtime AI WhatsApp Bot simulation & telemetry */
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
                    {/* Left stats column */}
                    <div className="lg:col-span-5 space-y-4">
                      <div className="p-4 rounded-xl bg-white dark:bg-slate-900/70 border border-slate-200 dark:border-slate-800 shadow-sm">
                        <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400 mb-2">
                          <span className="flex items-center gap-1.5 font-semibold text-slate-800 dark:text-slate-300">
                            <Bot className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                            Agent Autonome PSA #04
                          </span>
                          <span className="text-emerald-600 dark:text-emerald-400 font-mono text-[11px]">Latence: 114ms</span>
                        </div>
                        <div className="text-xl font-bold text-slate-900 dark:text-white">
                          92.4% de requêtes résolues
                        </div>
                        <div className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                          Sans intervention humaine nécessaire
                        </div>
                        <div className="mt-3 w-full bg-slate-200 dark:bg-slate-800 rounded-full h-1.5 overflow-hidden">
                          <div className="bg-gradient-to-r from-emerald-500 to-teal-400 h-full w-[92.4%]" />
                        </div>
                      </div>

                      <div className="grid grid-cols-2 gap-3">
                        <div className="p-3.5 rounded-xl bg-white dark:bg-slate-900/70 border border-slate-200 dark:border-slate-800 shadow-sm">
                          <div className="text-[11px] text-slate-500 dark:text-slate-400 font-medium">Workflows n8n</div>
                          <div className="text-lg font-bold text-emerald-600 dark:text-emerald-400 mt-0.5">28 Actifs</div>
                          <div className="text-[10px] text-slate-400 dark:text-slate-500 mt-0.5">Zéro erreur 24h</div>
                        </div>
                        <div className="p-3.5 rounded-xl bg-white dark:bg-slate-900/70 border border-slate-200 dark:border-slate-800 shadow-sm">
                          <div className="text-[11px] text-slate-500 dark:text-slate-400 font-medium">Devis & Factures</div>
                          <div className="text-lg font-bold text-cyan-600 dark:text-cyan-400 mt-0.5">142 générés</div>
                          <div className="text-[10px] text-slate-400 dark:text-slate-500 mt-0.5">PDF automatiques</div>
                        </div>
                      </div>

                      <div className="p-3.5 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-xs text-emerald-800 dark:text-emerald-300 flex items-start gap-2.5">
                        <Zap className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
                        <span>
                          <strong>Dernier événement :</strong> Commande #MA-890 validée via WhatsApp,
                          stock mis à jour dans PostgreSQL et notification d’expédition envoyée au client.
                        </span>
                      </div>
                    </div>

                    {/* Right column: WhatsApp conversation mockup */}
                    <div className="lg:col-span-7">
                      <div className="rounded-xl bg-slate-100 dark:bg-[#09101A] border border-slate-200 dark:border-slate-800 p-4 shadow-xl">
                        {/* Chat header */}
                        <div className="flex items-center justify-between pb-3 border-b border-slate-200 dark:border-slate-800/80 mb-4">
                          <div className="flex items-center gap-3">
                            <div className="relative w-9 h-9 rounded-full bg-emerald-600 flex items-center justify-center text-white font-bold text-xs shadow-md">
                              <Bot className="w-5 h-5 text-white" />
                              <span className="absolute bottom-0 right-0 w-2.5 h-2.5 rounded-full bg-emerald-400 border-2 border-white dark:border-[#09101A]" />
                            </div>
                            <div>
                              <div className="text-xs font-bold text-slate-900 dark:text-white flex items-center gap-1.5">
                                <span>PSA Smart Assistant (WhatsApp API)</span>
                                <span className="w-2 h-2 rounded-full bg-emerald-500 inline-block" />
                              </div>
                              <div className="text-[10px] text-emerald-600 dark:text-emerald-400 font-medium">
                                Réponse instantanée 24/7 • Connecté à votre ERP
                              </div>
                            </div>
                          </div>
                          <span className="text-[10px] font-mono text-slate-400 dark:text-slate-500">Aujourd’hui 14:32</span>
                        </div>

                        {/* Chat message bubbles */}
                        <div className="space-y-3 font-sans text-xs">
                          {/* Client Message */}
                          <div className="flex justify-start">
                            <div className="max-w-[85%] rounded-2xl rounded-tl-sm bg-white dark:bg-slate-800 text-slate-800 dark:text-slate-200 p-3 shadow-sm border border-slate-200 dark:border-slate-700">
                              <p className="text-[11px] leading-relaxed">
                                « Salam ! Nous avons besoin de 40 licences logicielles et d’un pack d’intégration
                                n8n pour notre société. Quel est le tarif et le délai de livraison ? »
                              </p>
                              <span className="block text-[9px] text-slate-400 text-right mt-1">14:32</span>
                            </div>
                          </div>

                          {/* AI Bot Message */}
                          <div className="flex justify-end">
                            <div className="max-w-[88%] rounded-2xl rounded-tr-sm bg-emerald-50 dark:bg-emerald-950/80 border border-emerald-500/30 text-emerald-950 dark:text-emerald-100 p-3.5 shadow-md">
                              <p className="text-[11px] leading-relaxed">
                                « Marhaban ! C’est parfaitement disponible. Notre pack Entreprise couvre
                                vos 40 licences avec déploiement du serveur n8n en 48h chrono.
                              </p>
                              <div className="mt-2.5 p-2 rounded-lg bg-white/90 dark:bg-black/40 border border-emerald-500/30 flex items-center justify-between">
                                <div className="flex items-center gap-2">
                                  <FileText className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                                  <div>
                                    <div className="text-[11px] font-bold text-slate-900 dark:text-white">
                                      Devis_Officiel_PSA_2026.pdf
                                    </div>
                                    <div className="text-[9px] text-slate-500 dark:text-slate-400">
                                      {formatPrice(12500)} • Validité 30j
                                    </div>
                                  </div>
                                </div>
                                <span className="text-[10px] font-bold text-emerald-600 dark:text-emerald-400 underline cursor-pointer">
                                  Télécharger
                                </span>
                              </div>
                              <p className="text-[11px] mt-2 leading-relaxed">
                                Souhaitez-vous que je bloque le créneau de déploiement dès maintenant ? »
                              </p>
                              <div className="flex items-center justify-between text-[9px] text-emerald-600 dark:text-emerald-400/80 mt-1.5 pt-1 border-t border-emerald-200 dark:border-emerald-800/40 font-medium">
                                <span>Généré par IA en 0.74s</span>
                                <span>14:32 ✓✓</span>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                ) : (
                  /* View 2: ERP Management Suite preview */
                  <div className="space-y-6">
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                      <div className="p-4 rounded-xl bg-white dark:bg-slate-900/80 border border-slate-200 dark:border-slate-800 shadow-sm">
                        <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
                          <span>Chiffre d’affaires mensuel</span>
                          <TrendingUp className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                        </div>
                        <div className="text-2xl font-bold text-slate-900 dark:text-white mt-1">
                          {formatPrice(348500)}
                        </div>
                        <div className="text-xs text-emerald-600 dark:text-emerald-400 mt-1 font-medium">+24.5% vs mois précédent</div>
                      </div>

                      <div className="p-4 rounded-xl bg-white dark:bg-slate-900/80 border border-slate-200 dark:border-slate-800 shadow-sm">
                        <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
                          <span>Factures encaissées</span>
                          <CheckCircle className="w-4 h-4 text-teal-600 dark:text-teal-400" />
                        </div>
                        <div className="text-2xl font-bold text-slate-900 dark:text-white mt-1">98.2%</div>
                        <div className="text-xs text-slate-500 dark:text-slate-400 mt-1 font-medium">Délai moyen de règlement : 4j</div>
                      </div>

                      <div className="p-4 rounded-xl bg-white dark:bg-slate-900/80 border border-slate-200 dark:border-slate-800 shadow-sm">
                        <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
                          <span>Articles en stock central</span>
                          <Activity className="w-4 h-4 text-cyan-600 dark:text-cyan-400" />
                        </div>
                        <div className="text-2xl font-bold text-slate-900 dark:text-white mt-1">1,840 unités</div>
                        <div className="text-xs text-cyan-600 dark:text-cyan-400 mt-1 font-medium">0 rupture de stock</div>
                      </div>

                      <div className="p-4 rounded-xl bg-white dark:bg-slate-900/80 border border-slate-200 dark:border-slate-800 shadow-sm">
                        <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
                          <span>Utilisateurs simultanés</span>
                          <Cpu className="w-4 h-4 text-purple-600 dark:text-purple-400" />
                        </div>
                        <div className="text-2xl font-bold text-slate-900 dark:text-white mt-1">1,420</div>
                        <div className="text-xs text-slate-500 dark:text-slate-400 mt-1 font-medium">Temps de réponse : 32ms</div>
                      </div>
                    </div>

                    <div className="p-4 rounded-xl bg-white dark:bg-slate-900/80 border border-slate-200 dark:border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-4 shadow-sm">
                      <div>
                        <div className="text-sm font-bold text-slate-900 dark:text-white">
                          Synchronisation Multi-dépôts & Facturation Fiscale
                        </div>
                        <div className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                          Base PostgreSQL chiffrée AES-256 avec sauvegardes continues et conformité légale CNDP.
                        </div>
                      </div>
                      <a
                        href="#contact"
                        className="px-4 py-2 rounded-lg bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-xs shrink-0 transition-colors shadow-sm"
                      >
                        Demander une démo ERP
                      </a>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </SpatialHeroOrbit>
      </div>
    </section>
  );
}
