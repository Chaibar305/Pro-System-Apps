import { ServiceItem } from '@/types';

export const SERVICES: ServiceItem[] = [
  // 01. Développement Web Sur-Mesure
  {
    id: 'modern-web-apps',
    pole: 'web-mobile',
    iconName: 'Globe',
    featured: true,
    badge: {
      fr: '01 • Ultra Rapide',
      ar: '01 • سرعة فائقة',
      en: '01 • Sub-Second',
      es: '01 • Ultra Rápido',
    },
    title: {
      fr: 'Développement Web Sur-Mesure (Next.js, React, SaaS)',
      ar: 'تطوير المواقع وتطبيقات الويب المخصصة (Next.js / SaaS)',
      en: 'Custom Web Development (Next.js, React, SaaS)',
      es: 'Desarrollo Web a Medida (Next.js, React, SaaS)',
    },
    shortDesc: {
      fr: 'Sites institutionnels et applications web haute performance taillés pour la vitesse, le SEO et la conversion B2B/B2C.',
      ar: 'منصات ويب احترافية فائقة السرعة مصممة لتصدر محركات البحث ومضاعفة معدلات التحويل.',
      en: 'Enterprise web platforms and SaaS portals engineered for sub-second load times, SEO authority, and conversion.',
      es: 'Plataformas web corporativas y portales SaaS diseñados para máxima velocidad, SEO y conversión.',
    },
    fullDesc: {
      fr: 'Conception d’architectures web modernes avec Next.js 14+ App Router, TypeScript, Tailwind CSS et Supabase/PostgreSQL.',
      ar: 'بناء منصات البرمجيات كخدمة (SaaS) وبوابات العملاء التفاعلية بأحدث معايير الهندسة البرمجية.',
      en: 'Crafting custom SaaS platforms, client portals, and corporate web ecosystems with Next.js App Router and TypeScript.',
      es: 'Desarrollo de plataformas SaaS, portales de clientes y sitios corporativos con Next.js App Router y TypeScript.',
    },
    features: {
      fr: [
        'Architecture Next.js 14+ SSR / SSG avec score Lighthouse 99/100',
        'Design UI/UX Glassmorphism sur-mesure & responsive',
        'Multilingue (FR / AR RTL / EN / ES) & multi-devises',
        'Tableau de bord d’administration intuitif & sécurisé',
      ],
      ar: [
        'بنية Next.js 14+ متطورة مع أداء 99/100 على Google Lighthouse',
        'تصميم واجهات عصري متجاوب مع كافة الشاشات',
        'دعم تام لتعدد اللغات (العربية RTL / الفرنسية / الإنجليزية)',
        'لوحة تحكم إدارية شاملة ومحمية بالكامل',
      ],
      en: [
        'Next.js 14+ SSR/SSG architecture with 99/100 Lighthouse score',
        'Bespoke responsive UI/UX design system',
        'Multilingual (FR / AR RTL / EN / ES) & multi-currency ready',
        'Secure, intuitive admin back-office console',
      ],
      es: [
        'Arquitectura Next.js 14+ SSR/SSG con 99/100 en Lighthouse',
        'Diseño UI/UX a medida totalmente adaptable',
        'Soporte multilingüe (FR / AR RTL / EN / ES) y multimoneda',
        'Panel de administración intuitivo y blindado',
      ],
    },
    basePriceMAD: 8500,
    pricingType: 'starting_at',
  },

  // 02. Applications Mobiles (iOS & Android)
  {
    id: 'mobile-apps-ios-android',
    pole: 'web-mobile',
    iconName: 'Smartphone',
    featured: true,
    badge: {
      fr: '02 • iOS & Android',
      ar: '02 • iOS و Android',
      en: '02 • iOS & Android',
      es: '02 • iOS y Android',
    },
    title: {
      fr: 'Applications Mobiles (iOS & Android)',
      ar: 'تطبيقات الهواتف الذكية (iOS و Android)',
      en: 'Mobile Applications (iOS & Android)',
      es: 'Aplicaciones Móviles (iOS y Android)',
    },
    shortDesc: {
      fr: 'Applications mobiles fluides à 60 FPS publiées sur l’App Store et Google Play avec notifications push et mode hors-ligne.',
      ar: 'تطبيقات جوال عصرية وسريعة تنشر على App Store و Google Play مع إشعارات فورية ودعم العمل دون اتصال.',
      en: 'High-performance cross-platform mobile apps published on App Store and Google Play with push notifications.',
      es: 'Apps móviles multiplataforma publicadas en App Store y Google Play con notificaciones push y modo offline.',
    },
    fullDesc: {
      fr: 'Développement mobile React Native & Flutter connecté en temps réel à votre système d’information ou votre boutique en ligne.',
      ar: 'برمجة تطبيقات جوال متكاملة متصلة بقاعدة بياناتكم المركزية مع استغلال كامل لقدرات الهاتف الذكي.',
      en: 'Native-grade mobile experiences built with React Native and Flutter, synced in real time with your cloud backend.',
      es: 'Experiencias móviles fluidas desarrolladas con React Native y Flutter, sincronizadas en tiempo real con tu nube.',
    },
    features: {
      fr: [
        'Publication clé en main sur Apple App Store & Google Play Store',
        'Notifications push ciblées, GPS en direct & authentification biométrique',
        'Fonctionnement hors-ligne avec synchronisation automatique',
        'Synchronisation temps réel avec votre ERP, CRM ou E-commerce',
      ],
      ar: [
        'نشر وتسليم كامل على متجري Apple App Store و Google Play',
        'إشعارات ذكية، تتبع GPS ومصادقة ببصمة الوجه والإصبع',
        'دعم العمل بدون إنترنت مع مزامنة تلقائية للبيانات',
        'ربط فوري مع نظام ERP أو المتجر الإلكتروني',
      ],
      en: [
        'Turnkey publishing to Apple App Store & Google Play Store',
        'Targeted push notifications, live GPS & biometric FaceID/TouchID',
        'Offline-first architecture with background synchronization',
        'Real-time API bridge with your ERP, CRM, or E-commerce',
      ],
      es: [
        'Publicación llave en mano en App Store y Google Play',
        'Notificaciones push, GPS en vivo y acceso biométrico',
        'Funcionamiento sin conexión con sincronización automática',
        'Conexión en tiempo real con tu ERP, CRM o tienda online',
      ],
    },
    basePriceMAD: 16500,
    pricingType: 'starting_at',
  },

  // 03. Logiciels Métier, ERP & CRM
  {
    id: 'bespoke-software',
    pole: 'software',
    iconName: 'Database',
    featured: true,
    badge: {
      fr: '03 • 100% Sur-Mesure',
      ar: '03 • مخصص 100%',
      en: '03 • 100% Bespoke',
      es: '03 • 100% A Medida',
    },
    title: {
      fr: 'Logiciels Métier, ERP, CRM & Caisse POS',
      ar: 'برمجيات الأعمال، أنظمة ERP و CRM ونقاط البيع POS',
      en: 'Custom Business Software, ERP, CRM & POS Suites',
      es: 'Software de Gestión, ERP, CRM y TPV POS',
    },
    shortDesc: {
      fr: 'Centralisez toute votre gestion : facturation conforme, stocks multi-dépôts, caisse tactile, trésorerie et ressources humaines.',
      ar: 'وحّد إدارة شركتك في نظام واحد: الفوترة القانونية، المخزون متعدد المستودعات، نقاط البيع والموارد البشرية.',
      en: 'Unify your operations: tax-compliant invoicing, multi-warehouse inventory, touchscreen POS, treasury, and HR.',
      es: 'Centraliza tu operativa: facturación fiscal, stock multialmacén, terminal punto de venta, tesorería y RRHH.',
    },
    fullDesc: {
      fr: 'Remplacez vos feuilles Excel dispersées par un ERP propriétaire 100% adapté à vos règles métier, sans frais de licence par utilisateur.',
      ar: 'استبدل ملفات الإكسيل المتفرقة بنظام ERP مملوك بالكامل لشركتكم وبدون رسوم اشتراك شهرية لكل مستخدم.',
      en: 'Replace fragmented spreadsheets with a proprietary ERP tailored to your exact workflows with zero per-seat fees.',
      es: 'Sustituye hojas de cálculo dispersas por un ERP propio adaptado a tus flujos sin licencias por usuario.',
    },
    features: {
      fr: [
        'Facturation conforme aux normes fiscales (ICE, IF, TVA, Devis, BL)',
        'Gestion de stock multi-dépôts, codes-barres & caisse POS hors-ligne',
        'CRM commercial, suivi des encaissements et relances automatiques',
        'Propriété intellectuelle 100% client du code source et des bases',
      ],
      ar: [
        'فواتير مطابقة للمعايير الضريبية (ICE، IF، TVA، عروض أسعار)',
        'إدارة مخزون متعددة المستودعات، باركود ونظام كاشير POS',
        'إدارة علاقات العملاء CRM ومتابعة التحصيل المالي والديون',
        'ملكية فكرية كاملة للكود المصدري وقواعد البيانات',
      ],
      en: [
        'Tax-compliant invoicing (ICE, VAT, quotes, delivery notes)',
        'Multi-warehouse stock, barcode scanning & offline-capable POS',
        'Sales CRM, receivables tracking & automated reminders',
        '100% client IP ownership of source code and databases',
      ],
      es: [
        'Facturación fiscal completa (presupuestos, albaranes, impuestos)',
        'Control de stock multialmacén, códigos de barras y TPV offline',
        'CRM comercial, control de cobros y recordatorios automáticos',
        'Propiedad intelectual 100% del cliente sin bloqueos',
      ],
    },
    basePriceMAD: 18000,
    pricingType: 'starting_at',
  },

  // 04. Agents IA & Automatisation (WhatsApp / n8n)
  {
    id: 'ai-agents-whatsapp',
    pole: 'ai',
    iconName: 'Bot',
    featured: true,
    badge: {
      fr: '04 • Spécialité PSA ★',
      ar: '04 • تخصص PSA ★',
      en: '04 • PSA Signature ★',
      es: '04 • Especialidad PSA ★',
    },
    title: {
      fr: 'Agents IA & Automatisation (WhatsApp 24/7 & n8n)',
      ar: 'وكلاء الذكاء الاصطناعي والأتمتة (واتساب 24/7 و n8n)',
      en: 'AI Agents & Workflow Automation (WhatsApp 24/7 & n8n)',
      es: 'Agentes de IA y Automatización (WhatsApp 24/7 y n8n)',
    },
    shortDesc: {
      fr: 'Agents IA autonomes en Darija/FR/AR/EN et workflows n8n qui qualifient vos leads, confirment les commandes et prennent vos RDV 24/7.',
      ar: 'وكلاء ذكاء اصطناعي يتحدثون بالدارجة والعربية والفرنسية لتأهيل العملاء، تأكيد الطلبات وحجز المواعيد 24/7.',
      en: 'Autonomous multilingual AI agents and n8n pipelines that qualify leads, confirm orders, and book appointments 24/7.',
      es: 'Agentes de IA multilingües y flujos n8n que cualifican leads, confirman pedidos y agendan citas 24/7.',
    },
    fullDesc: {
      fr: 'Connectez WhatsApp Business API, vos publicités Meta/TikTok, votre CRM et vos bases de documents privés (RAG) en un écosystème autonome.',
      ar: 'ربط واتساب للأعمال وإعلانات ميتا وتيك توك بنظام CRM وقاعدة بياناتكم الخاصة عبر مسارات أتمتة ذكية.',
      en: 'Bridge WhatsApp Business API, Meta/TikTok Ads, your CRM, and private RAG knowledge bases into a self-driving engine.',
      es: 'Conecta WhatsApp Business API, campañas publicitarias, CRM y bases de conocimiento RAG en un flujo autónomo.',
    },
    features: {
      fr: [
        'Agent IA WhatsApp multilingue (Darija marocaine, Arabe, Français, Anglais)',
        'Instance n8n souveraine auto-hébergée (zéro abonnement par tâche)',
        'Qualification instantanée des leads, devis PDF & prise de rendez-vous',
        'Solutions RAG privées entraînées sur vos catalogues et documents',
      ],
      ar: [
        'بوت واتساب ذكي يفهم الدارجة المغربية، العربية، الفرنسية والإنجليزية',
        'خادم أتمتة n8n سيادي مستقل بدون رسوم اشتراك لكل عملية',
        'تأهيل فوري للعملاء، إرسال عروض أسعار PDF وحجز المواعيد',
        'ذكاء اصطناعي خاص (RAG) مدرب على كتالوجكم ومستنداتكم',
      ],
      en: [
        'Multilingual WhatsApp AI agent (Moroccan Darija, Arabic, French, English)',
        'Self-hosted sovereign n8n server (zero per-task subscription fees)',
        'Instant lead qualification, PDF quote generation & appointment booking',
        'Private RAG knowledge engines trained on your catalogs and docs',
      ],
      es: [
        'Agente IA en WhatsApp multilingüe (árabe, francés, inglés, español)',
        'Servidor n8n propio autohospedado sin costes por tarea',
        'Cualificación instantánea, presupuestos PDF y agenda de citas',
        'Motores RAG privados entrenados con tus catálogos y documentos',
      ],
    },
    basePriceMAD: 7500,
    pricingType: 'starting_at',
  },

  // 05. Plateformes E-commerce & COD
  {
    id: 'ecommerce-showcase-cro',
    pole: 'web-mobile',
    iconName: 'ShoppingBag',
    featured: true,
    badge: {
      fr: '05 • Haute Conversion',
      ar: '05 • تحويل عالي',
      en: '05 • High Conversion',
      es: '05 • Alta Conversión',
    },
    title: {
      fr: 'Plateformes E-commerce, Paiement en Ligne & COD',
      ar: 'منصات التجارة الإلكترونية والدفع عند الاستلام (COD)',
      en: 'E-Commerce Platforms, Online Payment & COD Engines',
      es: 'Plataformas E-Commerce, Pago Online y Contra Reembolso',
    },
    shortDesc: {
      fr: 'Boutiques en ligne ultra-rapides avec checkout en 1 étape, paiement CMI/Stripe, gestion COD et connexion directe aux sociétés de livraison.',
      ar: 'متاجر إلكترونية سريعة مع طلب في خطوة واحدة، دفع بنكي CMI/Stripe، وإدارة الدفع عند الاستلام وشركات التوصيل.',
      en: 'High-converting online stores with 1-step checkout, CMI/Stripe gateways, COD confirmation bots, and courier API sync.',
      es: 'Tiendas online de alta conversión con checkout en 1 paso, pasarelas de pago, gestión COD y logística integrada.',
    },
    fullDesc: {
      fr: 'Maximisez votre chiffre d’affaires e-commerce au Maroc et à l’international grâce à une architecture optimisée pour le mobile et le ROI publicitaire.',
      ar: 'ضاعف مبيعاتك الإلكترونية في المغرب والخارج بفضل تجربة شراء مصممة للهاتف وتتبع دقيق للحملات الإعلانية.',
      en: 'Scale your e-commerce revenue locally and globally with mobile-first checkouts and server-side ad conversion tracking.',
      es: 'Escala tus ventas online con embudos móviles ultrarrápidos y seguimiento preciso de conversiones publicitarias.',
    },
    features: {
      fr: [
        'Formulaire de commande COD en 1 clic & paiement carte CMI / Stripe / PayPal',
        'Confirmation automatique des commandes par Agent IA WhatsApp',
        'Intégration API sociétés de livraison (Amana, Aramex, Cathedis, Ozon...)',
        'Tracking Server-Side (Meta Pixel CAPI, TikTok Pixel, Google Tag Manager)',
      ],
      ar: [
        'نموذج طلب سريع للدفع عند الاستلام (COD) وبوابات CMI و Stripe',
        'تأكيد تلقائي للطلبيات عبر بوت واتساب الذكي لتقليص المرتجعات',
        'ربط مباشر مع شركات التوصيل والشحن وتتبع الطرود',
        'تتبع متقدم للتحويلات (Meta CAPI و TikTok Pixel و Google Analytics)',
      ],
      en: [
        '1-click COD checkout form & CMI / Stripe / PayPal card gateways',
        'Automated WhatsApp AI order confirmation to slash return rates',
        'Direct API integration with local and international shipping carriers',
        'Server-side conversion tracking (Meta CAPI, TikTok Pixel, GTM)',
      ],
      es: [
        'Formulario rápido COD en 1 clic y pasarelas Stripe / PayPal / CMI',
        'Confirmación automática de pedidos por WhatsApp con IA',
        'Integración directa con transportistas y seguimiento de envíos',
        'Tracking Server-Side (Meta CAPI, TikTok Pixel, Google Tag Manager)',
      ],
    },
    basePriceMAD: 9500,
    pricingType: 'starting_at',
  },

  // 06. Marketing à la Performance (Meta Ads & Google Ads)
  {
    id: 'performance-marketing-ads',
    pole: 'ai',
    iconName: 'Zap',
    featured: false,
    badge: {
      fr: '06 • Acquisition & ROI',
      ar: '06 • عائد إعلاني',
      en: '06 • ROAS & Leads',
      es: '06 • ROAS y Leads',
    },
    title: {
      fr: 'Marketing à la Performance (Meta Ads, Google Ads & TikTok)',
      ar: 'التسويق بالأداء وإدارة الحملات (Meta & Google & TikTok Ads)',
      en: 'Performance Marketing (Meta Ads, Google Ads & TikTok)',
      es: 'Marketing de Rendimiento (Meta Ads, Google Ads y TikTok)',
    },
    shortDesc: {
      fr: 'Campagnes d’acquisition data-driven orientées rentabilité : génération de leads qualifiés B2B/B2C et scaling e-commerce.',
      ar: 'حملات إعلانية مبنية على البيانات لجلب عملاء مؤهلين ومضاعفة المبيعات بأفضل عائد على الإنفاق الإعلاني.',
      en: 'Data-driven paid acquisition engineered for measurable ROAS, qualified B2B/B2C lead generation, and e-commerce scaling.',
      es: 'Campañas de adquisición basadas en datos para maximizar el ROAS, captar leads cualificados y escalar ventas.',
    },
    fullDesc: {
      fr: 'Nous couplons le média buying haute précision avec nos tunnels de conversion et agents IA pour transformer chaque dirham investi en opportunité commerciale.',
      ar: 'ندمج إدارة الإعلانات الاحترافية مع صفحات الهبوط السريعة وأتمتة الرد الفوري لتحويل النقرات إلى صفقات.',
      en: 'We pair precision media buying with high-converting landing pages and instant WhatsApp AI follow-up to maximize ROI.',
      es: 'Combinamos compra de medios de precisión con landing pages de alto impacto y seguimiento inmediato por WhatsApp.',
    },
    features: {
      fr: [
        'Stratégie, ciblage et pilotage quotidien Google Search, Meta & TikTok Ads',
        'Création de Landing Pages haute conversion & tests A/B créatifs',
        'Tracking Server-Side Conversion API et attribution multi-touch',
        'Connexion directe des leads publicitaires à votre WhatsApp / CRM',
      ],
      ar: [
        'إدارة وتحسين يومي لحملات Google Search و Facebook/Instagram و TikTok',
        'تصميم صفحات هبوط (Landing Pages) عالية التحويل واختبار الإعلانات',
        'ضبط دقيق لـ Conversion API وتتبع تكلفة اكتساب كل عميل (CPA/ROAS)',
        'تحويل فوري للعملاء المحتملين نحو واتساب ونظام CRM',
      ],
      en: [
        'Daily optimization across Google Search, Meta (FB/IG), and TikTok Ads',
        'High-converting landing pages & continuous creative A/B testing',
        'Server-side Conversion API (CAPI) & accurate ROAS attribution',
        'Instant routing of ad leads into your WhatsApp AI agent or CRM',
      ],
      es: [
        'Gestión y optimización diaria en Google Ads, Meta Ads y TikTok',
        'Creación de Landing Pages de alta conversión y tests A/B',
        'Configuración de Conversion API (CAPI) y medición de ROAS',
        'Envío instantáneo de leads publicitarios a tu WhatsApp o CRM',
      ],
    },
    basePriceMAD: 4500,
    pricingType: 'monthly',
  },

  // 07. Référencement SEO & Visibilité Google
  {
    id: 'seo-google-visibility',
    pole: 'web-mobile',
    iconName: 'Rocket',
    featured: false,
    badge: {
      fr: '07 • Top 1 Google',
      ar: '07 • تصدر جوجل',
      en: '07 • Google Ranking',
      es: '07 • Ranking Google',
    },
    title: {
      fr: 'Référencement Naturel SEO & Visibilité Google Maps',
      ar: 'تهيئة محركات البحث (SEO) وتصدر نتائج Google Maps',
      en: 'Technical SEO, Organic Search & Google Maps Authority',
      es: 'Posicionamiento SEO Técnico y Visibilidad en Google Maps',
    },
    shortDesc: {
      fr: 'Positionnez durablement votre entreprise en première page de Google au Maroc et à l’international sur vos mots-clés stratégiques.',
      ar: 'تصدر الصفحة الأولى في نتائج بحث جوجل وخرائط Google Maps لجذب عملاء يبحثون عن خدماتكم باستمرار.',
      en: 'Dominate page-one Google rankings and Local Pack Maps results for high-intent commercial keywords.',
      es: 'Posiciona tu empresa en la primera página de Google y Google Maps para las búsquedas clave de tu sector.',
    },
    fullDesc: {
      fr: 'Audit technique Core Web Vitals, architecture sémantique multilingue (FR/AR/EN), netlinking d’autorité et optimisation Google Business Profile.',
      ar: 'تدقيق تقني شامل لسرعة الموقع، هيكلة الكلمات المفتاحية بالعربية والفرنسية، وبناء الروابط وتعزيز الظهور المحلي.',
      en: 'End-to-end Core Web Vitals optimization, multilingual semantic architecture, authority backlinks, and Local SEO.',
      es: 'Optimización técnica Core Web Vitals, arquitectura semántica multilingüe, linkbuilding y SEO local.',
    },
    features: {
      fr: [
        'Audit SEO technique complet & optimisation Core Web Vitals (95+)',
        'Stratégie sémantique & rédaction optimisée (Français, Arabe, Anglais)',
        'SEO Local & optimisation fiche Google Business Profile (Google Maps)',
        'Données structurées Schema.org, netlinking & suivi mensuel de positions',
      ],
      ar: [
        'تدقيق SEO تقني شامل وتحسين سرعة الموقع (Core Web Vitals)',
        'استراتيجية كلمات مفتاحية ومحتوى متوافق مع جوجل (عربي / فرنسي / إنجليزي)',
        'تحسين الظهور المحلي وتصدر نتائج خرائط Google Business Profile',
        'بيانات مهيكلة Schema.org وتقارير شهرية لتطور الترتيب والزيارات',
      ],
      en: [
        'Full technical SEO audit & Core Web Vitals speed optimization',
        'Multilingual keyword strategy & content engineering (FR / AR / EN)',
        'Local SEO & Google Business Profile (Google Maps) domination',
        'Schema.org structured data, authority backlinks & rank reporting',
      ],
      es: [
        'Auditoría SEO técnica y optimización de Core Web Vitals',
        'Estrategia de palabras clave y contenidos optimizados',
        'SEO Local y optimización de Google Business Profile (Maps)',
        'Datos estructurados Schema.org, linkbuilding e informes mensuales',
      ],
    },
    basePriceMAD: 3800,
    pricingType: 'monthly',
  },

  // 08. Branding & Gestion Réseaux Sociaux
  {
    id: 'branding-social-media',
    pole: 'web-mobile',
    iconName: 'Layers',
    featured: false,
    badge: {
      fr: '08 • Image de Marque',
      ar: '08 • الهوية البصرية',
      en: '08 • Brand Identity',
      es: '08 • Identidad Visual',
    },
    title: {
      fr: 'Branding, Identité Visuelle & Gestion Réseaux Sociaux',
      ar: 'تصميم الهوية البصرية وإدارة حسابات التواصل الاجتماعي',
      en: 'Brand Identity, UI/UX Design & Social Media Management',
      es: 'Branding, Identidad Visual y Gestión de Redes Sociales',
    },
    shortDesc: {
      fr: 'Forgez une image de marque premium et cohérente : charte graphique, prototypage Figma, contenus créatifs et animation de communauté.',
      ar: 'ابنِ هوية بصرية قوية ومميزة لشركتك: تصميم الشعار، دليل الهوية، وإدارة احترافية لمحتوى شبكات التواصل.',
      en: 'Craft an unmistakable premium brand: visual identity guidelines, Figma UI/UX systems, and social content production.',
      es: 'Construye una marca memorable: identidad visual, sistemas de diseño en Figma y gestión estratégica de redes.',
    },
    fullDesc: {
      fr: 'De la création du logo et de la charte graphique complète jusqu’à la direction artistique de vos supports digitaux et publications sociales.',
      ar: 'من ابتكار الشعار ودليل الهوية البصرية إلى إنتاج التصاميم والفيديوهات القصيرة وإدارة حساباتكم الاجتماعية.',
      en: 'From logo architecture and brand books to high-impact social media creatives, motion graphics, and UI/UX prototypes.',
      es: 'Desde el diseño de logotipo y manual de marca hasta piezas creativas, motion graphics y prototipos UI/UX.',
    },
    features: {
      fr: [
        'Création de Logo, Charte Graphique complète & Brand Book PDF',
        'Maquettes UI/UX interactives sur Figma pour web et mobile',
        'Calendrier éditorial, design de visuels & Reels / Motion Graphics',
        'Gestion complète Instagram, LinkedIn, Facebook & TikTok',
      ],
      ar: [
        'تصميم شعار احترافي ودليل الهوية البصرية الكامل (Brand Book)',
        'تصميم واجهات المستخدم التفاعلية UI/UX عبر Figma',
        'خطة محتوى شهرية، تصاميم إبداعية وفيديوهات Reels / Motion',
        'إدارة وتنشيط حسابات LinkedIn و Instagram و Facebook و TikTok',
      ],
      en: [
        'Logo design, comprehensive visual guidelines & Brand Book',
        'Interactive Figma UI/UX design systems for web and mobile',
        'Editorial calendar, social graphics & Reels / Motion production',
        'Full channel management across LinkedIn, Instagram, Facebook & TikTok',
      ],
      es: [
        'Diseño de logotipo, manual de identidad corporativa y Brand Book',
        'Sistemas de diseño UI/UX interactivos en Figma',
        'Calendario editorial, diseño gráfico y producción de Reels / Motion',
        'Gestión integral de LinkedIn, Instagram, Facebook y TikTok',
      ],
    },
    basePriceMAD: 4000,
    pricingType: 'starting_at',
  },

  // 09. Cloud, Hébergement & Cybersécurité
  {
    id: 'cloud-devops-infra',
    pole: 'cloud',
    iconName: 'Cloud',
    featured: true,
    badge: {
      fr: '09 • 99.98% SLA',
      ar: '09 • استقرار 99.98%',
      en: '09 • 99.98% SLA',
      es: '09 • 99.98% SLA',
    },
    title: {
      fr: 'Cloud, Hébergement Haute Disponibilité & Cybersécurité',
      ar: 'السحابة، الاستضافة فائقة الاستقرار والأمن السيبراني',
      en: 'Cloud Infrastructure, High-Availability Hosting & Cybersecurity',
      es: 'Infraestructura Cloud, Alojamiento y Ciberseguridad',
    },
    shortDesc: {
      fr: 'Déploiement Cloud (AWS, Vercel, VPS dédiés), sauvegardes chiffrées, protection DDoS Cloudflare et conformité CNDP / RGPD.',
      ar: 'إدارة الخوادم السحابية، النسخ الاحتياطي المشفر، الحماية من الاختراقات ومطابقة معايير حماية المعطيات CNDP.',
      en: 'Managed Cloud DevOps (AWS, Vercel, Docker), encrypted off-site backups, DDoS shielding, and CNDP/GDPR compliance.',
      es: 'Infraestructura Cloud gestionada, copias cifradas, blindaje anti-DDoS Cloudflare y cumplimiento normativo.',
    },
    fullDesc: {
      fr: 'Sécurisez vos actifs numériques grâce à une infrastructure supervisée 24/7, des audits de vulnérabilités OWASP et des plans de reprise d’activité.',
      ar: 'حصّن أنظمتك وبيانات شركتك عبر خوادم مراقبة على مدار الساعة، تدقيق أمني شامل وخطط استمرارية الأعمال.',
      en: 'Protect your digital assets with 24/7 monitored servers, OWASP penetration audits, and automated disaster recovery.',
      es: 'Protege tus activos digitales con servidores monitorizados 24/7, auditorías OWASP y recuperación ante desastres.',
    },
    features: {
      fr: [
        'Hébergement Cloud haute performance, Docker CI/CD & SSL Wildcard',
        'Protection anti-DDoS Cloudflare, WAF & chiffrement AES-256',
        'Sauvegardes automatisées quotidiennes multi-régions',
        'Audit de cybersécurité OWASP & mise en conformité CNDP / RGPD',
      ],
      ar: [
        'استضافة سحابية فائقة السرعة مع Docker CI/CD وشهادات SSL',
        'حماية متقدمة ضد هجمات DDoS وجدار ناري WAF وتشفير AES-256',
        'نسخ احتياطي يومي آلي محفوظ في مراكز بيانات متعددة',
        'تدقيق أمني شامل ومطابقة كاملة لقوانين حماية المعطيات CNDP',
      ],
      en: [
        'High-performance Cloud hosting, Docker CI/CD & Wildcard SSL',
        'Cloudflare DDoS mitigation, WAF & AES-256 data encryption',
        'Automated geo-redundant daily off-site backups',
        'OWASP cybersecurity audits & full CNDP / GDPR compliance',
      ],
      es: [
        'Alojamiento Cloud de alto rendimiento, Docker CI/CD y SSL',
        'Mitigación DDoS Cloudflare, WAF y cifrado de datos AES-256',
        'Copias de seguridad diarias automatizadas en múltiples regiones',
        'Auditorías de ciberseguridad OWASP y cumplimiento CNDP / RGPD',
      ],
    },
    basePriceMAD: 3500,
    pricingType: 'monthly',
  },

  // 10. Conseil, Audit & Support Technique 24/7
  {
    id: 'consulting-training-staff',
    pole: 'cloud',
    iconName: 'ShieldCheck',
    featured: false,
    badge: {
      fr: '10 • Support 24/7',
      ar: '10 • دعم 24/7',
      en: '10 • 24/7 Support',
      es: '10 • Soporte 24/7',
    },
    title: {
      fr: 'Conseil Stratégique, Audit SI & Support Technique 24/7',
      ar: 'الاستشارة الاستراتيجية، تدقيق الأنظمة والدعم التقني 24/7',
      en: 'Strategic IT Consulting, System Audits & 24/7 Technical Support',
      es: 'Consultoría Estratégica, Auditoría TI y Soporte Técnico 24/7',
    },
    shortDesc: {
      fr: 'Accompagnement CTO externe, refonte de systèmes existants, formation de vos équipes et contrat de maintenance réactif < 15 min.',
      ar: 'مواكبة تقنية واستراتيجية، إصلاح وتحديث الأنظمة الحالية، تدريب فرق العمل وعقود صيانة ودعم فوري.',
      en: 'Fractional CTO advisory, legacy system refactoring, staff training, and priority < 15 min SLA maintenance contracts.',
      es: 'Asesoría CTO externa, modernización de sistemas, formación de equipos y soporte prioritario con SLA < 15 min.',
    },
    fullDesc: {
      fr: 'Bénéficiez d’une équipe d’ingénieurs seniors dédiée à la réussite de votre transformation digitale, au Maroc comme à l’international.',
      ar: 'استفد من فريق مهندسين خبراء لمرافقة التحول الرقمي لمؤسستكم وضمان استمرارية أنظمتكم دون انقطاع.',
      en: 'Partner with a dedicated squad of senior software architects to guide your digital roadmap and guarantee zero downtime.',
      es: 'Cuenta con un equipo de ingenieros senior dedicados a guiar tu transformación digital y asegurar continuidad total.',
    },
    features: {
      fr: [
        'Audit d’architecture logicielle, cahier des charges & feuille de route IA',
        'Correction de bugs critiques, migration de données & refactoring',
        'Formation pratique de vos collaborateurs sur vos nouveaux outils',
        'Support technique local dédié par WhatsApp & téléphone 24/7',
      ],
      ar: [
        'تدقيق معماري للأنظمة وإعداد دفتر التحملات وخارطة طريق الرقمنة',
        'إصلاح الأخطاء البرمجية الحرجة، ترحيل البيانات وتحديث الأنظمة',
        'دورات تدريبية عملية لفرق عملكم على استغلال الأنظمة الجديدة',
        'دعم تقني مخصص وسريع عبر واتساب والهاتف على مدار الساعة',
      ],
      en: [
        'System architecture audit, technical scoping & AI transformation roadmap',
        'Critical bug resolution, zero-downtime data migration & refactoring',
        'Hands-on training workshops for your operational teams',
        'Dedicated priority engineering support via WhatsApp & phone 24/7',
      ],
      es: [
        'Auditoría de arquitectura, pliego técnico y hoja de ruta de IA',
        'Resolución de bugs críticos, migración de datos y refactorización',
        'Talleres prácticos de capacitación para tus equipos internos',
        'Soporte técnico prioritario por WhatsApp y teléfono 24/7',
      ],
    },
    basePriceMAD: 4500,
    pricingType: 'starting_at',
  },
];
