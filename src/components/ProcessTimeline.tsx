'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { useLocale } from '@/context/LocaleContext';
import { Locale } from '@/types';
import {
  Compass,
  FileSearch,
  Network,
  Palette,
  Code2,
  ShieldCheck,
  Rocket,
  Headphones,
  Sparkles,
} from 'lucide-react';

interface ProcessStep {
  num: string;
  icon: React.ComponentType<{ className?: string }>;
  title: Record<Locale, string>;
  desc: Record<Locale, string>;
  deliverable: Record<Locale, string>;
}

const PROCESS_STEPS: ProcessStep[] = [
  {
    num: '01',
    icon: Compass,
    title: {
      fr: 'Découverte & Immersion',
      ar: 'الاستكشاف وفهم الاحتياج',
      en: 'Discovery & Immersion',
      es: 'Descubrimiento e Inmersión',
    },
    desc: {
      fr: 'Écoute approfondie de vos enjeux métier, de vos goulots d’étranglement et de vos objectifs de croissance.',
      ar: 'جلسة معمقة لفهم تحديات شركتكم وأهدافكم التجارية والتشغيلية.',
      en: 'Deep dive into your business objectives, operational bottlenecks, and target ROI.',
      es: 'Análisis profundo de tus objetivos de negocio, cuellos de botella y metas.',
    },
    deliverable: {
      fr: 'Note de cadrage',
      ar: 'مذكرة تأطير المشروع',
      en: 'Scoping Brief',
      es: 'Documento de Alcance',
    },
  },
  {
    num: '02',
    icon: FileSearch,
    title: {
      fr: 'Analyse & Cahier des Charges',
      ar: 'التحليل ودفتر التحملات',
      en: 'Analysis & Specifications',
      es: 'Análisis y Especificaciones',
    },
    desc: {
      fr: 'Cartographie précise des flux de données, des rôles utilisateurs et chiffrage transparent par jalons.',
      ar: 'رسم خريطة تدفق البيانات وصلاحيات المستخدمين مع جدولة زمنية ومالية واضحة.',
      en: 'Mapping user journeys, data flows, and transparent milestone-based roadmap.',
      es: 'Mapeo de flujos de datos, roles de usuario y cronograma transparente.',
    },
    deliverable: {
      fr: 'Spécifications fonctionnelles',
      ar: 'دفتر الشروط الوظيفي',
      en: 'Functional Specs',
      es: 'Pliego Técnico',
    },
  },
  {
    num: '03',
    icon: Network,
    title: {
      fr: 'Architecture Système & IA',
      ar: 'المعمارية التقنية وهيكلة البيانات',
      en: 'System & AI Architecture',
      es: 'Arquitectura de Sistema e IA',
    },
    desc: {
      fr: 'Modélisation des bases de données, schémas de sécurité, APIs et workflows d’automatisation n8n.',
      ar: 'تصميم قواعد البيانات، معايير الأمان، والربط البرمجي مع مسارات الأتمتة.',
      en: 'Database schema design, security rules modeling, API contracts, and n8n pipelines.',
      es: 'Modelado de bases de datos, reglas de seguridad, APIs y flujos n8n.',
    },
    deliverable: {
      fr: 'Schéma d’architecture',
      ar: 'المخطط المعماري للنظام',
      en: 'Architecture Blueprint',
      es: 'Plano Arquitectónico',
    },
  },
  {
    num: '04',
    icon: Palette,
    title: {
      fr: 'Design UI/UX & Prototypage',
      ar: 'تصميم الواجهات وتجربة المستخدم',
      en: 'UI/UX Design & Prototyping',
      es: 'Diseño UI/UX y Prototipado',
    },
    desc: {
      fr: 'Création de maquettes interactives Figma modernes, ergonomiques et validées avant la première ligne de code.',
      ar: 'تصميم واجهات تفاعلية على Figma لاعتماد تجربة الاستخدام قبل بدء البرمجة.',
      en: 'High-fidelity interactive Figma prototypes validated with your team before coding.',
      es: 'Prototipos interactivos en Figma validados antes de iniciar el desarrollo.',
    },
    deliverable: {
      fr: 'Maquette Figma interactive',
      ar: 'نموذج Figma تفاعلي',
      en: 'Interactive Figma UI',
      es: 'Prototipo Figma',
    },
  },
  {
    num: '05',
    icon: Code2,
    title: {
      fr: 'Développement Agile',
      ar: 'البرمجة والتطوير المرن',
      en: 'Agile Engineering Sprints',
      es: 'Desarrollo Ágil por Sprints',
    },
    desc: {
      fr: 'Codage propre et typé (Next.js, TypeScript, Python, Mobile) avec démonstrations hebdomadaires sur serveur de pré-production.',
      ar: 'برمجة احترافية مع عروض أسبوعية حية لمتابعة تقدم الإنجاز خطوة بخطوة.',
      en: 'Clean, strictly-typed code with weekly live staging demos and continuous feedback.',
      es: 'Código limpio y tipado con demostraciones semanales en entorno de pruebas.',
    },
    deliverable: {
      fr: 'Sprints & Accès Staging',
      ar: 'نسخ تجريبية أسبوعية',
      en: 'Live Staging Builds',
      es: 'Entorno Staging',
    },
  },
  {
    num: '06',
    icon: ShieldCheck,
    title: {
      fr: 'Tests, QA & Sécurité',
      ar: 'اختبارات الجودة والأمان',
      en: 'QA Testing & Security Audit',
      es: 'Pruebas QA y Seguridad',
    },
    desc: {
      fr: 'Tests de charge, validation multi-supports (mobile/tablette/RTL), audit de sécurité OWASP et conformité CNDP.',
      ar: 'اختبار السرعة والأداء على كافة الأجهزة، وفحص الثغرات الأمنية ومطابقة CNDP.',
      en: 'Load testing, cross-device & RTL validation, OWASP security checks, and CNDP compliance.',
      es: 'Pruebas de carga, validación multidispositivo, auditoría OWASP y privacidad.',
    },
    deliverable: {
      fr: 'PV de recette & Audit',
      ar: 'تقرير الفحص والجودة',
      en: 'QA & Security Sign-off',
      es: 'Certificado QA',
    },
  },
  {
    num: '07',
    icon: Rocket,
    title: {
      fr: 'Déploiement & Formation',
      ar: 'الإطلاق وتدريب الفريق',
      en: 'Production Launch & Training',
      es: 'Despliegue y Formación',
    },
    desc: {
      fr: 'Mise en production sans coupure (Zero-Downtime), configuration Cloud/SSL et formation pratique de vos équipes.',
      ar: 'نشر النظام على الخوادم الرسمية مع دورة تدريبية عملية لتمكين فريقكم من الإدارة.',
      en: 'Zero-downtime cloud deployment, SSL/DNS hardening, and hands-on staff training.',
      es: 'Puesta en producción sin cortes, configuración Cloud y capacitación de equipos.',
    },
    deliverable: {
      fr: 'Mise en ligne & Guide',
      ar: 'إطلاق رسمي ودليل استخدام',
      en: 'Go-Live & Playbook',
      es: 'Lanzamiento Oficial',
    },
  },
  {
    num: '08',
    icon: Headphones,
    title: {
      fr: 'Support 24/7 & Évolution',
      ar: 'دعم ومراقبة مستمرة 24/7',
      en: '24/7 SLA Support & Scaling',
      es: 'Soporte 24/7 y Evolución',
    },
    desc: {
      fr: 'Supervision continue des serveurs, sauvegardes automatiques, maintenance évolutive et hotline WhatsApp dédiée.',
      ar: 'مراقبة الخوادم 24/7، نسخ احتياطي يومي، تحديثات دورية وخط دعم مباشر عبر واتساب.',
      en: 'Continuous server telemetry, automated daily backups, and priority WhatsApp engineering support.',
      es: 'Monitorización 24/7, copias de seguridad diarias y soporte directo por WhatsApp.',
    },
    deliverable: {
      fr: 'Garantie & SLA 99.9%',
      ar: 'ضمان واستقرار 99.9%',
      en: '99.9% SLA Guarantee',
      es: 'Garantía SLA 99.9%',
    },
  },
];

