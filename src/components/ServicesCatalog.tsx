'use client';

import React, { useState, useEffect, useMemo } from 'react';
import { motion } from 'framer-motion';
import { collection, onSnapshot } from 'firebase/firestore';
import { db, isFirebaseConfigured } from '@/lib/firebase';
import { useLocale } from '@/context/LocaleContext';
import { SERVICES } from '@/data/services';
import { ServicePole, ServiceItem, AdminServiceRecord } from '@/types';
import {
  Bot,
  Workflow,
  Cpu,
  Zap,
  Layers,
  Database,
  ShoppingCart,
  RefreshCw,
  Globe,
  ShoppingBag,
  Smartphone,
  Rocket,
  Cloud,
  ShieldCheck,
  Users,
  Check,
  ArrowRight,
  Sparkles,
} from 'lucide-react';

interface ServicesCatalogProps {
  selectedPoleFilter?: ServicePole | 'all';
  onSelectServiceForQuote?: (serviceId: string) => void;
}

export default function ServicesCatalog({
  selectedPoleFilter = 'all',
  onSelectServiceForQuote,
}: ServicesCatalogProps) {
  const { t, locale, formatPrice, dir } = useLocale();
  const [activeTab, setActiveTab] = useState<ServicePole | 'all'>(selectedPoleFilter);
  const [remoteServices, setRemoteServices] = useState<AdminServiceRecord[]>([]);

  useEffect(() => {
    setActiveTab(selectedPoleFilter);
  }, [selectedPoleFilter]);

  useEffect(() => {
    if (!isFirebaseConfigured) return;
    const unsubscribe = onSnapshot(
      collection(db, 'services'),
      (snapshot) => {
        const docs: AdminServiceRecord[] = snapshot.docs.map((d) => {
          const data = d.data();
          return {
            id: d.id,
            pole: (data.pole as ServicePole) || 'ai',
            titleFr: String(data.titleFr || ''),
            titleAr: String(data.titleAr || ''),
            shortDescFr: data.shortDescFr ? String(data.shortDescFr) : undefined,
            shortDescAr: data.shortDescAr ? String(data.shortDescAr) : undefined,
            priceMAD: Number(data.priceMAD || 0),
            popular: Boolean(data.popular),
            visible: data.visible !== false,
            pricingType: data.pricingType || 'starting_at',
          };
        });
        setRemoteServices(docs);
      },
      () => {
        // Fallback gracefully to static catalog if rules restrict read
      }
    );
    return () => unsubscribe();
  }, []);

  const mergedServices = useMemo(() => {
    if (remoteServices.length === 0) return SERVICES;

    const remoteMap = new Map(remoteServices.map((s) => [s.id, s]));

    // Merge overrides on static catalog
    const updatedStatic: ServiceItem[] = [];
    for (const staticItem of SERVICES) {
      const override = remoteMap.get(staticItem.id);
      if (override) {
        if (!override.visible) continue;
        updatedStatic.push({
          ...staticItem,
          pole: override.pole || staticItem.pole,
          basePriceMAD: override.priceMAD > 0 ? override.priceMAD : staticItem.basePriceMAD,
          title: {
            ...staticItem.title,
            fr: override.titleFr || staticItem.title.fr,
            ar: override.titleAr || staticItem.title.ar,
          },
          badge: override.popular
            ? {
                fr: 'Populaire ★',
                ar: 'الأكثر طلباً ★',
                en: 'Popular ★',
                es: 'Popular ★',
              }
            : staticItem.badge,
        });
      } else {
        updatedStatic.push(staticItem);
      }
    }

    // Append newly created custom services from Firestore
    const staticIds = new Set(SERVICES.map((s) => s.id));
    const customItems: ServiceItem[] = remoteServices
      .filter((r) => !staticIds.has(r.id) && r.visible)
      .map((r) => ({
        id: r.id,
        pole: r.pole,
        iconName: r.pole === 'ai' ? 'Bot' : r.pole === 'software' ? 'Layers' : r.pole === 'web-mobile' ? 'Globe' : 'Cloud',
        featured: r.popular,
        badge: r.popular
          ? {
              fr: 'Populaire ★',
              ar: 'الأكثر طلباً ★',
              en: 'Popular ★',
              es: 'Popular ★',
            }
          : undefined,
        title: {
          fr: r.titleFr,
          ar: r.titleAr || r.titleFr,
          en: r.titleFr,
          es: r.titleFr,
        },
        shortDesc: {
          fr: r.shortDescFr || 'Solution technologique sur-mesure déployée par Pro System Apps.',
          ar: r.shortDescAr || 'حل تقني متطور ومخصص من تطوير برو سيستم آبس.',
          en: r.shortDescFr || 'Tailored enterprise solution engineered by Pro System Apps.',
          es: r.shortDescFr || 'Solución tecnológica a medida por Pro System Apps.',
        },
        fullDesc: {
          fr: r.shortDescFr || '',
          ar: r.shortDescAr || '',
          en: r.shortDescFr || '',
          es: r.shortDescFr || '',
        },
        features: {
          fr: ['Architecture moderne & sécurisée', 'Support réactif & accompagnement'],
          ar: ['بنية حديثة وآمنة', 'دعم تقني سريع ومواكبة مستمرة'],
          en: ['Modern secure architecture', 'Responsive local support'],
          es: ['Arquitectura moderna y segura', 'Soporte técnico dedicado'],
        },
        basePriceMAD: r.priceMAD,
        pricingType: r.pricingType || 'starting_at',
      }));

    return [...updatedStatic, ...customItems];
  }, [remoteServices]);

  // Icon Resolver
  const renderIcon = (name: string) => {
    const props = { className: 'w-6 h-6 text-emerald-600 dark:text-emerald-400 group-hover:scale-110 transition-transform' };
    switch (name) {
      case 'Bot':
        return <Bot {...props} />;
      case 'Workflow':
        return <Workflow {...props} />;
      case 'Cpu':
        return <Cpu {...props} />;
      case 'Zap':
        return <Zap {...props} />;
      case 'Layers':
        return <Layers {...props} />;
      case 'Database':
        return <Database {...props} />;
      case 'ShoppingCart':
        return <ShoppingCart {...props} />;
      case 'RefreshCw':
        return <RefreshCw {...props} />;
      case 'Globe':
        return <Globe {...props} />;
      case 'ShoppingBag':
        return <ShoppingBag {...props} />;
      case 'Smartphone':
        return <Smartphone {...props} />;
      case 'Rocket':
        return <Rocket {...props} />;
      case 'Cloud':
        return <Cloud {...props} />;
      case 'ShieldCheck':
        return <ShieldCheck {...props} />;
      case 'Users':
        return <Users {...props} />;
      default:
        return <Sparkles {...props} />;
    }
  };

  const tabs: { id: ServicePole | 'all'; label: string }[] = [
    { id: 'all', label: t('services.tabs.all', 'Tous les services') },
    { id: 'ai', label: t('services.tabs.ai', 'IA & Automatisation') },
    { id: 'software', label: t('services.tabs.software', 'Logiciels & ERP') },
    { id: 'web-mobile', label: t('services.tabs.webMobile', 'Web & Mobile') },
    { id: 'cloud', label: t('services.tabs.cloud', 'Cloud & Hébergement') },
  ];

  const filteredServices =
    activeTab === 'all'
      ? mergedServices
      : mergedServices.filter((service) => service.pole === activeTab);

  const handleQuoteClick = (serviceId: string) => {
    if (onSelectServiceForQuote) {
      onSelectServiceForQuote(serviceId);
    }
    const contactSection = document.getElementById('contact');
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="services" className="py-24 relative overflow-hidden bg-slate-50 dark:bg-[#0B0F17] transition-colors duration-300" dir={dir}>
      {/* Background glow effects */}
      <div className="absolute top-1/3 right-0 w-96 h-96 bg-emerald-600/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-10 left-0 w-96 h-96 bg-teal-600/10 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-700 dark:text-emerald-400 text-xs font-bold tracking-wider uppercase mb-4">
            <Sparkles className="w-3.5 h-3.5" />
            <span>{t('services.sectionBadge', 'Notre Expertise Métier')}</span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-slate-900 dark:text-white tracking-tight">
            {t('services.title', 'Solutions Logicielles & Intelligence Opérationnelle')}
          </h2>

          <p className="text-sm sm:text-base text-slate-600 dark:text-slate-400 mt-4 leading-relaxed">
            {t(
              'services.subtitle',
              '4 pôles d’excellence pour concevoir, moderniser et automatiser l’intégralité de vos processus d’affaires.'
            )}
          </p>

          {/* Interactive Filter Tabs */}
          <div className="mt-8 flex flex-wrap items-center justify-center gap-2 p-1.5 rounded-2xl bg-white dark:bg-slate-900/80 border border-slate-200 dark:border-slate-800/80 shadow-sm max-w-2xl mx-auto">
            {tabs.map((tab) => {
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id)}
                  className={`px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all duration-200 ${
                    isActive
                      ? 'bg-gradient-to-r from-emerald-500 to-teal-600 text-slate-950 shadow-md shadow-emerald-500/20 scale-[1.02]'
                      : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800/60'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Services Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {filteredServices.map((service: ServiceItem, index: number) => {
            const badgeText = service.badge ? service.badge[locale] || service.badge.fr : null;
            const title = service.title[locale] || service.title.fr;
            const shortDesc = service.shortDesc[locale] || service.shortDesc.fr;
            const features = service.features[locale] || service.features.fr;

            return (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-80px' }}
                transition={{
                  duration: 0.5,
                  delay: (index % 3) * 0.08,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="group relative flex flex-col justify-between p-6 sm:p-7 rounded-2xl bg-white/90 dark:bg-slate-900/60 border border-slate-200/90 dark:border-slate-800/80 hover:border-emerald-500/40 hover:bg-white dark:hover:bg-slate-900/90 hover:shadow-xl hover:shadow-emerald-950/10 dark:hover:shadow-emerald-950/20 transition-all duration-300 shadow-sm"
              >
                {/* Top Header Card */}
                <div>
                  <div className="flex items-center justify-between mb-5">
                    <div className="p-3.5 rounded-2xl bg-emerald-500/10 border border-emerald-500/20 group-hover:bg-emerald-500/20 group-hover:border-emerald-500/40 transition-all">
                      {renderIcon(service.iconName)}
                    </div>
                    {badgeText && (
                      <span className="text-[10px] font-black uppercase tracking-wider px-2.5 py-1 rounded-full bg-emerald-500/15 text-emerald-700 dark:text-emerald-400 border border-emerald-500/30">
                        {badgeText}
                      </span>
                    )}
                  </div>

                  <h3 className="text-lg font-bold text-slate-900 dark:text-white group-hover:text-emerald-600 dark:group-hover:text-emerald-300 transition-colors leading-snug">
                    {title}
                  </h3>

                  <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 mt-2.5 leading-relaxed">
                    {shortDesc}
                  </p>

                  {/* Included features */}
                  <div className="mt-5 pt-4 border-t border-slate-200 dark:border-slate-800/60 space-y-2">
                    <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
                      {t('services.featuresLabel', 'Inclus dans la solution :')}
                    </span>
                    <ul className="space-y-2 mt-2">
                      {features.map((feat: string, fIdx: number) => (
                        <li key={fIdx} className="flex items-start gap-2 text-xs text-slate-700 dark:text-slate-300">
                          <div className="w-4 h-4 rounded-full bg-emerald-500/20 text-emerald-600 dark:text-emerald-400 flex items-center justify-center shrink-0 mt-0.5">
                            <Check className="w-2.5 h-2.5 stroke-[3]" />
                          </div>
                          <span className="leading-tight">{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Card Pricing & CTA Footer */}
                <div className="mt-8 pt-5 border-t border-slate-200 dark:border-slate-800/80 flex items-center justify-between">
                  <div>
                    <span className="block text-[10px] text-slate-500 font-medium uppercase tracking-wider">
                      {service.pricingType === 'starting_at'
                        ? t('services.startingAt', 'À partir de')
                        : service.pricingType === 'monthly'
                        ? t('services.startingAt', 'À partir de')
                        : t('services.customEstimate', 'Sur devis')}
                    </span>
                    <div className="text-base sm:text-lg font-extrabold text-slate-900 dark:text-white">
                      {formatPrice(service.basePriceMAD)}
                      {service.pricingType === 'monthly' && (
                        <span className="text-xs text-slate-500 dark:text-slate-400 font-normal">
                          {' '}
                          {t('services.perMonth', '/mois')}
                        </span>
                      )}
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => handleQuoteClick(service.id)}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-slate-100 hover:bg-emerald-500 text-slate-800 hover:text-slate-950 dark:bg-slate-800 dark:hover:bg-emerald-500 dark:text-slate-200 dark:hover:text-slate-950 text-xs font-bold transition-all group/btn shadow-sm"
                  >
                    <span>{t('services.quoteBtn', 'Chiffrer')}</span>
                    <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover/btn:translate-x-1 rtl:group-hover/btn:-translate-x-1" />
                  </button>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
