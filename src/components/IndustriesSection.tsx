'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useLocale } from '@/context/LocaleContext';
import { Locale } from '@/types';
import {
  ShoppingBag,
  Stethoscope,
  Building2,
  Truck,
  UtensilsCrossed,
  GraduationCap,
  Factory,
  CheckCircle2,
  Sparkles,
  Calendar,
  ArrowRight,
} from 'lucide-react';

interface IndustryItem {
  id: string;
  icon: React.ComponentType<{ className?: string }>;
  defaultServiceId: string;
  name: Record<Locale, string>;
  headline: Record<Locale, string>;
  metric: Record<Locale, string>;
  useCases: Record<Locale, string[]>;
}

const INDUSTRIES: IndustryItem[] = [
  {
    id: 'ecommerce-retail',
    icon: ShoppingBag,
    defaultServiceId: 'ecommerce-showcase-cro',
    name: {
      fr: 'E-commerce & Retail',
      ar: 'التجارة الإلكترونية والتجزئة',
      en: 'E-Commerce & Retail',
      es: 'E-Commerce y Retail',
    },
    headline: {
      fr: 'Maximisez vos confirmations COD et synchronisez vos stocks magasins & web en temps réel.',
      ar: 'ضاعف نسبة تأكيد طلبيات الدفع عند الاستلام واربِط مخزون المحلات والمتجر الإلكتروني مباشرة.',
      en: 'Maximize COD confirmation rates and synchronize physical retail & online inventory live.',
      es: 'Maximiza confirmaciones COD y sincroniza el stock de tiendas físicas y online.',
    },
    metric: {
      fr: '+42% de commandes confirmées via Bot IA WhatsApp',
      ar: '+42% ارتفاع في نسبة تأكيد الطلبيات عبر واتساب',
      en: '+42% confirmed orders via WhatsApp AI Bot',
      es: '+42% de pedidos confirmados por Bot IA WhatsApp',
    },
    useCases: {
      fr: [
        'Confirmation automatique des commandes COD par Agent IA WhatsApp en Darija/FR/AR',
        'Intégration API directe avec les sociétés de livraison et génération d’étiquettes',
        'Caisse tactile POS connectée au stock central et à la boutique en ligne',
        'Tracking Server-Side Meta CAPI & TikTok Pixel pour optimiser le ROAS',
      ],
      ar: [
        'تأكيد تلقائي لطلبيات الدفع عند الاستلام عبر بوت واتساب بالدارجة والعربية',
        'ربط مباشر مع شركات التوصيل وتوليد بوليصات الشحن آلياً',
        'نظام كاشير POS متصل بالمخزون المركزي والمتجر الإلكتروني',
        'تتبع دقيق للحملات الإعلانية عبر Meta CAPI و TikTok Pixel',
      ],
      en: [
        'Automated COD order confirmation via WhatsApp AI in Darija, Arabic, and French',
        'Direct API integration with courier services and automated waybill printing',
        'Touchscreen POS synced live with central warehouse and online store',
        'Server-side Meta CAPI & TikTok Pixel tracking for optimal ROAS',
      ],
      es: [
        'Confirmación automática de pedidos COD por WhatsApp con IA',
        'Integración API directa con empresas de mensajería y etiquetas',
        'TPV táctil sincronizado con almacén central y tienda online',
        'Tracking Server-Side Meta CAPI y TikTok Pixel para mejorar el ROAS',
      ],
    },
  },
  {
    id: 'health-clinics',
    icon: Stethoscope,
    defaultServiceId: 'ai-agents-whatsapp',
    name: {
      fr: 'Santé & Cliniques',
      ar: 'الصحة والعيادات الطبية',
      en: 'Healthcare & Clinics',
      es: 'Salud y Clínicas',
    },
    headline: {
      fr: 'Automatisez la prise de rendez-vous patients 24/7 et la gestion des dossiers médicaux.',
      ar: 'أتمتة حجز مواعيد المرضى 24/7 وإدارة الملفات الطبية والفواتير بكل سرية.',
      en: 'Automate 24/7 patient appointment booking and secure medical record management.',
      es: 'Automatiza la agenda de citas médicas 24/7 y la gestión de historiales clínicos.',
    },
    metric: {
      fr: '-70% de rendez-vous manqués grâce aux rappels WhatsApp',
      ar: '-70% تقليص للمواعيد الفائتة بفضل تذكيرات واتساب',
      en: '-70% no-shows via automated WhatsApp reminders',
      es: '-70% de ausencias gracias a recordatorios por WhatsApp',
    },
    useCases: {
      fr: [
        'Prise de rendez-vous en ligne et sur WhatsApp 24/7 avec rappels automatiques',
        'Dossier patient informatisé (DPI), ordonnances PDF et historique des soins',
        'Facturation clinique, gestion des mutuelles/assurances et caisse journalière',
        'Hébergement sécurisé conforme aux normes de protection des données CNDP',
      ],
      ar: [
        'حجز المواعيد عبر الموقع وواتساب 24/7 مع رسائل تذكير تلقائية للمرضى',
        'ملف طبي رقمي شامل، وصفات طبية PDF وسجل الزيارات',
        'فوترة العيادة، إدارة التأمينات الصحية وصندوق المحاسبة اليومي',
        'حماية وتشفير البيانات وفق معايير اللجنة الوطنية CNDP',
      ],
      en: [
        '24/7 web and WhatsApp patient booking with automated reminder workflows',
        'Digital patient records, PDF prescriptions, and treatment history',
        'Clinic billing, insurance claims tracking, and daily treasury management',
        'Encrypted hosting compliant with CNDP & healthcare privacy standards',
      ],
      es: [
        'Reserva de citas web y WhatsApp 24/7 con recordatorios automáticos',
        'Historial clínico digital, recetas en PDF y seguimiento de pacientes',
        'Facturación médica, gestión de seguros y cierre de caja diario',
        'Alojamiento cifrado cumpliendo normativas de privacidad de datos',
      ],
    },
  },
  {
    id: 'btp-realestate',
    icon: Building2,
    defaultServiceId: 'bespoke-software',
    name: {
      fr: 'BTP & Immobilier',
      ar: 'العقارات والبناء والأشغال',
      en: 'Real Estate & Construction',
      es: 'Inmobiliaria y Construcción',
    },
    headline: {
      fr: 'Pilotez vos chantiers, vos coûts matériaux et la commercialisation de vos programmes.',
      ar: 'تحكم في ميزانيات الأوراش، وتتبع المبيعات العقارية وتأهيل المشترين آلياً.',
      en: 'Control construction site budgets, material procurement, and property lead funnels.',
      es: 'Controla presupuestos de obra, compras de materiales y ventas inmobiliarias.',
    },
    metric: {
      fr: 'Qualification instantanée des acheteurs immobiliers 24/7',
      ar: 'تأهيل فوري للمشترين والمستثمرين العقاريين 24/7',
      en: 'Instant 24/7 qualification of property buyers',
      es: 'Cualificación instantánea de compradores inmobiliarios 24/7',
    },
    useCases: {
      fr: [
        'CRM Promotion Immobilière : suivi des lots, réservations, échéanciers et compromis',
        'Agent IA WhatsApp envoyant brochures PDF, plans 3D et tarifs aux prospects',
        'ERP BTP : suivi des décomptes chantiers, bons de commande fournisseurs et engins',
        'Site vitrine 3D interactif de présentation de résidences et projets',
      ],
      ar: [
        'نظام CRM عقاري: تتبع الشقق والوحدات، الحجوزات، وجداول الدفعات',
        'وكيل ذكي يرسل الكتيبات PDF والتصاميم والأسعار للمهتمين عبر واتساب',
        'نظام ERP للأوراش: متابعة النفقات، طلبات الموردين وحركة الآليات',
        'موقع تفاعلي لعرض المشاريع العقارية والإقامات السكنية',
      ],
      en: [
        'Real Estate CRM: unit availability, reservations, payment schedules, and contracts',
        'WhatsApp AI agent sending PDF brochures, floor plans, and pricing automatically',
        'Construction ERP: site cost tracking, supplier purchase orders, and equipment logs',
        'High-impact interactive showcase websites for residential developments',
      ],
      es: [
        'CRM Inmobiliario: control de unidades, reservas, pagos y contratos',
        'Agente IA en WhatsApp que envía catálogos PDF y planos al instante',
        'ERP Construcción: control de costes de obra, proveedores y maquinaria',
        'Webs interactivas de alto impacto para promociones inmobiliarias',
      ],
    },
  },
  {
    id: 'logistics-delivery',
    icon: Truck,
    defaultServiceId: 'mobile-apps-ios-android',
    name: {
      fr: 'Logistique & Livraison',
      ar: 'اللوجستيك وشركات التوصيل',
      en: 'Logistics & Delivery',
      es: 'Logística y Entregas',
    },
    headline: {
      fr: 'Digitalisez votre flotte de livreurs, le suivi des colis et le retour de fonds COD.',
      ar: 'رقمنة أسطول الموزعين، تتبع الطرود بالباركود وتصفية حسابات التحصيل النقدي.',
      en: 'Digitize your courier fleet, barcode parcel tracking, and COD cash reconciliation.',
      es: 'Digitaliza tu flota de repartidores, trazabilidad de paquetes y liquidación COD.',
    },
    metric: {
      fr: 'Traçabilité 100% temps réel du ramassage à la livraison',
      ar: 'تتبع لحظي 100% من الاستلام إلى التسليم والتحصيل',
      en: '100% real-time parcel & cash-on-delivery traceability',
      es: 'Trazabilidad 100% en tiempo real desde recogida hasta entrega',
    },
    useCases: {
      fr: [
        'Plateforme WMS/TMS complète : portail e-commerçants, ramassage, tri et dispatch',
        'Application mobile Livreur (iOS/Android) avec scan code-barres et preuve de livraison',
        'Automatisation de la facturation et du reversement des fonds COD aux marchands',
        'Notifications WhatsApp automatiques aux destinataires avec lien de suivi live',
      ],
      ar: [
        'منصة متكاملة لشركات التوصيل: بوابة التجار، الاستلام، الفرز والتوزيع',
        'تطبيق جوال للموزعين مع مسح الباركود وتأكيد التسليم الفوري',
        'أتمتة الفوترة وتحويل مبالغ الدفع عند الاستلام للتجار بدقة',
        'إشعارات واتساب تلقائية للمستلمين مع رابط تتبع الشحنة',
      ],
      en: [
        'End-to-end courier platform: merchant portal, pickup, hub sorting, and dispatch',
        'Driver mobile app (iOS/Android) with barcode scanning and proof of delivery',
        'Automated COD cash reconciliation and merchant payout invoicing',
        'Automated WhatsApp delivery notifications with live tracking links',
      ],
      es: [
        'Plataforma logística integral: portal de comercios, recogida y reparto',
        'App móvil para repartidores con escaneo de barras y prueba de entrega',
        'Liquidación automática de cobros COD y facturación a comercios',
        'Notificaciones WhatsApp automáticas al destinatario con seguimiento',
      ],
    },
  },
  {
    id: 'hospitality-food',
    icon: UtensilsCrossed,
    defaultServiceId: 'bespoke-software',
    name: {
      fr: 'Hôtellerie & Restauration',
      ar: 'الفنادق والمطاعم والضيافة',
      en: 'Hospitality & Restaurants',
      es: 'Hostelería y Restauración',
    },
    headline: {
      fr: 'Encaissement tactile rapide, commande QR à table et réservations directes sans commission.',
      ar: 'نظام كاشير سريع للمطاعم، قوائم رقمية QR وحجوزات مباشرة بدون عمولات.',
      en: 'Fast touchscreen POS, QR table ordering, and commission-free direct bookings.',
      es: 'TPV táctil ultrarrápido, pedidos QR en mesa y reservas directas sin comisiones.',
    },
    metric: {
      fr: '0% de commission sur vos commandes et réservations directes',
      ar: '0% عمولة على الحجوزات والطلبات المباشرة الخاصة بكم',
      en: '0% third-party commission on direct orders & bookings',
      es: '0% de comisión en tus pedidos y reservas directas',
    },
    useCases: {
      fr: [
        'Système POS Caisse tactile multi-points de vente, écrans cuisine (KDS) et fiches recettes',
        'Menu QR interactif, commande en ligne Click & Collect et livraison propre',
        'Moteur de réservation hôtelière directe et concierge IA WhatsApp multilingue',
        'Contrôle précis du coût matière (Food Cost), inventaires et achats fournisseurs',
      ],
      ar: [
        'نظام كاشير POS لمسي للمطاعم والمقاهي مع شاشات المطبخ وإدارة الوصفات',
        'قائمة طعام QR تفاعلية ونظام طلبات التوصيل والاستلام المباشر',
        'محرك حجز فندقي مباشر ومساعد ذكي عبر واتساب بلغات متعددة',
        'مراقبة دقيقة لتكلفة المواد الأولية (Food Cost) والمخزون والموردين',
      ],
      en: [
        'Multi-branch touchscreen POS, Kitchen Display Systems (KDS), and recipe costing',
        'Interactive QR menu, direct Click & Collect ordering, and in-house delivery',
        'Direct hotel booking engine paired with a 24/7 multilingual WhatsApp AI concierge',
        'Real-time food cost control, stock inventory, and supplier procurement',
      ],
      es: [
        'TPV táctil multisucursal, pantallas de cocina (KDS) y escandallos',
        'Menú QR interactivo, pedidos Click & Collect y reparto propio',
        'Motor de reservas directas y conserje IA en WhatsApp multilingüe',
        'Control de costes de materia prima (Food Cost) e inventario en vivo',
      ],
    },
  },
  {
    id: 'education-training',
    icon: GraduationCap,
    defaultServiceId: 'modern-web-apps',
    name: {
      fr: 'Éducation & Formation',
      ar: 'التعليم ومراكز التكوين',
      en: 'Education & E-Learning',
      es: 'Educación y Formación',
    },
    headline: {
      fr: 'Plateformes LMS e-learning, gestion des inscriptions et portails parents/étudiants.',
      ar: 'منصات تعليم عن بعد LMS، أتمتة التسجيلات وبوابات متابعة الطلبة وأولياء الأمور.',
      en: 'Custom LMS e-learning portals, enrollment automation, and student management.',
      es: 'Plataformas LMS e-learning, gestión de matrículas y portales de alumnos.',
    },
    metric: {
      fr: 'Inscriptions & paiements des frais de scolarité 100% digitalisés',
      ar: 'رقمنة 100% للتسجيلات وأداء الرسوم الدراسية والشهادات',
      en: '100% digitized enrollment, tuition billing & certification',
      es: 'Matrículas, pagos académicos y certificados 100% digitalizados',
    },
    useCases: {
      fr: [
        'Plateforme E-learning (LMS) avec vidéos protégées, quiz, certificats PDF et lives',
        'ERP Écoles & Centres : inscriptions, emplois du temps, absences, notes et bulletins',
        'Suivi des encaissements mensuels et relances automatiques des frais sur WhatsApp',
        'Application mobile dédiée aux étudiants, formateurs et parents d’élèves',
      ],
      ar: [
        'منصة تعليم إلكتروني (LMS) مع حماية الفيديوهات، اختبارات وشهادات PDF',
        'نظام إدارة المدارس والمراكز: التسجيل، الجداول، الغياب، النقط والنتائج',
        'متابعة الأقساط الشهرية وتذكير تلقائي بأداء الرسوم عبر واتساب',
        'تطبيق جوال خاص بالطلبة، الأساتذة وأولياء الأمور',
      ],
      en: [
        'Custom LMS e-learning platform with DRM video streaming, quizzes, and PDF certificates',
        'School ERP: admissions, timetables, attendance, grading, and report cards',
        'Tuition fee tracking with automated WhatsApp payment reminders',
        'Dedicated mobile app for students, instructors, and parents',
      ],
      es: [
        'Plataforma e-learning (LMS) con vídeo seguro, exámenes y certificados PDF',
        'ERP Educativo: matrículas, horarios, asistencia, calificaciones y boletines',
        'Control de mensualidades con recordatorios automáticos por WhatsApp',
        'Aplicación móvil dedicada para alumnos, profesores y familias',
      ],
    },
  },
  {
    id: 'industry-distribution',
    icon: Factory,
    defaultServiceId: 'bespoke-software',
    name: {
      fr: 'Industrie & Distribution',
      ar: 'الصناعة والتوزيع بالجملة',
      en: 'Manufacturing & Wholesale',
      es: 'Industria y Distribución',
    },
    headline: {
      fr: 'Automatisez vos commandes B2B, votre production industrielle et vos tournées commerciales.',
      ar: 'أتمتة طلبيات الجملة B2B، تتبع الإنتاج الصناعي وجولات المندوبين التجاريين.',
      en: 'Automate B2B wholesale ordering, production lines, and field sales fuerza.',
      es: 'Automatiza pedidos mayoristas B2B, producción industrial y fuerza de ventas.',
    },
    metric: {
      fr: '-65% de temps de traitement des commandes B2B et devis',
      ar: '-65% تقليص في وقت معالجة طلبيات الجملة والفوترة',
      en: '-65% processing time on B2B wholesale orders & quotes',
      es: '-65% de tiempo en procesamiento de pedidos B2B y facturación',
    },
    useCases: {
      fr: [
        'Portail B2B et application Force de Vente pour prise de commande terrain hors-ligne',
        'Gestion de production (GPAO), nomenclatures, lots, traçabilité et contrôle qualité',
        'Gestion des grilles tarifaires par client, plafonds d’encours et remises volumes',
        'Tableaux de bord décisionnels BI : marges nettes, rotation de stock et trésorerie',
      ],
      ar: [
        'بوابة B2B وتطبيق جوال للمندوبين لتسجيل الطلبيات ميدانياً حتى بدون إنترنت',
        'إدارة الإنتاج الصناعي، المواد الأولية، تتبع الدفعات ومراقبة الجودة',
        'إدارة قوائم الأسعار المخصصة لكل عميل، سقوف الائتمان والخصومات',
        'لوحات قيادة تحليلية BI لمراقبة هوامش الربح، دوران المخزون والسيولة',
      ],
      en: [
        'B2B wholesale portal & offline-capable field sales representative mobile app',
        'Manufacturing execution (MES), bill of materials, batch traceability, and QC',
        'Tiered customer pricing, credit limit enforcement, and volume discount rules',
        'Executive BI telemetry dashboards: net margins, stock turnover, and cash flow',
      ],
      es: [
        'Portal mayorista B2B y app móvil para comerciales en ruta con modo offline',
        'Control de producción industrial, lotes, trazabilidad y calidad',
        'Tarifas personalizadas por cliente, límites de crédito y descuentos',
        'Paneles analíticos BI de márgenes, rotación de stock y tesorería',
      ],
    },
  },
];