const TIMELINE_COPY: Record<
  Locale,
  {
    badge: string;
    title: string;
    subtitle: string;
    deliverableLabel: string;
  }
> = {
  fr: {
    badge: 'Notre Méthodologie d’Ingénierie',
    title: 'Un Processus en 8 Étapes, Zéro Improvisation',
    subtitle:
      'De la première consultation stratégique jusqu’au déploiement Cloud et au support 24/7, chaque jalon est documenté, testé et garanti.',
    deliverableLabel: 'Livrable :',
  },
  ar: {
    badge: 'منهجية العمل الهندسية',
    title: '8 مراحل دقيقة من الفكرة إلى الإطلاق والدعم 24/7',
    subtitle:
      'منذ الاستشارة الأولى وحتى النشر السحابي والمواكبة المستمرة، كل مرحلة موثقة ومضمونة تعاقدياً.',
    deliverableLabel: 'المخرجات :',
  },
  en: {
    badge: 'Our Engineering Methodology',
    title: 'An 8-Stage Execution Framework, Zero Guesswork',
    subtitle:
      'From initial discovery to cloud deployment and 24/7 monitoring, every milestone is documented, tested, and contractually guaranteed.',
    deliverableLabel: 'Deliverable:',
  },
  es: {
    badge: 'Nuestra Metodología de Ingeniería',
    title: 'Un Proceso en 8 Etapas, Cero Improvisación',
    subtitle:
      'Desde la consulta inicial hasta el despliegue Cloud y soporte 24/7, cada hito está documentado y garantizado.',
    deliverableLabel: 'Entregable:',
  },
};

