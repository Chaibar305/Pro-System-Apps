'use client';

import React, { useState, useEffect, useRef } from 'react';
import Image from 'next/image';
import {
  motion,
  useMotionValue,
  useAnimationFrame,
  animate,
} from 'framer-motion';
import { useLocale } from '@/context/LocaleContext';
import { Locale } from '@/types';
import {
  Sparkles,
  ChevronLeft,
  ChevronRight,
  Pause,
  Play,
  ArrowUpRight,
  Bot,
  Smartphone,
  Code2,
  ShoppingBag,
  Globe,
} from 'lucide-react';

interface ShowcaseItem {
  id: string;
  serviceId: string;
  image: string;
  icon: React.ComponentType<{ className?: string }>;
  accentClass: string;
  category: Record<Locale, string>;
  title: Record<Locale, string>;
  caption: Record<Locale, string>;
}

const SHOWCASE_ITEMS: ShowcaseItem[] = [
  {
    id: 'ai-agent',
    serviceId: 'ai-agents-whatsapp',
    image: '/images/showcase/ai-agent.jpg',
    icon: Bot,
    accentClass: 'text-emerald-600 dark:text-emerald-400 bg-emerald-500/15 border-emerald-500/30',
    category: {
      fr: 'IA & Automatisation',
      ar: 'الذكاء الاصطناعي والأتمتة',
      en: 'AI & Automation',
      es: 'IA y Automatización',
    },
    title: {
      fr: 'Agents IA Autonomes 24/7',
      ar: 'وكلاء ذكاء اصطناعي 24/7',
      en: '24/7 Autonomous AI Agents',
      es: 'Agentes de IA Autónomos 24/7',
    },
    caption: {
      fr: 'Qualification WhatsApp, RAG privé & pipelines n8n connectés à votre CRM.',
      ar: 'تأهيل العملاء عبر واتساب وربط قواعد البيانات عبر n8n آلياً.',
      en: 'WhatsApp qualification, private RAG & live n8n CRM synchronization.',
      es: 'Cualificación por WhatsApp, RAG privado y flujos n8n en tiempo real.',
    },
  },
  {
    id: 'mobile-app',
    serviceId: 'mobile-apps-ios-android',
    image: '/images/showcase/mobile-app.jpg',
    icon: Smartphone,
    accentClass: 'text-teal-600 dark:text-teal-400 bg-teal-500/15 border-teal-500/30',
    category: {
      fr: 'Mobile iOS & Android',
      ar: 'تطبيقات الجوال الذكية',
      en: 'iOS & Android Apps',
      es: 'Apps iOS y Android',
    },
    title: {
      fr: 'Applications Mobiles Natives',
      ar: 'تطبيقات موبايل فائقة السلاسة',
      en: 'Cross-Platform Mobile Apps',
      es: 'Aplicaciones Móviles Modernas',
    },
    caption: {
      fr: 'Interfaces tactiles fluides 60 FPS, mode hors-ligne et notifications push.',
      ar: 'واجهات عصرية بسرعة 60 إطاراً، عمل بدون إنترنت وإشعارات فورية.',
      en: 'Fluid 60 FPS mobile UX, offline-first caching & push telemetry.',
      es: 'Interfaces fluidas a 60 FPS, modo offline y notificaciones push.',
    },
  },
  {
    id: 'code-engineering',
    serviceId: 'bespoke-software',
    image: '/images/showcase/code-engineering.jpg',
    icon: Code2,
    accentClass: 'text-cyan-600 dark:text-cyan-400 bg-cyan-500/15 border-cyan-500/30',
    category: {
      fr: 'Ingénierie & ERP',
      ar: 'هندسة البرمجيات و ERP',
      en: 'Software & ERP Core',
      es: 'Ingeniería y ERP',
    },
    title: {
      fr: 'Logiciels Métier & APIs Python',
      ar: 'برمجيات مخصصة وواجهات Python',
      en: 'Bespoke Software & Python APIs',
      es: 'Software a Medida y APIs Python',
    },
    caption: {
      fr: 'Code propriétaire souverain, architectures modulaires et sécurité AES-256.',
      ar: 'شفرة مصدرية مملوكة بالكامل، بنية مرنة وتشفير أمني متقدم.',
      en: 'Full IP ownership, modular backends & military-grade encryption.',
      es: 'Código propietario, arquitecturas modulares y cifrado AES-256.',
    },
  },
  {
    id: 'ecommerce-checkout',
    serviceId: 'ecommerce-showcase-cro',
    image: '/images/showcase/ecommerce-checkout.jpg',
    icon: ShoppingBag,
    accentClass: 'text-emerald-600 dark:text-emerald-400 bg-emerald-500/15 border-emerald-500/30',
    category: {
      fr: 'E-Commerce & CRO',
      ar: 'التجارة الإلكترونية',
      en: 'E-Commerce & CRO',
      es: 'E-Commerce y CRO',
    },
    title: {
      fr: 'Tunnels de Vente Optimisés',
      ar: 'متاجر إلكترونية سريعة التحويل',
      en: 'High-Conversion Checkouts',
      es: 'Checkouts de Alta Conversión',
    },
    caption: {
      fr: 'Paiement en 1 étape, intégration CMI / Stripe et synchronisation stock live.',
      ar: 'إتمام الطلب في صفحة واحدة مع ربط بوابات الدفع والمخزون مباشرة.',
      en: 'Single-page checkout, CMI/Stripe integration & live inventory sync.',
      es: 'Pago en un paso, pasarelas locales/Stripe y sincronización de stock.',
    },
  },
  {
    id: 'web-platform',
    serviceId: 'modern-web-apps',
    image: '/images/showcase/web-platform.jpg',
    icon: Globe,
    accentClass: 'text-indigo-600 dark:text-indigo-400 bg-indigo-500/15 border-indigo-500/30',
    category: {
      fr: 'Web Next.js & SaaS',
      ar: 'منصات الويب و SaaS',
      en: 'Next.js Web & SaaS',
      es: 'Web Next.js y SaaS',
    },
    title: {
      fr: 'Plateformes Web Haute Performance',
      ar: 'منصات ويب فائقة الأداء',
      en: 'High-Performance Web Platforms',
      es: 'Plataformas Web de Alto Rendimiento',
    },
    caption: {
      fr: 'Score Lighthouse 99/100, SEO technique avancé et design Glassmorphism.',
      ar: 'سرعة تصفح 99/100، تصدر محركات البحث وتصميم زجاجي حديث.',
      en: '99/100 Lighthouse performance, technical SEO & spatial glass UI.',
      es: 'Puntuación 99/100 en Lighthouse, SEO técnico y diseño espacial.',
    },
  },
];