const SECTION_TEXT: Record<
  Locale,
  {
    badge: string;
    title: string;
    subtitle: string;
    useCasesTitle: string;
    bookCta: string;
    quoteCta: string;
  }
> = {
  fr: {
    badge: "Secteurs d'Expertise Métier",
    title: 'Des Solutions Pensées Pour Votre Industrie',
    subtitle:
      'Cliquez sur votre secteur pour découvrir comment Pro System Apps digitalise et automatise vos opérations critiques.',
    useCasesTitle: 'Cas d’usage déployés par PSA dans ce secteur :',
    bookCta: 'Réserver un audit gratuit (30 min)',
    quoteCta: 'Chiffrer un projet pour ce secteur',
  },
  ar: {
    badge: 'قطاعات خبرتنا الميدانية',
    title: 'حلول رقمية مصممة خصيصاً لطبيعة نشاطكم',
    subtitle:
      'اختر قطاع عملك لاكتشاف كيف تقوم برو سيستم آبس برقمنة وأتمتة عملياتكم اليومية.',
    useCasesTitle: 'الحلول التي ننفذها في هذا القطاع :',
    bookCta: 'احجز جلسة تدقيق مجانية (30 دقيقة)',
    quoteCta: 'طلب عرض سعر لهذا القطاع',
  },
  en: {
    badge: 'Industry Verticals',
    title: 'Tailored Architectures for Your Sector',
    subtitle:
      'Select your industry to explore concrete use cases deployed by Pro System Apps.',
    useCasesTitle: 'Concrete PSA deployments in this sector:',
    bookCta: 'Book a free 30-min audit',
    quoteCta: 'Request a quote for this industry',
  },
  es: {
    badge: 'Sectores de Especialización',
    title: 'Soluciones Diseñadas Para Tu Industria',
    subtitle:
      'Selecciona tu sector para descubrir los casos de uso reales implementados por Pro System Apps.',
    useCasesTitle: 'Casos de uso implementados por PSA en este sector:',
    bookCta: 'Reservar auditoría gratuita (30 min)',
    quoteCta: 'Solicitar presupuesto para este sector',
  },
};

