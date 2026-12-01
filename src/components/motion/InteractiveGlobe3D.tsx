'use client';

import React, { useEffect, useRef, useState } from 'react';
import createGlobe from 'cobe';
import { motion } from 'framer-motion';
import { useTheme } from 'next-themes';
import { useLocale } from '@/context/LocaleContext';
import { Locale } from '@/types';
import {
  Globe2,
  Activity,
  ShieldCheck,
  MapPin,
  Move,
  Calendar,
  ArrowUpRight,
} from 'lucide-react';

interface HubInfo {
  id: string;
  coordinates: [number, number]; // [lat, lng]
  size: number;
  name: Record<Locale, string>;
  role: Record<Locale, string>;
}

const PSA_HUBS: HubInfo[] = [
  {
    id: 'rabat',
    coordinates: [34.0209, -6.8416],
    size: 0.095,
    name: {
      fr: 'Rabat',
      ar: 'الرباط',
      en: 'Rabat',
      es: 'Rabat',
    },
    role: {
      fr: 'Pôle Institutionnel & IA',
      ar: 'القطب المؤسساتي والذكاء الاصطناعي',
      en: 'Institutional & AI Hub',
      es: 'Polo Institucional e IA',
    },
  },
  {
    id: 'casablanca',
    coordinates: [33.5731, -7.5898],
    size: 0.095,
    name: {
      fr: 'Casablanca',
      ar: 'الدار البيضاء',
      en: 'Casablanca',
      es: 'Casablanca',
    },
    role: {
      fr: 'Siège Ingénierie & ERP',
      ar: 'المقر الهندسي وأنظمة ERP',
      en: 'Engineering HQ & ERP',
      es: 'Sede de Ingeniería y ERP',
    },
  },
  {
    id: 'paris',
    coordinates: [48.8566, 2.3522],
    size: 0.075,
    name: {
      fr: 'Paris',
      ar: 'باريس',
      en: 'Paris',
      es: 'París',
    },
    role: {
      fr: 'Déploiement Europe & Cloud',
      ar: 'عمليات أوروبا والسحابة',
      en: 'Europe Cloud Operations',
      es: 'Operaciones Europa y Cloud',
    },
  },
  {
    id: 'dubai',
    coordinates: [25.2048, 55.2708],
    size: 0.075,
    name: {
      fr: 'Dubaï',
      ar: 'دبي',
      en: 'Dubai',
      es: 'Dubái',
    },
    role: {
      fr: 'Expansion MENA & E-commerce',
      ar: 'التوسع الخليجي والتجارة الرقمية',
      en: 'MENA & E-Commerce Hub',
      es: 'Expansión MENA y E-Commerce',
    },
  },
  {
    id: 'montreal',
    coordinates: [45.5017, -73.5673],
    size: 0.075,
    name: {
      fr: 'Montréal',
      ar: 'مونتريال',
      en: 'Montreal',
      es: 'Montreal',
    },
    role: {
      fr: 'Amérique du Nord & SaaS',
      ar: 'أمريكا الشمالية وحلول SaaS',
      en: 'North America & SaaS',
      es: 'Norteamérica y SaaS',
    },
  },
];

const GLOBE_COPY: Record<
  Locale,
  {
    sectionBadge: string;
    title: string;
    titleAccent: string;
    subtitle: string;
    dragHint: string;
    badgeNetwork: string;
    badgeUptime: string;
    badgeReach: string;
    ctaBooking: string;
    hubsTitle: string;
  }
