'use client';

import React, { useState, useEffect } from 'react';
import {
  collection,
  query,
  where,
  onSnapshot,
  addDoc,
  serverTimestamp,
} from 'firebase/firestore';
import { auth, db, isFirebaseConfigured } from '@/lib/firebase';
import { useContactSettings } from '@/hooks/useContactSettings';
import { formatWhatsAppPhone } from '@/lib/whatsapp';
import { trackConversionEvent } from '@/components/TrackingScripts';
import { useLocale } from '@/context/LocaleContext';
import { BookingChannel, Locale } from '@/types';
import {
  Calendar as CalendarIcon,
  Clock,
  CheckCircle2,
  Bot,
  Database,
  Globe,
  Smartphone,
  TrendingUp,
  Video,
  MessageCircle,
  MapPin,
  ArrowRight,
  ArrowLeft,
  Sparkles,
  CalendarPlus,
  Lock,
} from 'lucide-react';

interface TopicOption {
  id: string;
  icon: React.ComponentType<{ className?: string }>;
  title: Record<Locale, string>;
  desc: Record<Locale, string>;
}

const CONSULTATION_TOPICS: TopicOption[] = [
  {
    id: 'ai-automation',
    icon: Bot,
    title: {
      fr: 'Audit IA & Automatisation (n8n / WhatsApp)',
      ar: 'تدقيق الذكاء الاصطناعي والأتمتة (n8n / واتساب)',
      en: 'AI & Workflow Automation Audit (n8n / WhatsApp)',
      es: 'Auditoría de IA y Automatización (n8n / WhatsApp)',
    },
    desc: {
      fr: 'Agents IA 24/7, qualification de leads, RAG privé et workflows n8n.',
      ar: 'بوتات واتساب ذكية 24/7، تأهيل العملاء وأتمتة مسارات العمل.',
      en: '24/7 WhatsApp AI agents, lead qualification, and automated pipelines.',
      es: 'Agentes de IA 24/7, cualificación de leads y flujos automatizados.',
    },
  },
  {
    id: 'erp-crm-pos',
    icon: Database,
    title: {
      fr: 'Conception de Système de Gestion (ERP / CRM / Caisse & Stock)',
      ar: 'تصميم أنظمة الإدارة (ERP / CRM / نقاط البيع والمخزون)',
      en: 'Custom Management System (ERP / CRM / POS & Inventory)',
      es: 'Diseño de Sistema de Gestión (ERP / CRM / TPV y Stock)',
    },
    desc: {
      fr: 'Facturation, stocks multi-dépôts, caisse tactile et suivi commercial.',
      ar: 'الفوترة القانونية، المخزون متعدد المستودعات، الكاشير والمبيعات.',
      en: 'Tax-compliant invoicing, multi-warehouse stock, POS, and sales CRM.',
      es: 'Facturación, stock multialmacén, TPV táctil y seguimiento comercial.',
    },
  },
  {
    id: 'web-ecommerce',
    icon: Globe,
    title: {
      fr: 'Création de Site Web ou Plateforme E-commerce',
      ar: 'إنشاء موقع ويب احترافي أو منصة تجارة إلكترونية',
      en: 'Custom Website or High-Conversion E-Commerce Platform',
      es: 'Creación de Sitio Web o Plataforma E-Commerce',
    },
    desc: {
      fr: 'Sites vitrines Next.js ultra-rapides, boutiques COD et paiement CMI/Stripe.',
      ar: 'مواقع تعريفية فائقة السرعة ومتاجر إلكترونية مع الدفع عند الاستلام.',
      en: 'Sub-second Next.js websites, COD stores, and CMI/Stripe checkouts.',
      es: 'Sitios web ultrarrápidos en Next.js, tiendas COD y pasarelas de pago.',
    },
  },
  {
    id: 'mobile-mvp',
    icon: Smartphone,
    title: {
      fr: "Développement d'Application Mobile ou MVP",
      ar: 'تطوير تطبيقات الجوال (iOS / Android) أو نموذج أولي MVP',
      en: 'Mobile App Development (iOS & Android) or Startup MVP',
      es: 'Desarrollo de Aplicación Móvil (iOS y Android) o MVP',
    },
    desc: {
      fr: 'Applications iOS & Android publiées sur les stores en 3 à 6 semaines.',
      ar: 'تطبيقات جوال عصرية تنشر على App Store و Google Play بسرعة.',
      en: 'Cross-platform iOS & Android apps launched in 3 to 6 weeks.',
      es: 'Aplicaciones móviles iOS y Android listas para tiendas en semanas.',
    },
  },
  {
    id: 'digital-strategy-seo-ads',
    icon: TrendingUp,
    title: {
      fr: 'Stratégie Digitale, SEO & Ads (Meta / Google)',
      ar: 'الاستراتيجية الرقمية، تصدر جوجل SEO والحملات الإعلانية',
      en: 'Digital Growth Strategy, Technical SEO & Paid Ads',
      es: 'Estrategia Digital, Posicionamiento SEO y Publicidad',
    },
    desc: {
      fr: 'Acquisition de clients, référencement Google #1 et optimisation ROAS.',
      ar: 'جلب العملاء المحتملين، تصدر نتائج البحث ومضاعفة العائد الإعلاني.',
      en: 'Lead generation, page-one Google rankings, and ROAS optimization.',
      es: 'Captación de clientes, posicionamiento en Google y campañas Ads.',
    },
  },
];

