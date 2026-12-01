'use client';

import React, { ReactNode, useRef } from 'react';
import {
  motion,
  useMotionValue,
  useSpring,
  useTransform,
} from 'framer-motion';
import { Bot, Workflow, Database, Globe } from 'lucide-react';
import { Locale } from '@/types';

interface SpatialHeroOrbitProps {
  children: ReactNode;
  isRtl: boolean;
  locale: Locale;
}

interface OrbitCardData {
  id: string;
  side: 'left' | 'right';
  vertical: 'top' | 'bottom';
  icon: React.ComponentType<{ className?: string }>;
  iconBg: string;
  title: Record<Locale, string>;
  status: Record<Locale, string>;
  floatDuration: number;
  floatDelay: number;
  restRotateY: number;
  restSkewY: number;
}

const ORBIT_CARDS: OrbitCardData[] = [
  {
    id: 'ai-agents',
    side: 'left',
    vertical: 'top',
    icon: Bot,
    iconBg: 'bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 border-emerald-500/30',
    title: {
      fr: 'Agents IA 24/7',
      ar: 'وكلاء ذكاء اصطناعي 24/7',
      en: '24/7 AI Agents',
      es: 'Agentes IA 24/7',
    },
    status: {
      fr: '+142 leads qualifiés',
      ar: '+142 عميل مؤهل آلياً',
      en: '+142 qualified leads',
      es: '+142 leads calificados',
    },
    floatDuration: 4.6,
    floatDelay: 0,
    restRotateY: 16,
    restSkewY: 2,
  },
  {
    id: 'n8n-automation',
    side: 'left',
    vertical: 'bottom',
    icon: Workflow,
    iconBg: 'bg-cyan-500/15 text-cyan-600 dark:text-cyan-400 border-cyan-500/30',
    title: {
      fr: 'Automatisation n8n',
      ar: 'أتمتة مسارات n8n',
      en: 'n8n Automation',
      es: 'Automatización n8n',
    },
    status: {
      fr: 'Workflow actif • 0 erreur',
      ar: 'مسار نشط • 0 أخطاء',
      en: 'Workflow active • 0 errors',
      es: 'Flujo activo • 0 errores',
    },
    floatDuration: 5.4,
    floatDelay: 0.6,
    restRotateY: 14,
    restSkewY: -2,
  },
  {
    id: 'erp-gestion',
    side: 'right',
    vertical: 'top',
    icon: Database,
    iconBg: 'bg-teal-500/15 text-teal-600 dark:text-teal-400 border-teal-500/30',
    title: {
      fr: 'ERP & Gestion',
      ar: 'أنظمة ERP والإدارة',
      en: 'ERP & Operations',
      es: 'ERP y Gestión',
    },
    status: {
      fr: 'Stock & Caisse synchronisés',
      ar: 'المخزون والصندوق متزامنان',
      en: 'Stock & POS synced',
      es: 'Stock y TPV sincronizados',
    },
    floatDuration: 5.0,
    floatDelay: 0.3,
    restRotateY: -16,
    restSkewY: -2,
  },
  {
    id: 'web-ecommerce',
    side: 'right',
    vertical: 'bottom',
    icon: Globe,
    iconBg: 'bg-indigo-500/15 text-indigo-600 dark:text-indigo-400 border-indigo-500/30',
    title: {
      fr: 'Web & E-commerce',
      ar: 'الويب والتجارة الإلكترونية',
      en: 'Web & E-Commerce',
      es: 'Web y E-Commerce',
    },
    status: {
      fr: 'Score Lighthouse 99/100',
      ar: 'أداء Lighthouse 99/100',
      en: 'Lighthouse Score 99/100',
      es: 'Puntuación 99/100',
    },
    floatDuration: 5.8,
    floatDelay: 0.9,
    restRotateY: -14,
    restSkewY: 2,
  },
];

interface ConnectorCurve {
  id: string;
  d: string;
  delay: number;
  pulseDuration: number;
  reversePulse?: boolean;
}

/**
 * SpatialHeroOrbit: 3D orbital stage with mouse-driven perspective parallax,
 * floating glassmorphic pillar cards, and animated SVG Bézier connectors.
 */