> = {
  fr: {
    sectionBadge: 'Présence & Déploiement Global',
    title: 'Une Ingénierie Locale,',
    titleAccent: 'un Rayonnement International',
    subtitle:
      'Depuis nos pôles technologiques de Rabat et Casablanca, nous déployons des systèmes critiques et des agents IA à faible latence vers Paris, Dubaï et Montréal.',
    dragHint: 'Glissez pour explorer',
    badgeNetwork: 'Réseau actif 24/7',
    badgeUptime: '99.9% Disponibilité',
    badgeReach: 'Maroc & International',
    ctaBooking: 'Réserver une consultation gratuite (30 min)',
    hubsTitle: 'Nos 5 Hubs Connectés :',
  },
  ar: {
    sectionBadge: 'حضور وانتشار عالمي',
    title: 'هندسة مغربية رائدة،',
    titleAccent: 'وامتداد دولي متواصل',
    subtitle:
      'انطلاقاً من مراكزنا التقنية في الرباط والدار البيضاء، ننشر أنظمة برمجية ووكلاء ذكاء اصطناعي فائقي السرعة نحو باريس ودبي ومونتريال.',
    dragHint: 'اسحب لاستكشاف الكرة الأرضية',
    badgeNetwork: 'شبكة نشطة 24/7',
    badgeUptime: '99.9% جاهزية واستقرار',
    badgeReach: 'المغرب والعالم',
    ctaBooking: 'احجز استشارة مجانية (30 دقيقة)',
    hubsTitle: 'مراكزنا الخمسة المتصلة :',
  },
  en: {
    sectionBadge: 'Global Presence & Deployment',
    title: 'Local Engineering Excellence,',
    titleAccent: 'Global Cloud Footprint',
    subtitle:
      'From our engineering centers in Rabat and Casablanca, we deploy mission-critical software and low-latency AI ecosystems across Paris, Dubai, and Montreal.',
    dragHint: 'Drag to explore',
    badgeNetwork: '24/7 Active Network',
    badgeUptime: '99.9% Uptime SLA',
    badgeReach: 'Morocco & International',
    ctaBooking: 'Book a Free Consultation (30 min)',
    hubsTitle: 'Our 5 Connected Hubs:',
  },
  es: {
    sectionBadge: 'Presencia y Despliegue Global',
    title: 'Ingeniería de Alto Nivel,',
    titleAccent: 'Alcance Internacional',
    subtitle:
      'Desde nuestros centros en Rabat y Casablanca, desplegamos arquitecturas de software y agentes de IA hacia París, Dubái y Montreal.',
    dragHint: 'Arrastra para explorar',
    badgeNetwork: 'Red activa 24/7',
    badgeUptime: '99.9% Disponibilidad',
    badgeReach: 'Marruecos e Internacional',
    ctaBooking: 'Reservar consulta gratuita (30 min)',
    hubsTitle: 'Nuestros 5 Hubs Conectados:',
  },
};