export const TIME_SLOTS = [
  '09:30',
  '10:30',
  '11:30',
  '14:30',
  '15:30',
  '16:30',
  '17:30',
];

interface WorkingDay {
  dateStr: string; // YYYY-MM-DD
  dayName: string;
  dayNumber: string;
  monthName: string;
}

const BOOKING_COPY: Record<
  Locale,
  {
    badge: string;
    title: string;
    subtitle: string;
    step1Title: string;
    step2Title: string;
    step3Title: string;
    timezoneHint: string;
    selectDateLabel: string;
    selectSlotLabel: string;
    slotTaken: string;
    nextBtn: string;
    backBtn: string;
    confirmBtn: string;
    submitting: string;
    fullName: string;
    company: string;
    phone: string;
    email: string;
    channelLabel: string;
    notesLabel: string;
    notesPlaceholder: string;
    ticketTitle: string;
    ticketSubtitle: string;
    addCalendarBtn: string;
    whatsappConfirmBtn: string;
    newBookingBtn: string;
  }
> = {
  fr: {
    badge: 'Consultation Stratégique Gratuite • 30 Min',
    title: 'Réservez Votre Créneau avec un Architecte PSA',
    subtitle:
      'Choisissez votre sujet, sélectionnez une date et un horaire disponible en temps réel, et recevez votre confirmation immédiate.',
    step1Title: '1. Sujet de consultation',
    step2Title: '2. Date & Créneau (GMT+1)',
    step3Title: '3. Vos coordonnées',
    timezoneHint: 'Fuseau horaire : Maroc (GMT+1) • Créneaux de 30 minutes',
    selectDateLabel: 'Choisissez un jour ouvrable (14 prochains jours) :',
    selectSlotLabel: 'Choisissez un créneau horaire disponible :',
    slotTaken: 'Réservé',
    nextBtn: 'Continuer',
    backBtn: 'Retour',
    confirmBtn: 'Confirmer ma réservation',
    submitting: 'Confirmation en cours...',
    fullName: 'Nom complet *',
    company: "Nom de l'entreprise",
    phone: 'Téléphone / WhatsApp *',
    email: 'Adresse Email',
    channelLabel: 'Canal de rendez-vous souhaité',
    notesLabel: 'Notes ou contexte du projet',
    notesPlaceholder: 'Précisez brièvement vos objectifs ou questions clés...',
    ticketTitle: 'Rendez-vous Confirmé !',
    ticketSubtitle:
      'Votre créneau de consultation de 30 minutes est réservé. Ajoutez-le à votre agenda ou envoyez votre ticket sur WhatsApp.',
    addCalendarBtn: 'Ajouter à Google Calendar',
    whatsappConfirmBtn: 'Envoyer la confirmation sur WhatsApp',
    newBookingBtn: 'Planifier un autre rendez-vous',
  },
  ar: {
    badge: 'استشارة تقنية مجانية • 30 دقيقة',
    title: 'احجز موعدك المباشر مع مهندس نظم PSA',
    subtitle:
      'اختر موضوع الاستشارة، حدد اليوم والتوقيت المتاح مباشرة، واحصل على تذكرة التأكيد فوراً.',
    step1Title: '1. موضوع الاستشارة',
    step2Title: '2. التاريخ والتوقيت (GMT+1)',
    step3Title: '3. معلومات الاتصال',
    timezoneHint: 'التوقيت المعتمد: المغرب (GMT+1) • مدة الجلسة 30 دقيقة',
    selectDateLabel: 'اختر يوماً متاحاً (الأيام الـ 14 القادمة باستثناء الأحد) :',
    selectSlotLabel: 'اختر التوقيت المناسب لك :',
    slotTaken: 'محجوز',
    nextBtn: 'متابعة',
    backBtn: 'رجوع',
    confirmBtn: 'تأكيد حجز الموعد',
    submitting: 'جاري تأكيد الحجز...',
    fullName: 'الاسم الكامل *',
    company: 'اسم الشركة أو المؤسسة',
    phone: 'رقم الهاتف / واتساب *',
    email: 'البريد الإلكتروني',
    channelLabel: 'طريقة التواصل المفضلة',
    notesLabel: 'ملاحظات حول مشروعك',
    notesPlaceholder: 'اذكر باختصار أهدافك أو النقاط التي تود مناقشتها...',
    ticketTitle: 'تم تأكيد موعدكم بنجاح!',
    ticketSubtitle:
      'تم حجز جلستكم الاستشارية (30 دقيقة). يمكنك إضافتها إلى تقويم جوجل أو إرسال التأكيد عبر واتساب.',
    addCalendarBtn: 'إضافة إلى تقويم Google',
    whatsappConfirmBtn: 'إرسال التأكيد عبر واتساب',
    newBookingBtn: 'حجز موعد آخر',
  },
  en: {
    badge: 'Free Strategic Consultation • 30 Min',
    title: 'Book Your 1-on-1 Session with a PSA Architect',
    subtitle:
      'Select your consultation topic, pick a real-time available slot, and receive your instant confirmation ticket.',
    step1Title: '1. Consultation Topic',
    step2Title: '2. Date & Time Slot (GMT+1)',
    step3Title: '3. Your Details',
    timezoneHint: 'Timezone: Morocco (GMT+1) • 30-minute sessions',
    selectDateLabel: 'Select a working day (next 14 business days):',
    selectSlotLabel: 'Select an available 30-min time slot:',
    slotTaken: 'Booked',
    nextBtn: 'Continue',
    backBtn: 'Back',
    confirmBtn: 'Confirm My Booking',
    submitting: 'Confirming...',
    fullName: 'Full Name *',
    company: 'Company Name',
    phone: 'Phone / WhatsApp *',
    email: 'Email Address',
    channelLabel: 'Preferred Meeting Channel',
    notesLabel: 'Project Notes or Context',
    notesPlaceholder: 'Briefly share your goals or technical questions...',
    ticketTitle: 'Consultation Confirmed!',
    ticketSubtitle:
      'Your 30-minute consultation slot is locked in. Add it to your calendar or send your confirmation directly via WhatsApp.',
    addCalendarBtn: 'Add to Google Calendar',
    whatsappConfirmBtn: 'Send Confirmation on WhatsApp',
    newBookingBtn: 'Book another session',
  },
  es: {
    badge: 'Consulta Estratégica Gratuita • 30 Min',
    title: 'Reserva tu Sesión con un Arquitecto de PSA',
    subtitle:
      'Elige el tema de consulta, selecciona fecha y hora en tiempo real y recibe tu ticket de confirmación al instante.',
    step1Title: '1. Tema de consulta',
    step2Title: '2. Fecha y Hora (GMT+1)',
    step3Title: '3. Tus datos',
    timezoneHint: 'Zona horaria: Marruecos (GMT+1) • Sesiones de 30 minutos',
    selectDateLabel: 'Selecciona un día laborable (próximos 14 días):',
    selectSlotLabel: 'Selecciona un horario disponible:',
    slotTaken: 'Ocupado',
    nextBtn: 'Continuar',
    backBtn: 'Atrás',
    confirmBtn: 'Confirmar Reserva',
    submitting: 'Confirmando...',
    fullName: 'Nombre completo *',
    company: 'Empresa',
    phone: 'Teléfono / WhatsApp *',
    email: 'Correo electrónico',
    channelLabel: 'Canal de reunión preferido',
    notesLabel: 'Notas del proyecto',
    notesPlaceholder: 'Describe brevemente tus objetivos o dudas...',
    ticketTitle: '¡Cita Confirmada!',
    ticketSubtitle:
      'Tu sesión de 30 minutos ha sido reservada. Añádela a tu calendario o envía el ticket por WhatsApp.',
    addCalendarBtn: 'Añadir a Google Calendar',
    whatsappConfirmBtn: 'Enviar confirmación por WhatsApp',
    newBookingBtn: 'Reservar otra cita',
  },
};