export default function SpatialHeroOrbit({
  children,
  isRtl,
  locale,
}: SpatialHeroOrbitProps) {
  const stageRef = useRef<HTMLDivElement>(null);

  // Normalized mouse coordinates (-0.5 to 0.5)
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const springConfig = { stiffness: 120, damping: 24, mass: 0.8 };
  const smoothX = useSpring(mouseX, springConfig);
  const smoothY = useSpring(mouseY, springConfig);

  // Subtle 3D tilt for the central hub
  const centerRotateY = useTransform(smoothX, [-0.5, 0.5], [-5, 5]);
  const centerRotateX = useTransform(smoothY, [-0.5, 0.5], [4, -4]);

  // Subtle parallax shift for orbital cards
  const orbitTranslateX = useTransform(smoothX, [-0.5, 0.5], [-10, 10]);
  const orbitTranslateY = useTransform(smoothY, [-0.5, 0.5], [-8, 8]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!stageRef.current) return;
    if (typeof window !== 'undefined' && !window.matchMedia('(pointer: fine)').matches) {
      return;
    }
    const rect = stageRef.current.getBoundingClientRect();
    const normX = (e.clientX - rect.left) / rect.width - 0.5;
    const normY = (e.clientY - rect.top) / rect.height - 0.5;
    mouseX.set(normX);
    mouseY.set(normY);
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  // SVG Bézier connectors in a 1200x520 coordinate space (mirrored automatically for RTL)
  const curves: ConnectorCurve[] = [
    {
      id: 'top-left',
      d: isRtl
        ? 'M 980 115 C 830 115, 760 220, 600 250'
        : 'M 220 115 C 370 115, 440 220, 600 250',
      delay: 0.2,
      pulseDuration: 3.2,
    },
    {
      id: 'bottom-left',
      d: isRtl
        ? 'M 980 405 C 830 405, 760 295, 600 265'
        : 'M 220 405 C 370 405, 440 295, 600 265',
      delay: 0.4,
      pulseDuration: 3.8,
    },
    {
      id: 'top-right',
      d: isRtl
        ? 'M 220 115 C 370 115, 440 220, 600 250'
        : 'M 980 115 C 830 115, 760 220, 600 250',
      delay: 0.3,
      pulseDuration: 3.5,
      reversePulse: true,
    },
    {
      id: 'bottom-right',
      d: isRtl
        ? 'M 220 405 C 370 405, 440 295, 600 265'
        : 'M 980 405 C 830 405, 760 295, 600 265',
      delay: 0.5,
      pulseDuration: 4.0,
      reversePulse: true,
    },
  ];

  return (
    <div
      ref={stageRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative mt-12 w-full max-w-7xl mx-auto"
      style={{ perspective: '1200px' }}
    >
      {/* Desktop SVG Bézier Connectors Layer */}
      <svg
        viewBox="0 0 1200 520"
        preserveAspectRatio="none"
        className="hidden lg:block absolute inset-0 w-full h-full pointer-events-none z-0"
        aria-hidden="true"
      >
        {curves.map((curve) => (
          <g key={curve.id}>
            {/* Base thin architectural connector */}
            <motion.path
              d={curve.d}
              fill="none"
              className="stroke-slate-300 dark:stroke-slate-700"
              strokeWidth="1.2"
              initial={{ pathLength: 0, opacity: 0 }}
              animate={{ pathLength: 1, opacity: 0.85 }}
              transition={{
                pathLength: { duration: 1.3, delay: curve.delay, ease: 'easeInOut' },
                opacity: { duration: 0.5, delay: curve.delay },
              }}
            />

            {/* Traveling emerald light pulse along the same curve */}
            <motion.path
              d={curve.d}
              fill="none"
              stroke="#10B981"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeDasharray="16 180"
              initial={{ strokeDashoffset: 0, opacity: 0 }}
              animate={{
                strokeDashoffset: curve.reversePulse ? [0, -196] : [0, -196],
                opacity: [0, 0.9, 0.9, 0],
              }}
              transition={{
                strokeDashoffset: {
                  duration: curve.pulseDuration,
                  repeat: Infinity,
                  ease: 'linear',
                },
                opacity: {
                  duration: curve.pulseDuration,
                  repeat: Infinity,
                  ease: 'easeInOut',
                },
              }}
            />
          </g>
        ))}
      </svg>

      {/* Desktop 3D Orbital Floating Cards */}
      <motion.div
        style={{ x: orbitTranslateX, y: orbitTranslateY, willChange: 'transform' }}
        className="hidden lg:block absolute inset-0 pointer-events-none z-20"
      >
        {ORBIT_CARDS.map((card) => {
          const Icon = card.icon;
          // Mirror left/right side & 3D angles when in RTL
          const effectiveSide = isRtl
            ? card.side === 'left'
              ? 'right'
              : 'left'
            : card.side;
          const rotateY = isRtl ? -card.restRotateY : card.restRotateY;
          const skewY = isRtl ? -card.restSkewY : card.restSkewY;

          const positionClasses =
            effectiveSide === 'left'
              ? card.vertical === 'top'
                ? 'left-0 xl:left-2 top-8'
                : 'left-0 xl:left-2 bottom-8'
              : card.vertical === 'top'
              ? 'right-0 xl:right-2 top-8'
              : 'right-0 xl:right-2 bottom-8';

          return (
            <div
              key={card.id}
              className={`absolute ${positionClasses} w-[235px] xl:w-[255px] pointer-events-auto`}
              style={{ perspective: '900px' }}
            >
              {/* Continuous organic levitation wrapper */}
              <motion.div
                animate={{ y: [-8, 8, -8] }}
                transition={{
                  duration: card.floatDuration,
                  delay: card.floatDelay,
                  repeat: Infinity,
                  ease: 'easeInOut',
                }}
                style={{ willChange: 'transform' }}
              >
                {/* 3D Spatial Glass Card */}
                <motion.div
                  initial={{
                    opacity: 0,
                    scale: 0.9,
                    rotateY,
                    skewY,
                    z: 20,
                  }}
                  animate={{
                    opacity: 1,
                    scale: 1,
                    rotateY,
                    skewY,
                    z: 20,
                  }}
                  whileHover={{
                    rotateY: 0,
                    skewY: 0,
                    scale: 1.05,
                    z: 40,
                    transition: { type: 'spring', stiffness: 280, damping: 22 },
                  }}
                  transition={{
                    duration: 0.7,
                    delay: 0.25 + card.floatDelay * 0.4,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  style={{
                    transformStyle: 'preserve-3d',
                    willChange: 'transform',
                  }}
                  className="p-4 rounded-2xl backdrop-blur-xl bg-white/85 dark:bg-slate-900/75 border border-slate-200/90 dark:border-emerald-500/20 hover:border-emerald-500 dark:hover:border-emerald-400 shadow-2xl shadow-slate-900/10 dark:shadow-emerald-950/40 hover:shadow-emerald-500/20 transition-colors duration-300 cursor-default"
                >
                  <div className="flex items-start gap-3">
                    <div
                      className={`p-2.5 rounded-xl border shrink-0 ${card.iconBg}`}
                    >
                      <Icon className="w-5 h-5" />
                    </div>
                    <div className="min-w-0">
                      <h3 className="text-xs font-extrabold text-slate-900 dark:text-white tracking-tight truncate">
                        {card.title[locale] || card.title.fr}
                      </h3>
                      <div className="mt-1.5 inline-flex items-center gap-1.5">
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse shrink-0" />
                        <span className="text-[11px] font-semibold text-emerald-700 dark:text-emerald-400 leading-tight">
                          {card.status[locale] || card.status.fr}
                        </span>
                      </div>
                    </div>
                  </div>
                </motion.div>
              </motion.div>
            </div>
          );
        })}
      </motion.div>

      {/* Central Technological Core / Interactive Dashboard Mockup */}
      <motion.div
        style={{
          rotateX: centerRotateX,
          rotateY: centerRotateY,
          transformStyle: 'preserve-3d',
          willChange: 'transform',
        }}
        initial={{ opacity: 0, y: 28, scale: 0.97 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-10 w-full lg:w-[62%] xl:w-[680px] mx-auto"
      >
        {children}
      </motion.div>

      {/* Mobile & Tablet (< 1024px) Responsive Grid Fallback (no 3D overflow) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-6 lg:hidden">
        {ORBIT_CARDS.map((card, idx) => {
          const Icon = card.icon;
          return (
            <motion.div
              key={card.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.45, delay: idx * 0.08 }}
              className="p-4 rounded-2xl backdrop-blur-xl bg-white/85 dark:bg-slate-900/75 border border-slate-200/80 dark:border-emerald-500/20 shadow-lg flex items-center gap-3"
            >
              <div className={`p-2.5 rounded-xl border shrink-0 ${card.iconBg}`}>
                <Icon className="w-5 h-5" />
              </div>
              <div className="min-w-0">
                <h3 className="text-xs font-extrabold text-slate-900 dark:text-white truncate">
                  {card.title[locale] || card.title.fr}
                </h3>
                <div className="mt-1 inline-flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse shrink-0" />
                  <span className="text-[11px] font-semibold text-emerald-700 dark:text-emerald-400">
                    {card.status[locale] || card.status.fr}
                  </span>
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