const SECTION_COPY: Record<
  Locale,
  {
    badge: string;
    title: string;
    subtitle: string;
    cta: string;
    pauseLabel: string;
    playLabel: string;
    hint: string;
  }
> = {
  fr: {
    badge: 'Vitrine Technologique 3D',
    title: 'Nos Réalisations & Solutions en Orbite',
    subtitle:
      'Explorez notre écosystème en rotation continue : de l’Agent IA autonome aux plateformes E-commerce et applications mobiles sur-mesure.',
    cta: 'Lancer un projet similaire',
    pauseLabel: 'Pause',
    playLabel: 'Rotation',
    hint: 'Survolez ou cliquez sur une carte pour inspecter',
  },
  ar: {
    badge: 'معرض التقنيات ثلاثي الأبعاد',
    title: 'حلولنا ومشاريعنا في مدار تفاعلي',
    subtitle:
      'استكشف منظومتنا الرقمية المتحركة: من وكلاء الذكاء الاصطناعي وتطبيقات الجوال إلى المتاجر الإلكترونية والأنظمة المخصصة.',
    cta: 'اطلب مشروعاً مماثلاً',
    pauseLabel: 'إيقاف مؤقت',
    playLabel: 'تشغيل الدوران',
    hint: 'مرر المؤشر أو اضغط على أي بطاقة للمعاينة',
  },
  en: {
    badge: '3D Tech Showcase',
    title: 'Our Solutions & Systems in Orbit',
    subtitle:
      'Explore our continuously rotating showcase: from autonomous AI agents and mobile apps to bespoke Python engines and e-commerce checkouts.',
    cta: 'Build something similar',
    pauseLabel: 'Pause',
    playLabel: 'Auto-Rotate',
    hint: 'Hover or click any floating card to inspect',
  },
  es: {
    badge: 'Vitrina Tecnológica 3D',
    title: 'Nuestras Soluciones y Sistemas en Órbita',
    subtitle:
      'Explora nuestro ecosistema en rotación continua: desde agentes de IA autónomos y apps móviles hasta plataformas web y e-commerce.',
    cta: 'Solicitar proyecto similar',
    pauseLabel: 'Pausar',
    playLabel: 'Rotar',
    hint: 'Pasa el cursor o haz clic en una tarjeta para explorar',
  },
};