interface IndustriesSectionProps {
  onSelectServiceForQuote?: (serviceId: string) => void;
}

export default function IndustriesSection({
  onSelectServiceForQuote,
}: IndustriesSectionProps) {
  const { locale, dir } = useLocale();
  const copy = SECTION_TEXT[locale] || SECTION_TEXT.fr;
  const [activeId, setActiveId] = useState<string>(INDUSTRIES[0].id);

  const activeIndustry =
    INDUSTRIES.find((item) => item.id === activeId) || INDUSTRIES[0];
  const ActiveIcon = activeIndustry.icon;

  const handleQuoteClick = () => {
    if (onSelectServiceForQuote) {
      onSelectServiceForQuote(activeIndustry.defaultServiceId);
    }
    const contactEl = document.getElementById('contact');
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      id="industries"
      className="py-24 relative overflow-hidden bg-white dark:bg-[#0B0F17] transition-colors duration-300"
      dir={dir}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-3xl mx-auto mb-14"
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

        {/* Interactive Sector Pills */}
        <div className="flex flex-wrap items-center justify-center gap-2.5 mb-10">
          {INDUSTRIES.map((ind) => {
            const Icon = ind.icon;
            const isSelected = ind.id === activeId;
            return (
              <button
                key={ind.id}
                type="button"
                onClick={() => setActiveId(ind.id)}
                className={`inline-flex items-center gap-2.5 px-4 py-3 rounded-2xl border text-xs sm:text-sm font-bold transition-all duration-200 ${
                  isSelected
                    ? 'bg-gradient-to-r from-[#0D9488] to-emerald-500 text-slate-950 border-emerald-500 shadow-lg shadow-emerald-500/25 scale-[1.03]'
                    : 'bg-slate-50 dark:bg-slate-900/70 border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 hover:border-emerald-500/40'
                }`}
              >
                <Icon className="w-4 h-4 shrink-0" />
                <span>{ind.name[locale] || ind.name.fr}</span>
              </button>
            );
          })}
        </div>

        {/* Selected Industry Spotlight Card */}
        <motion.div
          key={activeIndustry.id}
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
          className="rounded-3xl backdrop-blur-xl bg-slate-50/90 dark:bg-slate-900/70 border border-slate-200 dark:border-slate-800 shadow-2xl p-6 sm:p-8 lg:p-10"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            {/* Left Info */}
            <div className="lg:col-span-5 space-y-5">
              <div className="inline-flex items-center gap-3">
                <div className="p-3.5 rounded-2xl bg-emerald-500/15 border border-emerald-500/30 text-emerald-600 dark:text-emerald-400">
                  <ActiveIcon className="w-7 h-7" />
                </div>
                <div>
                  <span className="text-[11px] font-bold uppercase tracking-wider text-emerald-700 dark:text-emerald-400 block">
                    Pro System Apps • Vertical
                  </span>
                  <h3 className="text-xl sm:text-2xl font-black text-slate-900 dark:text-white">
                    {activeIndustry.name[locale] || activeIndustry.name.fr}
                  </h3>
                </div>
              </div>

              <p className="text-sm sm:text-base text-slate-700 dark:text-slate-200 font-medium leading-relaxed">
                {activeIndustry.headline[locale] || activeIndustry.headline.fr}
              </p>

              {/* Impact Metric Badge */}
              <div className="p-4 rounded-2xl bg-emerald-500/10 border border-emerald-500/25 text-xs sm:text-sm font-extrabold text-emerald-800 dark:text-emerald-300 flex items-center gap-2.5">
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-ping shrink-0" />
                <span>
                  {activeIndustry.metric[locale] || activeIndustry.metric.fr}
                </span>
              </div>

              {/* CTAs */}
              <div className="flex flex-col sm:flex-row gap-3 pt-2">
                <a
                  href="#booking"
                  className="inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl bg-gradient-to-r from-[#0D9488] to-emerald-500 hover:brightness-110 text-slate-950 font-black text-xs uppercase tracking-wider shadow-lg shadow-emerald-500/20 transition-all"
                >
                  <Calendar className="w-4 h-4" />
                  <span>{copy.bookCta}</span>
                </a>

                <button
                  type="button"
                  onClick={handleQuoteClick}
                  className="inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-200 hover:border-emerald-500 text-xs font-bold transition-colors"
                >
                  <span>{copy.quoteCta}</span>
                  <ArrowRight className="w-3.5 h-3.5 rtl:rotate-180" />
                </button>
              </div>
            </div>

            {/* Right Use Cases List */}
            <div className="lg:col-span-7 p-6 sm:p-7 rounded-2xl bg-white dark:bg-slate-950/70 border border-slate-200 dark:border-slate-800/90 space-y-4">
              <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                {copy.useCasesTitle}
              </h4>

              <div className="grid grid-cols-1 gap-3.5">
                {(
                  activeIndustry.useCases[locale] || activeIndustry.useCases.fr
                ).map((uc, idx) => (
                  <div
                    key={idx}
                    className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-900/70 border border-slate-200/80 dark:border-slate-800 flex items-start gap-3"
                  >
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
                    <span className="text-xs sm:text-sm font-medium text-slate-800 dark:text-slate-200 leading-snug">
                      {uc}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