export default function InteractiveGlobe3D() {
  const { locale, dir } = useLocale();
  const { resolvedTheme } = useTheme();
  const copy = GLOBE_COPY[locale] || GLOBE_COPY.fr;

  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const pointerInteracting = useRef<number | null>(null);
  const pointerInteractionMovement = useRef<number>(0);
  const phiRef = useRef<number>(4.5);
  const targetPhiOffset = useRef<number>(0);

  const [activeHubId, setActiveHubId] = useState<string>('casablanca');
  const [isDragging, setIsDragging] = useState(false);

  const isDark = resolvedTheme !== 'light';

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    let width = canvas.offsetWidth || 440;
    const onResize = () => {
      if (canvasRef.current) {
        width = canvasRef.current.offsetWidth;
      }
    };
    window.addEventListener('resize', onResize, { passive: true });

    let globe: ReturnType<typeof createGlobe> | null = null;
    let frameId: number | null = null;

    try {
      globe = createGlobe(canvas, {
        devicePixelRatio: 2,
        width: width * 2,
        height: width * 2,
        phi: phiRef.current,
        theta: 0.28,
        dark: isDark ? 1 : 0,
        diffuse: 1.25,
        mapSamples: 16000,
        mapBrightness: isDark ? 6.5 : 4.2,
        baseColor: isDark ? [0.06, 0.12, 0.19] : [0.93, 0.97, 0.96],
        markerColor: isDark ? [0.06, 0.73, 0.51] : [0.05, 0.58, 0.53],
        glowColor: isDark ? [0.04, 0.31, 0.23] : [0.82, 0.95, 0.91],
        markers: PSA_HUBS.map((hub) => ({
          location: hub.coordinates,
          size: hub.size,
        })),
        arcs: [
          { from: [33.5731, -7.5898], to: [48.8566, 2.3522] },
          { from: [34.0209, -6.8416], to: [25.2048, 55.2708] },
          { from: [33.5731, -7.5898], to: [45.5017, -73.5673] },
        ],
        arcColor: isDark ? [0.06, 0.73, 0.51] : [0.05, 0.58, 0.53],
        arcWidth: 0.5,
        arcHeight: 0.25,
      });

      const animateFrame = () => {
        if (pointerInteracting.current === null) {
          phiRef.current += 0.0038;
        }
        globe?.update({
          phi: phiRef.current + targetPhiOffset.current,
          width: width * 2,
          height: width * 2,
        });
        frameId = requestAnimationFrame(animateFrame);
      };

      frameId = requestAnimationFrame(animateFrame);
    } catch {
      // Graceful fallback if WebGL context is unavailable on old hardware
    }

    return () => {
      window.removeEventListener('resize', onResize);
      if (frameId !== null) {
        cancelAnimationFrame(frameId);
      }
      globe?.destroy();
    };
  }, [isDark]);

  const handleSelectHub = (hub: HubInfo) => {
    setActiveHubId(hub.id);
    // Rotate smoothly toward selected longitude
    const [, lng] = hub.coordinates;
    const targetRadians = -((lng * Math.PI) / 180) - Math.PI / 2;
    phiRef.current = targetRadians - targetPhiOffset.current;
  };

  return (
    <section
      id="global-presence"
      className="relative py-20 sm:py-24 overflow-hidden bg-white dark:bg-[#090D15] border-b border-slate-200 dark:border-slate-800/80 transition-colors duration-300"
      dir={dir}
    >
      {/* Ambient Emerald Radial Glows */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[620px] h-[420px] bg-gradient-to-tr from-[#0D9488]/15 via-emerald-500/10 to-[#064E3B]/15 rounded-full blur-[130px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Column: Editorial Content & Hub Selector */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-6 space-y-6"
          >
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/25 text-emerald-700 dark:text-emerald-400 text-xs font-bold uppercase tracking-wider">
              <Globe2 className="w-3.5 h-3.5" />
              <span>{copy.sectionBadge}</span>
            </div>

            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-slate-900 dark:text-white tracking-tight leading-[1.15]">
              <span>{copy.title}</span>{' '}
              <span className="text-gradient-emerald block mt-1">
                {copy.titleAccent}
              </span>
            </h2>

            <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
              {copy.subtitle}
            </p>

            {/* Interactive Hub Selector Pills */}
            <div className="pt-2">
              <span className="block text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-3">
                {copy.hubsTitle}
              </span>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {PSA_HUBS.map((hub) => {
                  const isActive = activeHubId === hub.id;
                  return (
                    <button
                      key={hub.id}
                      type="button"
                      onClick={() => handleSelectHub(hub)}
                      className={`flex items-center justify-between p-3 rounded-2xl border text-start transition-all ${
                        isActive
                          ? 'bg-emerald-500/10 border-emerald-500 text-slate-900 dark:text-white shadow-md shadow-emerald-500/10'
                          : 'bg-slate-50/80 dark:bg-slate-900/60 border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 hover:border-emerald-500/40'
                      }`}
                    >
                      <div className="flex items-center gap-2.5 min-w-0">
                        <span
                          className={`w-2.5 h-2.5 rounded-full shrink-0 ${
                            isActive
                              ? 'bg-emerald-500 animate-ping'
                              : 'bg-emerald-500/60'
                          }`}
                        />
                        <div className="min-w-0">
                          <div className="text-xs font-extrabold truncate">
                            {hub.name[locale] || hub.name.fr}
                          </div>
                          <div className="text-[11px] text-slate-500 dark:text-slate-400 truncate">
                            {hub.role[locale] || hub.role.fr}
                          </div>
                        </div>
                      </div>
                      <MapPin className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400 shrink-0" />
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Direct CTA to Booking */}
            <div className="pt-3">
              <a
                href="#booking"
                className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-xl bg-gradient-to-r from-[#0D9488] via-emerald-500 to-[#064E3B] hover:brightness-110 text-white font-black text-xs uppercase tracking-wider shadow-xl shadow-emerald-500/20 transition-all hover:scale-[1.02] active:scale-[0.98]"
              >
                <Calendar className="w-4 h-4" />
                <span>{copy.ctaBooking}</span>
                <ArrowUpRight className="w-4 h-4 rtl:-scale-x-100" />
              </a>
            </div>
          </motion.div>

          {/* Right Column: 3D WebGL Globe + Floating Glassmorphism Badges */}
          <div className="lg:col-span-6 relative flex items-center justify-center">
            <div className="relative w-full max-w-[440px] aspect-square flex items-center justify-center">
              {/* Outer Ambient Ring */}
              <div className="absolute inset-4 rounded-full border border-emerald-500/20 dark:border-emerald-500/25 bg-gradient-to-b from-emerald-500/5 to-transparent pointer-events-none" />

              {/* WebGL Canvas */}
              <canvas
                ref={canvasRef}
                onPointerDown={(e) => {
                  pointerInteracting.current =
                    e.clientX - pointerInteractionMovement.current;
                  setIsDragging(true);
                }}
                onPointerUp={() => {
                  pointerInteracting.current = null;
                  setIsDragging(false);
                }}
                onPointerOut={() => {
                  pointerInteracting.current = null;
                  setIsDragging(false);
                }}
                onMouseMove={(e) => {
                  if (pointerInteracting.current !== null) {
                    const delta = e.clientX - pointerInteracting.current;
                    pointerInteractionMovement.current = delta;
                    targetPhiOffset.current = delta / 180;
                  }
                }}
                onTouchMove={(e) => {
                  if (pointerInteracting.current !== null && e.touches[0]) {
                    const delta =
                      e.touches[0].clientX - pointerInteracting.current;
                    pointerInteractionMovement.current = delta;
                    targetPhiOffset.current = delta / 180;
                  }
                }}
                className={`w-full h-full max-w-[420px] max-h-[420px] transition-opacity duration-500 ${
                  isDragging ? 'cursor-grabbing' : 'cursor-grab'
                }`}
              />

              {/* Drag to Explore Pill */}
              <div className="absolute bottom-3 left-1/2 -translate-x-1/2 px-3.5 py-1.5 rounded-full backdrop-blur-md bg-white/85 dark:bg-slate-900/80 border border-slate-200 dark:border-slate-700/80 text-[11px] font-semibold text-slate-600 dark:text-slate-300 flex items-center gap-1.5 shadow-md pointer-events-none">
                <Move className="w-3 h-3 text-emerald-600 dark:text-emerald-400" />
                <span>{copy.dragHint}</span>
              </div>

              {/* Floating Badge 1: Réseau actif 24/7 */}
              <motion.div
                animate={{ y: [-6, 6, -6] }}
                transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
                className="absolute top-4 left-0 sm:-left-4 px-3.5 py-2 rounded-2xl backdrop-blur-xl bg-white/90 dark:bg-slate-900/85 border border-slate-200/90 dark:border-emerald-500/30 shadow-xl flex items-center gap-2 pointer-events-none"
              >
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping" />
                <span className="text-xs font-extrabold text-slate-900 dark:text-white">
                  {copy.badgeNetwork}
                </span>
              </motion.div>

              {/* Floating Badge 2: 99.9% Disponibilité */}
              <motion.div
                animate={{ y: [6, -6, 6] }}
                transition={{
                  duration: 5.2,
                  delay: 0.5,
                  repeat: Infinity,
                  ease: 'easeInOut',
                }}
                className="absolute top-12 right-0 sm:-right-4 px-3.5 py-2 rounded-2xl backdrop-blur-xl bg-white/90 dark:bg-slate-900/85 border border-slate-200/90 dark:border-emerald-500/30 shadow-xl flex items-center gap-2 pointer-events-none"
              >
                <Activity className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
                <span className="text-xs font-extrabold text-emerald-700 dark:text-emerald-400">
                  {copy.badgeUptime}
                </span>
              </motion.div>

              {/* Floating Badge 3: Maroc & International */}
              <motion.div
                animate={{ y: [-5, 7, -5] }}
                transition={{
                  duration: 4.8,
                  delay: 1.0,
                  repeat: Infinity,
                  ease: 'easeInOut',
                }}
                className="absolute bottom-14 right-0 sm:-right-3 px-3.5 py-2 rounded-2xl backdrop-blur-xl bg-white/90 dark:bg-slate-900/85 border border-slate-200/90 dark:border-emerald-500/30 shadow-xl flex items-center gap-2 pointer-events-none"
              >
                <ShieldCheck className="w-3.5 h-3.5 text-teal-600 dark:text-teal-400" />
                <span className="text-xs font-extrabold text-slate-900 dark:text-white">
                  {copy.badgeReach}
                </span>
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