interface FloatingShowcaseCarouselProps {
  onSelectServiceForQuote?: (serviceId: string) => void;
}

export default function FloatingShowcaseCarousel({
  onSelectServiceForQuote,
}: FloatingShowcaseCarouselProps) {
  const { locale, dir } = useLocale();
  const isRtl = dir === 'rtl';
  const copy = SECTION_COPY[locale] || SECTION_COPY.fr;

  const totalItems = SHOWCASE_ITEMS.length;
  const angleStep = 360 / totalItems;

  const rotationY = useMotionValue(0);
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [radius, setRadius] = useState(340);
  const animationRef = useRef<ReturnType<typeof animate> | null>(null);

  // Responsive 3D orbit radius without horizontal overflow
  useEffect(() => {
    const updateRadius = () => {
      if (window.innerWidth < 640) {
        setRadius(175);
      } else if (window.innerWidth < 1024) {
        setRadius(265);
      } else {
        setRadius(355);
      }
    };
    updateRadius();
    window.addEventListener('resize', updateRadius, { passive: true });
    return () => window.removeEventListener('resize', updateRadius);
  }, []);

  // Sync activeIndex cleanly from current continuous rotationY
  useEffect(() => {
    const unsubscribe = rotationY.on('change', (latest) => {
      const normalized = (((-latest % 360) + 360) % 360);
      const nearest = Math.round(normalized / angleStep) % totalItems;
      setActiveIndex(nearest);
    });
    return () => unsubscribe();
  }, [rotationY, angleStep, totalItems]);

  // Continuous 60 FPS rotation when not paused or hovered
  useAnimationFrame((_, delta) => {
    if (isPaused || isHovered) return;
    // Rotate smoothly (~12 degrees per second -> full 360° orbit every 30s)
    const directionMultiplier = isRtl ? 1 : -1;
    const step = (delta / 1000) * 12 * directionMultiplier;
    rotationY.set(rotationY.get() + step);
  });

  const rotateToIndex = (targetIdx: number) => {
    animationRef.current?.stop();
    const current = rotationY.get();
    const targetMod = (-targetIdx * angleStep) % 360;
    const currentMod = current % 360;
    let diff = targetMod - currentMod;
    if (diff > 180) diff -= 360;
    if (diff < -180) diff += 360;

    animationRef.current = animate(rotationY, current + diff, {
      type: 'spring',
      stiffness: 110,
      damping: 20,
      mass: 0.9,
    });
  };

  const handlePrev = () => {
    const prevIdx = (activeIndex - 1 + totalItems) % totalItems;
    rotateToIndex(prevIdx);
  };

  const handleNext = () => {
    const nextIdx = (activeIndex + 1) % totalItems;
    rotateToIndex(nextIdx);
  };

  const handleQuoteClick = (serviceId: string) => {
    if (onSelectServiceForQuote) {
      onSelectServiceForQuote(serviceId);
    }
    const contactEl = document.getElementById('contact');
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const activeItem = SHOWCASE_ITEMS[activeIndex] || SHOWCASE_ITEMS[0];

  return (
    <section
      id="showcase-orbit"
      className="relative py-20 sm:py-24 overflow-hidden bg-slate-50 dark:bg-[#0B0F17] transition-colors duration-300"
      dir={dir}
    >
      {/* Ambient Emerald & Teal Radial Glows */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[560px] h-[360px] bg-gradient-to-tr from-emerald-500/15 via-teal-500/10 to-cyan-500/10 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="text-center max-w-3xl mx-auto mb-10 sm:mb-14"
        >
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-700 dark:text-emerald-400 text-xs font-bold tracking-wider uppercase mb-4">
            <Sparkles className="w-3.5 h-3.5" />
            <span>{copy.badge}</span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-slate-900 dark:text-white tracking-tight">
            {copy.title}
          </h2>

          <p className="text-sm sm:text-base text-slate-600 dark:text-slate-400 mt-4 leading-relaxed">
            {copy.subtitle}
          </p>
        </motion.div>

        {/* 3D Floating & Rotating Carousel Stage */}
        <div
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
          className="relative h-[340px] sm:h-[400px] md:h-[430px] w-full flex items-center justify-center select-none"
          style={{ perspective: '1400px' }}
        >
          {/* Subtle Orbital Ring Glow Beneath Cards */}
          <div
            className="absolute w-[280px] sm:w-[460px] md:w-[640px] h-[100px] sm:h-[140px] rounded-full border border-emerald-500/20 dark:border-emerald-500/25 bg-emerald-500/5 blur-[2px] pointer-events-none"
            style={{ transform: 'rotateX(76deg) translateY(90px)' }}
          />

          {/* 3D Rotating Cylinder Wrapper */}
          <motion.div
            style={{
              rotateY: rotationY,
              transformStyle: 'preserve-3d',
              willChange: 'transform',
            }}
            className="relative w-[210px] sm:w-[270px] md:w-[310px] h-[250px] sm:h-[290px] md:h-[320px]"
          >
            {SHOWCASE_ITEMS.map((item, idx) => {
              const cardAngle = idx * angleStep;
              const isActive = idx === activeIndex;
              const Icon = item.icon;

              return (
                <div
                  key={item.id}
                  onClick={() => rotateToIndex(idx)}
                  style={{
                    transform: `rotateY(${cardAngle}deg) translateZ(${radius}px)`,
                    transformStyle: 'preserve-3d',
                  }}
                  className="absolute inset-0 cursor-pointer"
                >
                  {/* Individual Staggered Floating Bob */}
                  <motion.div
                    animate={{ y: [-7, 7, -7] }}
                    transition={{
                      duration: 4.4 + idx * 0.45,
                      delay: idx * 0.35,
                      repeat: Infinity,
                      ease: 'easeInOut',
                    }}
                    whileHover={{ scale: 1.04 }}
                    style={{ willChange: 'transform' }}
                    className={`w-full h-full rounded-2xl overflow-hidden backdrop-blur-xl transition-all duration-300 shadow-2xl flex flex-col ${
                      isActive
                        ? 'bg-white/95 dark:bg-slate-900/90 border-2 border-emerald-500 shadow-emerald-500/25 dark:shadow-emerald-500/20'
                        : 'bg-white/80 dark:bg-slate-900/75 border border-slate-200/80 dark:border-slate-700/80 opacity-85 hover:opacity-100 hover:border-emerald-500/50'
                    }`}
                  >
                    {/* Top Image Viewport */}
                    <div className="relative flex-1 w-full overflow-hidden bg-slate-200 dark:bg-slate-950">
                      <Image
                        src={item.image}
                        alt={item.title[locale] || item.title.fr}
                        fill
                        sizes="(max-width: 640px) 210px, (max-width: 1024px) 270px, 310px"
                        className="object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-transparent to-transparent" />

                      {/* Floating Category Pill */}
                      <div className="absolute top-3 left-3 right-3 flex items-center justify-between">
                        <span
                          className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10px] font-bold border backdrop-blur-md bg-white/90 dark:bg-slate-950/80 ${item.accentClass}`}
                        >
                          <Icon className="w-3 h-3" />
                          <span className="truncate">{item.category[locale] || item.category.fr}</span>
                        </span>
                      </div>
                    </div>

                    {/* Glass Card Bottom Title */}
                    <div className="p-3.5 sm:p-4 bg-white/95 dark:bg-slate-900/90 border-t border-slate-200/80 dark:border-slate-800">
                      <h3 className="text-xs sm:text-sm font-extrabold text-slate-900 dark:text-white truncate">
                        {item.title[locale] || item.title.fr}
                      </h3>
                      <p className="text-[11px] text-slate-600 dark:text-slate-400 mt-1 line-clamp-1">
                        {item.caption[locale] || item.caption.fr}
                      </p>
                    </div>
                  </motion.div>
                </div>
              );
            })}
          </motion.div>
        </div>

        {/* Active Slide Spotlight & Controls Bar */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ duration: 0.5 }}
          className="mt-6 max-w-3xl mx-auto p-4 sm:p-5 rounded-2xl backdrop-blur-xl bg-white/85 dark:bg-slate-900/75 border border-slate-200 dark:border-slate-800 shadow-xl flex flex-col sm:flex-row items-center justify-between gap-4"
        >
          {/* Active Slide Info */}
          <div className="text-center sm:text-start min-w-0 flex-1">
            <div className="flex items-center justify-center sm:justify-start gap-2">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              <span className="text-[11px] font-bold uppercase tracking-wider text-emerald-700 dark:text-emerald-400">
                {activeItem.category[locale] || activeItem.category.fr}
              </span>
            </div>
            <h4 className="text-sm sm:text-base font-black text-slate-900 dark:text-white mt-0.5 truncate">
              {activeItem.title[locale] || activeItem.title.fr}
            </h4>
            <p className="text-xs text-slate-600 dark:text-slate-400 mt-0.5 line-clamp-2">
              {activeItem.caption[locale] || activeItem.caption.fr}
            </p>
          </div>

          {/* Controls & Direct Quote CTA */}
          <div className="flex flex-wrap items-center justify-center gap-2 shrink-0">
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Précédent"
              className="p-2 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-emerald-500/15 text-slate-700 dark:text-slate-200 hover:text-emerald-600 dark:hover:text-emerald-400 border border-slate-200 dark:border-slate-700 transition-colors"
            >
              {isRtl ? <ChevronRight className="w-4 h-4" /> : <ChevronLeft className="w-4 h-4" />}
            </button>

            <button
              type="button"
              onClick={() => setIsPaused((prev) => !prev)}
              aria-label={isPaused ? copy.playLabel : copy.pauseLabel}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-emerald-500/15 text-slate-700 dark:text-slate-200 hover:text-emerald-600 dark:hover:text-emerald-400 border border-slate-200 dark:border-slate-700 text-xs font-bold transition-colors"
            >
              {isPaused ? <Play className="w-3.5 h-3.5" /> : <Pause className="w-3.5 h-3.5" />}
              <span className="hidden md:inline">
                {isPaused ? copy.playLabel : copy.pauseLabel}
              </span>
            </button>

            <button
              type="button"
              onClick={handleNext}
              aria-label="Suivant"
              className="p-2 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-emerald-500/15 text-slate-700 dark:text-slate-200 hover:text-emerald-600 dark:hover:text-emerald-400 border border-slate-200 dark:border-slate-700 transition-colors"
            >
              {isRtl ? <ChevronLeft className="w-4 h-4" /> : <ChevronRight className="w-4 h-4" />}
            </button>

            <button
              type="button"
              onClick={() => handleQuoteClick(activeItem.serviceId)}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-400 hover:to-teal-500 text-slate-950 font-bold text-xs shadow-md shadow-emerald-500/20 transition-all hover:scale-[1.02] active:scale-[0.98]"
            >
              <span>{copy.cta}</span>
              <ArrowUpRight className="w-3.5 h-3.5 rtl:-scale-x-100" />
            </button>
          </div>
        </motion.div>

        {/* Dot Indicators & Hint */}
        <div className="mt-5 flex flex-col items-center gap-2">
          <div className="flex items-center gap-2">
            {SHOWCASE_ITEMS.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                onClick={() => rotateToIndex(idx)}
                aria-label={item.title[locale] || item.title.fr}
                className={`h-2 rounded-full transition-all duration-300 ${
                  idx === activeIndex
                    ? 'w-7 bg-emerald-500 shadow-sm shadow-emerald-500/50'
                    : 'w-2 bg-slate-300 dark:bg-slate-700 hover:bg-emerald-400/60'
                }`}
              />
            ))}
          </div>
          <span className="text-[11px] text-slate-500 dark:text-slate-400">
            {copy.hint}
          </span>
        </div>
      </div>
    </section>
  );
}