export default function ProcessTimeline() {
  const { locale, dir } = useLocale();
  const copy = TIMELINE_COPY[locale] || TIMELINE_COPY.fr;

  return (
    <section
      id="process"
      className="py-24 relative overflow-hidden bg-slate-50 dark:bg-[#0B0F17] border-t border-slate-200 dark:border-slate-800/80 transition-colors duration-300"
      dir={dir}
    >
      {/* Ambient Emerald Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[350px] bg-emerald-500/10 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-700 dark:text-emerald-400 text-xs font-bold uppercase tracking-wider mb-4">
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

        {/* 8-Step Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {PROCESS_STEPS.map((step, index) => {
            const Icon = step.icon;
            return (
              <motion.div
                key={step.num}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{
                  duration: 0.5,
                  delay: (index % 4) * 0.08,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="group relative p-6 rounded-3xl bg-white/90 dark:bg-slate-900/65 border border-slate-200/90 dark:border-slate-800 hover:border-emerald-500/50 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-5">
                    <div className="p-3 rounded-2xl bg-emerald-500/10 border border-emerald-500/25 text-emerald-600 dark:text-emerald-400 group-hover:bg-emerald-500 group-hover:text-slate-950 transition-colors">
                      <Icon className="w-5 h-5" />
                    </div>
                    <span className="font-mono text-2xl font-black text-emerald-600/30 dark:text-emerald-400/25 group-hover:text-emerald-500 transition-colors">
                      {step.num}
                    </span>
                  </div>

                  <h3 className="text-base font-extrabold text-slate-900 dark:text-white group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition-colors">
                    {step.title[locale] || step.title.fr}
                  </h3>

                  <p className="text-xs text-slate-600 dark:text-slate-400 mt-2.5 leading-relaxed">
                    {step.desc[locale] || step.desc.fr}
                  </p>
                </div>

                <div className="mt-6 pt-3.5 border-t border-slate-200/80 dark:border-slate-800/80 flex items-center justify-between text-[11px]">
                  <span className="text-slate-400 font-semibold">
                    {copy.deliverableLabel}
                  </span>
                  <span className="font-bold text-emerald-700 dark:text-emerald-400">
                    {step.deliverable[locale] || step.deliverable.fr}
                  </span>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