const CHANNELS: {
  id: Exclude<BookingChannel, 'blocage_admin'>;
  icon: React.ComponentType<{ className?: string }>;
  label: Record<Locale, string>;
}[] = [
  {
    id: 'google_meet',
    icon: Video,
    label: {
      fr: 'Google Meet (Visio)',
      ar: 'اجتماع مرئي (Google Meet)',
      en: 'Google Meet (Video)',
      es: 'Google Meet (Video)',
    },
  },
  {
    id: 'whatsapp_call',
    icon: MessageCircle,
    label: {
      fr: 'Appel WhatsApp',
      ar: 'مكالمة واتساب',
      en: 'WhatsApp Call',
      es: 'Llamada WhatsApp',
    },
  },
  {
    id: 'presentiel',
    icon: MapPin,
    label: {
      fr: 'Présentiel (Rabat / Casablanca)',
      ar: 'حضوري (الرباط / الدار البيضاء)',
      en: 'In-Person (Rabat / Casablanca)',
      es: 'Presencial (Rabat / Casablanca)',
    },
  },
];

export default function ConsultationBooking() {
  const { locale, dir } = useLocale();
  const { contact } = useContactSettings();
  const isAr = locale === 'ar';
  const copy = BOOKING_COPY[locale] || BOOKING_COPY.fr;

  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [selectedTopicId, setSelectedTopicId] = useState<string>(
    CONSULTATION_TOPICS[0].id
  );
  const [workingDays, setWorkingDays] = useState<WorkingDay[]>([]);
  const [selectedDate, setSelectedDate] = useState<string>('');
  const [selectedSlot, setSelectedSlot] = useState<string>('');
  const [bookedSlotsForDate, setBookedSlotsForDate] = useState<string[]>([]);

  // Step 3 Client Info
  const [fullName, setFullName] = useState('');
  const [company, setCompany] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [channel, setChannel] =
    useState<Exclude<BookingChannel, 'blocage_admin'>>('google_meet');
  const [notes, setNotes] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Confirmed Ticket State
  const [confirmedTicket, setConfirmedTicket] = useState<{
    id: string;
    topicTitle: string;
    date: string;
    timeSlot: string;
    fullName: string;
    company: string;
    phone: string;
    channelLabel: string;
  } | null>(null);

  // Generate the next 14 working days (Monday-Saturday) when entering Step 2
  const computeNext14WorkingDays = (): WorkingDay[] => {
    const days: WorkingDay[] = [];
    const cursor = new Date();
    const fmtLocale =
      locale === 'ar'
        ? 'ar-MA'
        : locale === 'en'
        ? 'en-US'
        : locale === 'es'
        ? 'es-ES'
        : 'fr-FR';

    while (days.length < 14) {
      cursor.setDate(cursor.getDate() + 1);
      if (cursor.getDay() === 0) continue; // Skip Sunday

      const yyyy = cursor.getFullYear();
      const mm = String(cursor.getMonth() + 1).padStart(2, '0');
      const dd = String(cursor.getDate()).padStart(2, '0');
      const dateStr = `${yyyy}-${mm}-${dd}`;

      days.push({
        dateStr,
        dayName: new Intl.DateTimeFormat(fmtLocale, { weekday: 'short' }).format(
          cursor
        ),
        dayNumber: dd,
        monthName: new Intl.DateTimeFormat(fmtLocale, { month: 'short' }).format(
          cursor
        ),
      });
    }
    return days;
  };

  const handleGoToStep2 = () => {
    const days = computeNext14WorkingDays();
    setWorkingDays(days);
    if (days.length > 0 && !selectedDate) {
      setSelectedDate(days[0].dateStr);
    }
    setStep(2);
  };

  // Real-time Firestore check for booked slots on the selected date
  useEffect(() => {
    if (!isFirebaseConfigured || !selectedDate) return;

    const q = query(
      collection(db, 'bookings'),
      where('date', '==', selectedDate)
    );

    const unsubscribe = onSnapshot(
      q,
      (snapshot) => {
        const taken: string[] = [];
        snapshot.docs.forEach((docSnap) => {
          const data = docSnap.data();
          if (data.status !== 'annule' && data.timeSlot) {
            taken.push(String(data.timeSlot));
          }
        });
        setBookedSlotsForDate(taken);
      },
      () => {
        setBookedSlotsForDate([]);
      }
    );

    return () => unsubscribe();
  }, [selectedDate]);

  const effectiveSelectedSlot = bookedSlotsForDate.includes(selectedSlot)
    ? ''
    : selectedSlot;

  const selectedTopicObj =
    CONSULTATION_TOPICS.find((t) => t.id === selectedTopicId) ||
    CONSULTATION_TOPICS[0];

  const handleConfirmBooking = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedDate || !effectiveSelectedSlot || !fullName.trim() || !phone.trim()) {
      return;
    }

    setIsSubmitting(true);
    const topicTitle =
      selectedTopicObj.title[locale] || selectedTopicObj.title.fr;
    const channelObj = CHANNELS.find((c) => c.id === channel) || CHANNELS[0];
    const channelLabel = channelObj.label[locale] || channelObj.label.fr;

    try {
      let ticketId = `RDV-${Date.now().toString(36).toUpperCase()}`;

      if (isFirebaseConfigured) {
        const currentUser = auth.currentUser;
        const resolvedEmail =
          email.trim() || (currentUser?.email ? currentUser.email.trim() : '');
        const bookingPayload: Record<string, unknown> = {
          topic: topicTitle,
          date: selectedDate,
          timeSlot: effectiveSelectedSlot,
          fullName: fullName.trim(),
          company: company.trim(),
          phone: phone.trim(),
          email: resolvedEmail,
          channel,
          notes: notes.trim(),
          status: 'confirme',
          isBlocked: false,
          locale,
          createdAt: serverTimestamp(),
        };
        if (currentUser?.uid) {
          bookingPayload.userId = currentUser.uid;
        }
        const docRef = await addDoc(collection(db, 'bookings'), bookingPayload);
        ticketId = `RDV-${docRef.id.slice(0, 6).toUpperCase()}`;
      }

      // Trigger analytics & pixel conversion event
      trackConversionEvent('Schedule', {
        topic: topicTitle,
        date: selectedDate,
        time_slot: effectiveSelectedSlot,
        channel,
        locale,
      });

      setConfirmedTicket({
        id: ticketId,
        topicTitle,
        date: selectedDate,
        timeSlot: effectiveSelectedSlot,
        fullName: fullName.trim(),
        company: company.trim(),
        phone: phone.trim(),
        channelLabel,
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  // Build Google Calendar Event Link (30-min slot in GMT+1)
  const buildGoogleCalendarUrl = () => {
    if (!confirmedTicket) return '#';
    const [year, month, day] = confirmedTicket.date.split('-').map(Number);
    const [hour, minute] = confirmedTicket.timeSlot.split(':').map(Number);

    const startDate = new Date(Date.UTC(year, month - 1, day, hour - 1, minute));
    const endDate = new Date(startDate.getTime() + 30 * 60 * 1000);

    const fmt = (d: Date) =>
      d.toISOString().replace(/[-:]/g, '').replace(/\.\d{3}/, '');

    const title = encodeURIComponent(
      `Consultation PSA : ${confirmedTicket.topicTitle}`
    );
    const details = encodeURIComponent(
      `Rendez-vous Pro System Apps (${confirmedTicket.id})\nClient : ${confirmedTicket.fullName}\nCanal : ${confirmedTicket.channelLabel}`
    );

    return `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${title}&dates=${fmt(
      startDate
    )}/${fmt(endDate)}&details=${details}`;
  };

  // Build Direct WhatsApp Confirmation URL to agency WhatsApp
  const buildWhatsAppConfirmationUrl = () => {
    const waPhone = formatWhatsAppPhone(contact.whatsappNumber);
    if (!confirmedTicket) return `https://wa.me/${waPhone}`;
    const text = isAr
      ? `السلام عليكم Pro System Apps،\nلقد قمت بحجز استشارة مجانية (30 دقيقة) :\n• رقم الحجز : ${confirmedTicket.id}\n• الموضوع : ${confirmedTicket.topicTitle}\n• التاريخ : ${confirmedTicket.date} على الساعة ${confirmedTicket.timeSlot} (GMT+1)\n• الاسم : ${confirmedTicket.fullName}${
          confirmedTicket.company ? `\n• الشركة : ${confirmedTicket.company}` : ''
        }\n• القناة : ${confirmedTicket.channelLabel}`
      : `Bonjour Pro System Apps,\nJe confirme ma réservation de consultation (30 min) :\n• Réf : ${confirmedTicket.id}\n• Sujet : ${confirmedTicket.topicTitle}\n• Date : ${confirmedTicket.date} à ${confirmedTicket.timeSlot} (GMT+1)\n• Nom : ${confirmedTicket.fullName}${
          confirmedTicket.company ? `\n• Entreprise : ${confirmedTicket.company}` : ''
        }\n• Canal : ${confirmedTicket.channelLabel}`;

    return `https://wa.me/${waPhone}?text=${encodeURIComponent(text)}`;
  };

  return (
    <section
      id="booking"
      className="py-24 relative overflow-hidden bg-slate-100/80 dark:bg-[#090D15] border-y border-slate-200 dark:border-slate-800/80 transition-colors duration-300"
      dir={dir}
    >
      {/* Background Glow */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[550px] h-[350px] bg-gradient-to-tr from-[#0D9488]/15 via-emerald-500/10 to-transparent rounded-full blur-[130px] pointer-events-none" />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/25 text-emerald-700 dark:text-emerald-400 text-xs font-bold uppercase tracking-wider mb-4">
            <Sparkles className="w-3.5 h-3.5" />
            <span>{copy.badge}</span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-slate-900 dark:text-white tracking-tight">
            {copy.title}
          </h2>

          <p className="text-sm sm:text-base text-slate-600 dark:text-slate-400 mt-3 leading-relaxed">
            {copy.subtitle}
          </p>
        </div>

        {/* Main Booking Card */}
        <div className="rounded-3xl backdrop-blur-xl bg-white/95 dark:bg-slate-900/75 border border-slate-200/90 dark:border-slate-800 shadow-2xl overflow-hidden">
          {/* Progress Steps Header */}
          {!confirmedTicket && (
            <div className="grid grid-cols-3 border-b border-slate-200 dark:border-slate-800 bg-slate-50/80 dark:bg-slate-950/50">
              {[
                { num: 1, label: copy.step1Title },
                { num: 2, label: copy.step2Title },
                { num: 3, label: copy.step3Title },
              ].map((s) => {
                const isCurrent = step === s.num;
                const isDone = step > s.num;
                return (
                  <button
                    key={s.num}
                    type="button"
                    disabled={s.num > step && !(s.num === 2 && selectedTopicId)}
                    onClick={() => {
                      if (s.num === 1) setStep(1);
                      else if (s.num === 2) handleGoToStep2();
                    }}
                    className={`py-4 px-3 text-center text-xs sm:text-sm font-bold transition-colors border-b-2 ${
                      isCurrent
                        ? 'border-emerald-500 text-emerald-700 dark:text-emerald-400 bg-emerald-500/5'
                        : isDone
                        ? 'border-emerald-500/40 text-slate-700 dark:text-slate-300'
                        : 'border-transparent text-slate-400 dark:text-slate-500'
                    }`}
                  >
                    <span className="truncate block">{s.label}</span>
                  </button>
                );
              })}
            </div>
          )}

          <div className="p-6 sm:p-8 lg:p-10">
            {/* CONFIRMED TICKET VIEW */}
            {confirmedTicket ? (
              <div className="py-6 text-center space-y-6 max-w-xl mx-auto">
                <div className="w-16 h-16 rounded-2xl bg-emerald-500/15 border border-emerald-500/30 text-emerald-600 dark:text-emerald-400 flex items-center justify-center mx-auto shadow-lg shadow-emerald-500/10">
                  <CheckCircle2 className="w-8 h-8" />
                </div>

                <div>
                  <span className="inline-block px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 font-mono text-xs font-bold border border-emerald-500/20 mb-2">
                    {confirmedTicket.id}
                  </span>
                  <h3 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white">
                    {copy.ticketTitle}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 mt-1.5">
                    {copy.ticketSubtitle}
                  </p>
                </div>

                {/* Ticket Summary Box */}
                <div className="p-5 rounded-2xl bg-slate-50 dark:bg-slate-950/70 border border-slate-200 dark:border-slate-800 text-start space-y-3 text-xs">
                  <div className="flex items-center justify-between pb-2.5 border-b border-slate-200 dark:border-slate-800">
                    <span className="text-slate-500">{isAr ? 'الموضوع :' : 'Sujet :'}</span>
                    <span className="font-bold text-slate-900 dark:text-white">
                      {confirmedTicket.topicTitle}
                    </span>
                  </div>
                  <div className="flex items-center justify-between pb-2.5 border-b border-slate-200 dark:border-slate-800">
                    <span className="text-slate-500">{isAr ? 'التاريخ والوقت :' : 'Date & Heure :'}</span>
                    <span className="font-mono font-bold text-emerald-700 dark:text-emerald-400">
                      {confirmedTicket.date} • {confirmedTicket.timeSlot} (GMT+1)
                    </span>
                  </div>
                  <div className="flex items-center justify-between pb-2.5 border-b border-slate-200 dark:border-slate-800">
                    <span className="text-slate-500">{isAr ? 'القناة :' : 'Canal :'}</span>
                    <span className="font-bold text-slate-900 dark:text-white">
                      {confirmedTicket.channelLabel}
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-slate-500">{isAr ? 'العميل :' : 'Participant :'}</span>
                    <span className="font-bold text-slate-900 dark:text-white">
                      {confirmedTicket.fullName}
                      {confirmedTicket.company ? ` (${confirmedTicket.company})` : ''}
                    </span>
                  </div>
                </div>

                {/* Ticket Actions */}
                <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
                  <a
                    href={buildWhatsAppConfirmationUrl()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-gradient-to-r from-[#128C7E] to-[#25D366] hover:brightness-110 text-white font-bold text-xs uppercase tracking-wider shadow-lg shadow-emerald-500/20 transition-all"
                  >
                    <MessageCircle className="w-4 h-4" />
                    <span>{copy.whatsappConfirmBtn}</span>
                  </a>

                  <a
                    href={buildGoogleCalendarUrl()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-emerald-500/15 text-slate-800 dark:text-slate-200 border border-slate-200 dark:border-slate-700 font-bold text-xs transition-colors"
                  >
                    <CalendarPlus className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                    <span>{copy.addCalendarBtn}</span>
                  </a>
                </div>

                <div>
                  <button
                    type="button"
                    onClick={() => {
                      setConfirmedTicket(null);
                      setStep(1);
                      setSelectedSlot('');
                    }}
                    className="text-xs text-slate-500 hover:text-slate-900 dark:hover:text-white underline"
                  >
                    {copy.newBookingBtn}
                  </button>
                </div>
              </div>
            ) : step === 1 ? (
              /* STEP 1: TOPIC SELECTION */
              <div className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {CONSULTATION_TOPICS.map((topic) => {
                    const Icon = topic.icon;
                    const isSelected = selectedTopicId === topic.id;
                    return (
                      <button
                        key={topic.id}
                        type="button"
                        onClick={() => setSelectedTopicId(topic.id)}
                        className={`p-5 rounded-2xl border text-start transition-all flex items-start gap-4 ${
                          isSelected
                            ? 'bg-emerald-500/10 border-2 border-emerald-500 shadow-lg shadow-emerald-500/10'
                            : 'bg-slate-50/80 dark:bg-slate-950/60 border-slate-200 dark:border-slate-800 hover:border-emerald-500/40'
                        }`}
                      >
                        <div
                          className={`p-3 rounded-xl shrink-0 ${
                            isSelected
                              ? 'bg-emerald-500 text-slate-950'
                              : 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20'
                          }`}
                        >
                          <Icon className="w-5 h-5" />
                        </div>
                        <div>
                          <h3 className="text-sm font-bold text-slate-900 dark:text-white">
                            {topic.title[locale] || topic.title.fr}
                          </h3>
                          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 leading-relaxed">
                            {topic.desc[locale] || topic.desc.fr}
                          </p>
                        </div>
                      </button>
                    );
                  })}
                </div>

                <div className="flex justify-end pt-4 border-t border-slate-200 dark:border-slate-800">
                  <button
                    type="button"
                    onClick={handleGoToStep2}
                    className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl bg-gradient-to-r from-[#0D9488] to-emerald-500 hover:brightness-110 text-slate-950 font-black text-xs uppercase tracking-wider shadow-lg shadow-emerald-500/20 transition-all"
                  >
                    <span>{copy.nextBtn}</span>
                    <ArrowRight className="w-4 h-4 rtl:rotate-180" />
                  </button>
                </div>
              </div>
            ) : step === 2 ? (
              /* STEP 2: CALENDAR & TIME SLOTS */
              <div className="space-y-6">
                <div className="flex items-center justify-between flex-wrap gap-2 pb-3 border-b border-slate-200 dark:border-slate-800">
                  <span className="text-xs font-bold text-emerald-700 dark:text-emerald-400 flex items-center gap-1.5">
                    <Clock className="w-4 h-4" />
                    <span>{copy.timezoneHint}</span>
                  </span>
                  <span className="text-xs text-slate-500 font-semibold">
                    {selectedTopicObj.title[locale] || selectedTopicObj.title.fr}
                  </span>
                </div>

                {/* 14 Working Days Strip */}
                <div>
                  <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-3">
                    {copy.selectDateLabel}
                  </label>
                  <div className="grid grid-cols-3 sm:grid-cols-7 gap-2.5">
                    {workingDays.map((day) => {
                      const isSelected = selectedDate === day.dateStr;
                      return (
                        <button
                          key={day.dateStr}
                          type="button"
                          onClick={() => setSelectedDate(day.dateStr)}
                          className={`p-3 rounded-2xl border text-center transition-all ${
                            isSelected
                              ? 'bg-emerald-500 border-emerald-500 text-slate-950 shadow-md shadow-emerald-500/20 font-black'
                              : 'bg-slate-50 dark:bg-slate-950/60 border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 hover:border-emerald-500/40'
                          }`}
                        >
                          <span className="block text-[10px] uppercase opacity-75">
                            {day.dayName}
                          </span>
                          <span className="block text-lg font-black my-0.5">
                            {day.dayNumber}
                          </span>
                          <span className="block text-[10px] uppercase opacity-75">
                            {day.monthName}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* 30-Minute Time Slots Grid */}
                <div>
                  <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-3">
                    {copy.selectSlotLabel}
                  </label>
                  <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-7 gap-2.5">
                    {TIME_SLOTS.map((slot) => {
                      const isTaken = bookedSlotsForDate.includes(slot);
                      const isSelected = effectiveSelectedSlot === slot;
                      return (
                        <button
                          key={slot}
                          type="button"
                          disabled={isTaken}
                          onClick={() => setSelectedSlot(slot)}
                          className={`py-3 px-3 rounded-xl border font-mono text-xs font-bold transition-all flex flex-col items-center justify-center gap-1 ${
                            isTaken
                              ? 'bg-slate-100 dark:bg-slate-900/40 border-slate-200 dark:border-slate-800/60 text-slate-400 dark:text-slate-600 cursor-not-allowed line-through'
                              : isSelected
                              ? 'bg-emerald-500 border-emerald-500 text-slate-950 shadow-md shadow-emerald-500/20 scale-[1.02]'
                              : 'bg-white dark:bg-slate-950/80 border-slate-200 dark:border-slate-800 text-slate-800 dark:text-slate-200 hover:border-emerald-500'
                          }`}
                        >
                          <span>{slot}</span>
                          {isTaken && (
                            <span className="text-[9px] font-sans no-underline inline-flex items-center gap-0.5 text-rose-500/80">
                              <Lock className="w-2.5 h-2.5" />
                              {copy.slotTaken}
                            </span>
                          )}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Step 2 Footer */}
                <div className="flex items-center justify-between pt-4 border-t border-slate-200 dark:border-slate-800">
                  <button
                    type="button"
                    onClick={() => setStep(1)}
                    className="inline-flex items-center gap-2 px-5 py-3 rounded-xl border border-slate-300 dark:border-slate-700 text-xs font-bold text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800"
                  >
                    <ArrowLeft className="w-4 h-4 rtl:rotate-180" />
                    <span>{copy.backBtn}</span>
                  </button>

                  <button
                    type="button"
                    disabled={!selectedDate || !effectiveSelectedSlot}
                    onClick={() => setStep(3)}
                    className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl bg-gradient-to-r from-[#0D9488] to-emerald-500 hover:brightness-110 text-slate-950 font-black text-xs uppercase tracking-wider shadow-lg shadow-emerald-500/20 transition-all disabled:opacity-40"
                  >
                    <span>{copy.nextBtn}</span>
                    <ArrowRight className="w-4 h-4 rtl:rotate-180" />
                  </button>
                </div>
              </div>
            ) : (
              /* STEP 3: CLIENT DETAILS & CONFIRMATION */
              <form onSubmit={handleConfirmBooking} className="space-y-5">
                {/* Summary Banner */}
                <div className="p-3.5 rounded-2xl bg-emerald-500/10 border border-emerald-500/25 flex flex-wrap items-center justify-between gap-2 text-xs">
                  <div className="font-bold text-slate-900 dark:text-white flex items-center gap-2">
                    <CalendarIcon className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                    <span>
                      {selectedTopicObj.title[locale] || selectedTopicObj.title.fr}
                    </span>
                  </div>
                  <span className="font-mono font-bold text-emerald-700 dark:text-emerald-400">
                    {selectedDate} • {effectiveSelectedSlot} (GMT+1)
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
                      {copy.fullName}
                    </label>
                    <input
                      type="text"
                      required
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder="Karim El Amrani"
                      className="w-full px-4 py-3 rounded-xl bg-slate-50 dark:bg-slate-950/80 border border-slate-300 dark:border-slate-700 text-sm text-slate-900 dark:text-white focus:border-emerald-500 focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
                      {copy.company}
                    </label>
                    <input
                      type="text"
                      value={company}
                      onChange={(e) => setCompany(e.target.value)}
                      placeholder="Atlas Tech SARL"
                      className="w-full px-4 py-3 rounded-xl bg-slate-50 dark:bg-slate-950/80 border border-slate-300 dark:border-slate-700 text-sm text-slate-900 dark:text-white focus:border-emerald-500 focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
                      {copy.phone}
                    </label>
                    <input
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+212 6 XX XX XX XX"
                      className="w-full px-4 py-3 rounded-xl bg-slate-50 dark:bg-slate-950/80 border border-slate-300 dark:border-slate-700 text-sm text-slate-900 dark:text-white focus:border-emerald-500 focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
                      {copy.email}
                    </label>
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="karim@entreprise.ma"
                      className="w-full px-4 py-3 rounded-xl bg-slate-50 dark:bg-slate-950/80 border border-slate-300 dark:border-slate-700 text-sm text-slate-900 dark:text-white focus:border-emerald-500 focus:outline-none"
                    />
                  </div>
                </div>

                {/* Preferred Channel */}
                <div>
                  <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-2">
                    {copy.channelLabel}
                  </label>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    {CHANNELS.map((ch) => {
                      const Icon = ch.icon;
                      const isSelected = channel === ch.id;
                      return (
                        <button
                          key={ch.id}
                          type="button"
                          onClick={() => setChannel(ch.id)}
                          className={`p-3.5 rounded-xl border text-xs font-bold flex items-center gap-2.5 transition-all ${
                            isSelected
                              ? 'bg-emerald-500/15 border-emerald-500 text-emerald-700 dark:text-emerald-400'
                              : 'bg-slate-50 dark:bg-slate-950/60 border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300'
                          }`}
                        >
                          <Icon className="w-4 h-4 shrink-0" />
                          <span className="truncate">
                            {ch.label[locale] || ch.label.fr}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Notes */}
                <div>
                  <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
                    {copy.notesLabel}
                  </label>
                  <textarea
                    rows={3}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder={copy.notesPlaceholder}
                    className="w-full px-4 py-3 rounded-xl bg-slate-50 dark:bg-slate-950/80 border border-slate-300 dark:border-slate-700 text-sm text-slate-900 dark:text-white focus:border-emerald-500 focus:outline-none"
                  />
                </div>

                {/* Step 3 Footer */}
                <div className="flex items-center justify-between pt-4 border-t border-slate-200 dark:border-slate-800">
                  <button
                    type="button"
                    onClick={() => setStep(2)}
                    className="inline-flex items-center gap-2 px-5 py-3 rounded-xl border border-slate-300 dark:border-slate-700 text-xs font-bold text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800"
                  >
                    <ArrowLeft className="w-4 h-4 rtl:rotate-180" />
                    <span>{copy.backBtn}</span>
                  </button>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="inline-flex items-center gap-2 px-8 py-4 rounded-xl bg-gradient-to-r from-[#0D9488] via-emerald-500 to-[#064E3B] hover:brightness-110 text-white font-black text-xs uppercase tracking-wider shadow-xl shadow-emerald-500/25 transition-all disabled:opacity-50"
                  >
                    <CheckCircle2 className="w-4 h-4" />
                    <span>
                      {isSubmitting ? copy.submitting : copy.confirmBtn}
                    </span>
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
