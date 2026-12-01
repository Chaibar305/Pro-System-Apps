'use client';

import React, { useState, useEffect, useMemo } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { onAuthStateChanged, signOut, type User } from 'firebase/auth';
import {
  collection,
  onSnapshot,
  addDoc,
  serverTimestamp,
  type Timestamp,
} from 'firebase/firestore';
import {
  auth,
  db,
  isFirebaseConfigured,
  isAdminEmail,
} from '@/lib/firebase';
import { useContactSettings } from '@/hooks/useContactSettings';
import { formatWhatsAppPhone } from '@/lib/whatsapp';
import { trackConversionEvent } from '@/components/TrackingScripts';
import { useLocale } from '@/context/LocaleContext';
import ThemeToggle from '@/components/ThemeToggle';
import { SERVICES } from '@/data/services';
import {
  BookingChannel,
  BookingRecord,
  BookingStatus,
  LeadRecord,
  LeadStatus,
  ServicePole,
} from '@/types';
import {
  Terminal,
  FileText,
  Calendar,
  Plus,
  MessageCircle,
  LogOut,
  ExternalLink,
  ShieldCheck,
  Clock,
  CheckCircle2,
  Sparkles,
  Globe,
  Video,
  MapPin,
  Send,
  X,
  FolderKanban,
  ArrowUpRight,
} from 'lucide-react';

const LEAD_STATUS_BADGES: Record<
  LeadStatus,
  { fr: string; ar: string; classes: string }
> = {
  nouveau: {
    fr: 'Nouveau',
    ar: 'جديد',
    classes:
      'bg-emerald-500/15 text-emerald-700 dark:text-emerald-400 border-emerald-500/30',
  },
  en_cours: {
    fr: 'En cours',
    ar: 'قيد الدراسة',
    classes:
      'bg-amber-500/15 text-amber-700 dark:text-amber-300 border-amber-500/30',
  },
  devis_envoye: {
    fr: 'Devis envoyé',
    ar: 'تم إرسال العرض',
    classes:
      'bg-cyan-500/15 text-cyan-700 dark:text-cyan-400 border-cyan-500/30',
  },
  gagne: {
    fr: 'Validé',
    ar: 'تمت المصادقة',
    classes:
      'bg-indigo-500/15 text-indigo-700 dark:text-indigo-300 border-indigo-500/30',
  },
  archive: {
    fr: 'Archivé',
    ar: 'مؤرشف',
    classes:
      'bg-slate-200 dark:bg-slate-800 text-slate-600 dark:text-slate-400 border-slate-300 dark:border-slate-700',
  },
};

const BOOKING_STATUS_BADGES: Record<
  BookingStatus,
  { fr: string; ar: string; classes: string }
> = {
  confirme: {
    fr: 'Confirmé',
    ar: 'مؤكد',
    classes:
      'bg-emerald-500/15 text-emerald-700 dark:text-emerald-400 border-emerald-500/30',
  },
  termine: {
    fr: 'Terminé',
    ar: 'منجز',
    classes:
      'bg-indigo-500/15 text-indigo-700 dark:text-indigo-300 border-indigo-500/30',
  },
  reporte: {
    fr: 'Reporté',
    ar: 'مؤجل',
    classes:
      'bg-amber-500/15 text-amber-700 dark:text-amber-300 border-amber-500/30',
  },
  annule: {
    fr: 'Annulé',
    ar: 'ملغى',
    classes:
      'bg-rose-500/15 text-rose-700 dark:text-rose-400 border-rose-500/30',
  },
  bloque: {
    fr: 'Indisponible',
    ar: 'غير متاح',
    classes:
      'bg-slate-200 dark:bg-slate-800 text-slate-600 dark:text-slate-400 border-slate-300 dark:border-slate-700',
  },
};

export default function ClientDashboardPage() {
  const router = useRouter();
  const { locale, currency, setLocaleAndCurrency, formatPrice, dir } =
    useLocale();
  const { contact } = useContactSettings();
  const isAr = locale === 'ar';

  const [user, setUser] = useState<User | null>(null);
  const [authChecking, setAuthChecking] = useState(true);

  const [leads, setLeads] = useState<LeadRecord[]>([]);
  const [bookings, setBookings] = useState<BookingRecord[]>([]);
  const [dataLoading, setDataLoading] = useState(isFirebaseConfigured);

  // Modal state for submitting a new project request from the Client Portal
  const [isNewRequestOpen, setIsNewRequestOpen] = useState(false);
  const [companyName, setCompanyName] = useState('');
  const [phone, setPhone] = useState('');
  const [serviceId, setServiceId] = useState(SERVICES[0]?.id || 'ai-agents-whatsapp');
  const [budget, setBudget] = useState('medium');
  const [message, setMessage] = useState('');
  const [submittingLead, setSubmittingLead] = useState(false);
  const [leadCreatedToast, setLeadCreatedToast] = useState(false);

  // Protect route with Firebase Auth
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (firebaseUser) => {
      if (!firebaseUser) {
        setUser(null);
        setAuthChecking(false);
        router.replace('/login');
      } else {
        setUser(firebaseUser);
        setAuthChecking(false);
      }
    });
    return () => unsubscribe();
  }, [router]);

  // Real-time listeners for the client's leads and bookings (matched by userId or email)
  useEffect(() => {
    if (!isFirebaseConfigured || !user) return;

    const userEmailLower = (user.email || '').trim().toLowerCase();
    const userUid = user.uid;

    const unsubLeads = onSnapshot(
      collection(db, 'leads'),
      (snap) => {
        const list: LeadRecord[] = [];
        snap.docs.forEach((docSnap) => {
          const data = docSnap.data();
          const docEmail = String(data.email || '').trim().toLowerCase();
          const docUid = String(data.userId || '').trim();

          if (
            (userUid && docUid === userUid) ||
            (userEmailLower && docEmail === userEmailLower)
          ) {
            const ts = data.createdAt as Timestamp | undefined;
            list.push({
              id: docSnap.id,
              userId: docUid || undefined,
              fullName: String(data.fullName || ''),
              company: String(data.company || ''),
              phone: String(data.phone || ''),
              email: data.email ? String(data.email) : undefined,
              service: String(data.service || ''),
              serviceId: data.serviceId ? String(data.serviceId) : undefined,
              servicePole: data.servicePole as ServicePole | undefined,
              budget: String(data.budget || ''),
              message: String(data.message || ''),
              status: (data.status as LeadStatus) || 'nouveau',
              source:
                data.source === 'simulateur_ia'
                  ? 'simulateur_ia'
                  : 'formulaire_web',
              notes: data.notes ? String(data.notes) : '',
              createdAt:
                ts && typeof ts.toMillis === 'function' ? ts.toMillis() : null,
            });
          }
        });

        list.sort((a, b) => (b.createdAt || 0) - (a.createdAt || 0));
        setLeads(list);
        setDataLoading(false);
      },
      () => {
        setDataLoading(false);
      }
    );

    const unsubBookings = onSnapshot(
      collection(db, 'bookings'),
      (snap) => {
        const list: BookingRecord[] = [];
        snap.docs.forEach((docSnap) => {
          const data = docSnap.data();
          if (data.status === 'bloque' || data.isBlocked) return;

          const docEmail = String(data.email || '').trim().toLowerCase();
          const docUid = String(data.userId || '').trim();

          if (
            (userUid && docUid === userUid) ||
            (userEmailLower && docEmail === userEmailLower)
          ) {
            const ts = data.createdAt as Timestamp | undefined;
            list.push({
              id: docSnap.id,
              userId: docUid || undefined,
              topic: String(data.topic || ''),
              date: String(data.date || ''),
              timeSlot: String(data.timeSlot || ''),
              fullName: String(data.fullName || ''),
              company: String(data.company || ''),
              phone: String(data.phone || ''),
              email: data.email ? String(data.email) : undefined,
              channel: (data.channel as BookingChannel) || 'google_meet',
              notes: data.notes ? String(data.notes) : '',
              status: (data.status as BookingStatus) || 'confirme',
              createdAt:
                ts && typeof ts.toMillis === 'function' ? ts.toMillis() : null,
            });
          }
        });

        list.sort((a, b) =>
          `${b.date} ${b.timeSlot}`.localeCompare(`${a.date} ${a.timeSlot}`)
        );
        setBookings(list);
      },
      () => {
        // Ignore error
      }
    );

    return () => {
      unsubLeads();
      unsubBookings();
    };
  }, [user]);

  const budgetOptions = useMemo(
    () => [
      {
        id: 'starter',
        label: `< ${formatPrice(10000)} (${
          isAr ? 'مشروع أولي / تدقيق' : 'Projet Starter / Audit'
        })`,
      },
      {
        id: 'medium',
        label: `${formatPrice(10000)} - ${formatPrice(25000)} (${
          isAr ? 'نشر قياسي' : 'Déploiement Standard'
        })`,
      },
      {
        id: 'pro',
        label: `${formatPrice(25000)} - ${formatPrice(60000)} (${
          isAr ? 'ERP / ذكاء اصطناعي متقدم' : 'ERP / IA Avancée'
        })`,
      },
      {
        id: 'enterprise',
        label: `> ${formatPrice(60000)} (${
          isAr ? 'منظومة شاملة / SaaS' : "Système d'Envergure / SaaS"
        })`,
      },
    ],
    [formatPrice, isAr]
  );

  const handleCreateProjectRequest = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user || !phone.trim()) return;

    setSubmittingLead(true);
    const selectedServiceObj = SERVICES.find((s) => s.id === serviceId);
    const serviceLabel = selectedServiceObj
      ? selectedServiceObj.title[locale] || selectedServiceObj.title.fr
      : serviceId;
    const servicePole = selectedServiceObj?.pole || 'ai';

    const selectedBudgetObj = budgetOptions.find((b) => b.id === budget);
    const formattedBudget = `${selectedBudgetObj?.label || budget} [${currency}]`;
    const resolvedName =
      user.displayName || user.email?.split('@')[0] || 'Client PSA';

    try {
      if (isFirebaseConfigured) {
        await addDoc(collection(db, 'leads'), {
          userId: user.uid,
          fullName: resolvedName,
          company: companyName.trim(),
          phone: phone.trim(),
          email: user.email || '',
          service: serviceLabel,
          serviceId,
          servicePole,
          budget: formattedBudget,
          message: message.trim(),
          status: 'nouveau',
          source: 'formulaire_web',
          notes: '',
          createdAt: serverTimestamp(),
        });
      }

      trackConversionEvent('Lead', {
        service: serviceLabel,
        service_id: serviceId,
        budget: formattedBudget,
        currency,
        source: 'client_dashboard',
      });

      setIsNewRequestOpen(false);
      setMessage('');
      setLeadCreatedToast(true);
      setTimeout(() => setLeadCreatedToast(false), 4000);
    } finally {
      setSubmittingLead(false);
    }
  };

  const handleLogout = async () => {
    await signOut(auth);
    router.replace('/login');
  };

  const toggleLanguage = () => {
    setLocaleAndCurrency(isAr ? 'fr' : 'ar', currency);
  };

  if (authChecking || !user) {
    return (
      <div
        dir={dir}
        className="min-h-screen bg-slate-50 dark:bg-[#0B0F17] flex flex-col items-center justify-center p-6"
      >
        <div className="p-6 rounded-3xl backdrop-blur-xl bg-white/85 dark:bg-slate-900/75 border border-slate-200 dark:border-slate-800 shadow-2xl flex flex-col items-center gap-4">
          <div className="w-14 h-14 rounded-2xl bg-emerald-500/15 border border-emerald-500/30 flex items-center justify-center text-emerald-600 dark:text-emerald-400">
            <ShieldCheck className="w-7 h-7 animate-pulse" />
          </div>
          <p className="text-sm font-bold text-slate-900 dark:text-white">
            {isAr
              ? 'جاري تحميل فضاء العميل الخاص بك...'
              : 'Chargement de votre Espace Client PSA...'}
          </p>
        </div>
      </div>
    );
  }

  const displayName =
    user.displayName || user.email?.split('@')[0] || 'Client PSA';
  const userInitial = (displayName[0] || 'C').toUpperCase();
  const isUserAdmin = isAdminEmail(user.email);

  const architectWhatsAppUrl = `https://wa.me/${formatWhatsAppPhone(
    contact.whatsappNumber
  )}?text=${encodeURIComponent(
    isAr
      ? `السلام عليكم Pro System Apps، أنا ${displayName} (${
          user.email || ''
        }). أتواصل معكم من فضاء العميل الخاص بي لمناقشة ملف مشروعي.`
      : `Bonjour Pro System Apps, ici ${displayName} (${
          user.email || ''
        }). Je vous contacte depuis mon Espace Client PSA pour échanger avec un architecte sur mon dossier.`
  )}`;

  const channelLabel = (ch: BookingChannel) => {
    switch (ch) {
      case 'google_meet':
        return 'Google Meet';
      case 'whatsapp_call':
        return isAr ? 'مكالمة واتساب' : 'Appel WhatsApp';
      case 'presentiel':
        return isAr ? 'حضوري (الرباط/الدار البيضاء)' : 'Présentiel (Rabat/Casa)';
      default:
        return ch;
    }
  };

  return (
    <div
      dir={dir}
      className="min-h-screen bg-slate-50 dark:bg-[#0B0F17] text-slate-800 dark:text-slate-100 flex flex-col transition-colors duration-300"
    >
      {/* Top Navbar */}
      <header className="sticky top-0 z-30 backdrop-blur-xl bg-white/85 dark:bg-[#0B0F17]/90 border-b border-slate-200 dark:border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <Link href="/" className="flex items-center gap-3 group">
              <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-[#0D9488] via-emerald-500 to-[#064E3B] p-0.5 shadow-md">
                <div className="w-full h-full bg-slate-50 dark:bg-[#0B0F17] rounded-[14px] flex items-center justify-center">
                  <Terminal className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
                </div>
              </div>
              <div>
                <div className="flex items-center gap-1.5">
                  <span className="font-black text-base text-slate-900 dark:text-white">
                    PRO SYSTEM
                  </span>
                  <span className="text-[10px] font-black uppercase px-1.5 py-0.5 rounded bg-emerald-500/15 text-emerald-700 dark:text-emerald-400 border border-emerald-500/30">
                    PORTAIL CLIENT
                  </span>
                </div>
                <span className="text-[11px] text-slate-500 dark:text-slate-400 block">
                  {user.email}
                </span>
              </div>
            </Link>
          </div>

          <div className="flex items-center gap-2.5">
            {isUserAdmin && (
              <Link
                href="/admin"
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-emerald-500/15 hover:bg-emerald-500/25 text-emerald-700 dark:text-emerald-400 border border-emerald-500/30 text-xs font-bold transition-colors"
              >
                <ShieldCheck className="w-4 h-4" />
                <span className="hidden sm:inline">
                  {isAr ? 'لوحة الإدارة' : 'Console Admin'}
                </span>
              </Link>
            )}

            <Link
              href="/"
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-slate-100 dark:bg-slate-900 hover:bg-slate-200 dark:hover:bg-slate-800 border border-slate-200 dark:border-slate-800 text-xs font-bold text-slate-700 dark:text-slate-200 transition-colors"
            >
              <ExternalLink className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
              <span className="hidden sm:inline">
                {isAr ? 'الموقع الرئيسي' : 'Site public'}
              </span>
            </Link>

            <button
              type="button"
              onClick={toggleLanguage}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-xs font-bold text-slate-700 dark:text-slate-200"
            >
              <Globe className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
              <span>{isAr ? 'FR' : 'AR'}</span>
            </button>

            <ThemeToggle />

            <button
              type="button"
              onClick={handleLogout}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-rose-500/10 hover:bg-rose-500/20 text-rose-600 dark:text-rose-400 border border-rose-500/20 text-xs font-bold transition-colors"
              title={isAr ? 'تسجيل الخروج' : 'Déconnexion'}
            >
              <LogOut className="w-4 h-4" />
              <span className="hidden sm:inline">
                {isAr ? 'خروج' : 'Déconnexion'}
              </span>
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
        {/* Welcome Hero & Quick Actions Card */}
        <div className="relative overflow-hidden rounded-3xl backdrop-blur-xl bg-white/90 dark:bg-slate-900/75 border border-slate-200/80 dark:border-emerald-500/20 shadow-xl p-6 sm:p-8">
          <div className="absolute -top-24 -right-24 w-72 h-72 bg-emerald-500/15 rounded-full blur-3xl pointer-events-none" />

          <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="flex items-start sm:items-center gap-4">
              {user.photoURL ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={user.photoURL}
                  alt={displayName}
                  className="w-16 h-16 rounded-2xl object-cover border-2 border-emerald-500/40 shadow-lg"
                />
              ) : (
                <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-[#0D9488] to-[#064E3B] text-white font-black text-2xl flex items-center justify-center shadow-lg">
                  {userInitial}
                </div>
              )}

              <div>
                <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-700 dark:text-emerald-400 text-[11px] font-bold mb-1.5">
                  <Sparkles className="w-3 h-3" />
                  <span>
                    {isAr ? 'فضاء العميل المعتمد' : 'Espace Client Sécurisé'}
                  </span>
                </div>
                <h1 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white">
                  {isAr
                    ? `مرحباً بك، ${displayName}`
                    : `Bienvenue, ${displayName}`}
                </h1>
                <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 mt-1">
                  {isAr
                    ? 'تابع حالة طلبات عروض الأسعار ومواعيد الاستشارة الخاصة بك في الوقت الفعلي.'
                    : "Suivez l'avancement de vos devis, vos consultations techniques et échangez directement avec nos architectes."}
                </p>
              </div>
            </div>

            {/* Quick Action Buttons */}
            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => setIsNewRequestOpen(true)}
                className="inline-flex items-center gap-2 px-5 py-3.5 rounded-xl bg-gradient-to-r from-[#0D9488] via-emerald-500 to-teal-600 hover:brightness-110 text-slate-950 font-black text-xs uppercase tracking-wider shadow-lg shadow-emerald-500/20 transition-all"
              >
                <Plus className="w-4 h-4" />
                <span>
                  {isAr ? 'طلب مشروع جديد' : 'Nouvelle demande de projet'}
                </span>
              </button>

              <Link
                href="/#booking"
                className="inline-flex items-center gap-2 px-4 py-3.5 rounded-xl bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-700 dark:text-emerald-400 border border-emerald-500/30 font-bold text-xs transition-colors"
              >
                <Calendar className="w-4 h-4" />
                <span>
                  {isAr ? 'حجز استشارة (30د)' : 'Réserver un RDV (30 min)'}
                </span>
              </Link>

              <a
                href={architectWhatsAppUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-3.5 rounded-xl bg-gradient-to-r from-[#128C7E] to-[#25D366] hover:brightness-110 text-white font-bold text-xs shadow-md shadow-emerald-500/15 transition-all"
              >
                <MessageCircle className="w-4 h-4" />
                <span>
                  {isAr
                    ? 'مناقشة ملفي عبر واتساب'
                    : 'Discuter sur WhatsApp avec un architecte'}
                </span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        </div>

        {leadCreatedToast && (
          <div className="p-4 rounded-2xl bg-emerald-500/15 border border-emerald-500/30 text-emerald-800 dark:text-emerald-300 text-xs font-bold flex items-center gap-2.5">
            <CheckCircle2 className="w-4 h-4 shrink-0 text-emerald-500" />
            <span>
              {isAr
                ? 'تم إرسال طلب مشروعك الجديد بنجاح! سيظهر أدناه في قائمة طلباتك.'
                : 'Votre nouvelle demande de projet a été enregistrée avec succès et transmise à nos architectes !'}
            </span>
          </div>
        )}

        {/* KPI Summary Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="p-5 rounded-2xl backdrop-blur-xl bg-white/90 dark:bg-slate-900/75 border border-slate-200/80 dark:border-slate-800 shadow-sm flex items-center justify-between">
            <div>
              <p className="text-xs text-slate-500 dark:text-slate-400 font-semibold">
                {isAr ? 'إجمالي طلبات المشاريع' : 'Mes Demandes de Devis'}
              </p>
              <p className="text-3xl font-black text-slate-900 dark:text-white mt-1">
                {leads.length}
              </p>
            </div>
            <div className="w-12 h-12 rounded-2xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-600 dark:text-emerald-400">
              <FileText className="w-6 h-6" />
            </div>
          </div>

          <div className="p-5 rounded-2xl backdrop-blur-xl bg-white/90 dark:bg-slate-900/75 border border-slate-200/80 dark:border-slate-800 shadow-sm flex items-center justify-between">
            <div>
              <p className="text-xs text-slate-500 dark:text-slate-400 font-semibold">
                {isAr ? 'مشاريع قيد الدراسة / مصادق عليها' : 'Dossiers Actifs / Validés'}
              </p>
              <p className="text-3xl font-black text-emerald-600 dark:text-emerald-400 mt-1">
                {
                  leads.filter(
                    (l) =>
                      l.status === 'en_cours' ||
                      l.status === 'devis_envoye' ||
                      l.status === 'gagne'
                  ).length
                }
              </p>
            </div>
            <div className="w-12 h-12 rounded-2xl bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center text-cyan-600 dark:text-cyan-400">
              <FolderKanban className="w-6 h-6" />
            </div>
          </div>

          <div className="p-5 rounded-2xl backdrop-blur-xl bg-white/90 dark:bg-slate-900/75 border border-slate-200/80 dark:border-slate-800 shadow-sm flex items-center justify-between">
            <div>
              <p className="text-xs text-slate-500 dark:text-slate-400 font-semibold">
                {isAr ? 'مواعيد الاستشارة' : 'Consultations Réservées'}
              </p>
              <p className="text-3xl font-black text-slate-900 dark:text-white mt-1">
                {bookings.length}
              </p>
            </div>
            <div className="w-12 h-12 rounded-2xl bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center text-indigo-600 dark:text-indigo-400">
              <Calendar className="w-6 h-6" />
            </div>
          </div>
        </div>

        {/* Two-Column Grid: My Quote Requests (leads) & My Consultations (bookings) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Column 1: Mes Demandes de Devis (leads) */}
          <div className="lg:col-span-7 rounded-3xl backdrop-blur-xl bg-white/90 dark:bg-slate-900/75 border border-slate-200/80 dark:border-slate-800 shadow-sm overflow-hidden">
            <div className="p-6 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <FileText className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
                <h2 className="text-lg font-black text-slate-900 dark:text-white">
                  {isAr
                    ? 'طلبات عروض الأسعار والمشاريع'
                    : 'Mes Demandes de Devis & Projets'}
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setIsNewRequestOpen(true)}
                className="text-xs font-bold text-emerald-600 dark:text-emerald-400 hover:underline flex items-center gap-1"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>{isAr ? 'طلب جديد' : 'Nouveau devis'}</span>
              </button>
            </div>

            <div className="p-6">
              {dataLoading ? (
                <div className="py-12 text-center text-xs text-slate-400">
                  {isAr ? 'جاري التحميل...' : 'Synchronisation de vos dossiers...'}
                </div>
              ) : leads.length === 0 ? (
                <div className="py-10 text-center space-y-4">
                  <div className="w-12 h-12 rounded-2xl bg-slate-100 dark:bg-slate-800 text-slate-400 flex items-center justify-center mx-auto">
                    <FileText className="w-6 h-6" />
                  </div>
                  <div>
                    <p className="text-sm font-bold text-slate-800 dark:text-slate-200">
                      {isAr
                        ? 'لا توجد طلبات عروض أسعار مسجلة بعد'
                        : 'Aucune demande de devis pour le moment'}
                    </p>
                    <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 max-w-md mx-auto">
                      {isAr
                        ? 'ابدأ مشروعك الرقمي الآن بإرسال طلب مملوء مسبقاً ببيانات حسابك.'
                        : 'Soumettez votre premier cahier des charges en 1 clic pour recevoir une proposition chiffrée.'}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setIsNewRequestOpen(true)}
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-emerald-500 text-slate-950 font-black text-xs"
                  >
                    <Plus className="w-4 h-4" />
                    <span>
                      {isAr ? 'إرسال طلب مشروع' : 'Soumettre une demande'}
                    </span>
                  </button>
                </div>
              ) : (
                <div className="space-y-4">
                  {leads.map((lead) => {
                    const badge =
                      LEAD_STATUS_BADGES[lead.status] ||
                      LEAD_STATUS_BADGES.nouveau;
                    const formattedDate = lead.createdAt
                      ? new Date(lead.createdAt).toLocaleDateString(
                          isAr ? 'ar-MA' : 'fr-FR',
                          {
                            day: '2-digit',
                            month: 'short',
                            year: 'numeric',
                          }
                        )
                      : isAr
                      ? 'الآن'
                      : "À l'instant";

                    const leadWaUrl = `https://wa.me/${formatWhatsAppPhone(
                      contact.whatsappNumber
                    )}?text=${encodeURIComponent(
                      isAr
                        ? `السلام عليكم Pro System Apps، أود متابعة طلبي بخصوص "${lead.service}" (المرجع PSA-${lead.id
                            .slice(0, 6)
                            .toUpperCase()}).`
                        : `Bonjour Pro System Apps, je souhaite faire le point sur ma demande "${lead.service}" (Réf: PSA-${lead.id
                            .slice(0, 6)
                            .toUpperCase()}).`
                    )}`;

                    return (
                      <div
                        key={lead.id}
                        className="p-5 rounded-2xl bg-slate-50/80 dark:bg-slate-950/60 border border-slate-200/90 dark:border-slate-800 space-y-3 hover:border-emerald-500/40 transition-colors"
                      >
                        <div className="flex flex-wrap items-start justify-between gap-2">
                          <div>
                            <span className="text-[10px] font-mono font-bold text-slate-400">
                              #PSA-{lead.id.slice(0, 6).toUpperCase()} •{' '}
                              {formattedDate}
                            </span>
                            <h3 className="text-sm font-black text-slate-900 dark:text-white mt-0.5">
                              {lead.service}
                            </h3>
                          </div>

                          <span
                            className={`px-3 py-1 rounded-full text-[11px] font-bold border ${badge.classes}`}
                          >
                            {isAr ? badge.ar : badge.fr}
                          </span>
                        </div>

                        <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                          <span className="font-mono font-bold text-emerald-700 dark:text-emerald-400">
                            {lead.budget}
                          </span>
                          {lead.company && (
                            <span className="text-slate-500">
                              {lead.company}
                            </span>
                          )}
                        </div>

                        {lead.message && (
                          <p className="text-xs text-slate-600 dark:text-slate-400 bg-white dark:bg-slate-900/80 p-3 rounded-xl border border-slate-200/70 dark:border-slate-800 line-clamp-2">
                            {lead.message}
                          </p>
                        )}

                        <div className="pt-1 flex justify-end">
                          <a
                            href={leadWaUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 text-xs font-bold text-emerald-700 dark:text-emerald-400 hover:underline"
                          >
                            <MessageCircle className="w-3.5 h-3.5" />
                            <span>
                              {isAr
                                ? 'مناقشة هذا الطلب عبر واتساب'
                                : 'Discuter de ce dossier sur WhatsApp'}
                            </span>
                          </a>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          </div>

          {/* Column 2: Mes Rendez-vous & Consultations (bookings) */}
          <div className="lg:col-span-5 rounded-3xl backdrop-blur-xl bg-white/90 dark:bg-slate-900/75 border border-slate-200/80 dark:border-slate-800 shadow-sm overflow-hidden">
            <div className="p-6 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <Calendar className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
                <h2 className="text-lg font-black text-slate-900 dark:text-white">
                  {isAr ? 'مواعيد الاستشارة الخاصة بي' : 'Mes Rendez-vous'}
                </h2>
              </div>
              <Link
                href="/#booking"
                className="text-xs font-bold text-emerald-600 dark:text-emerald-400 hover:underline flex items-center gap-1"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>{isAr ? 'حجز موعد' : 'Réserver'}</span>
              </Link>
            </div>

            <div className="p-6">
              {dataLoading ? (
                <div className="py-12 text-center text-xs text-slate-400">
                  {isAr ? 'جاري التحميل...' : 'Chargement des rendez-vous...'}
                </div>
              ) : bookings.length === 0 ? (
                <div className="py-10 text-center space-y-4">
                  <div className="w-12 h-12 rounded-2xl bg-slate-100 dark:bg-slate-800 text-slate-400 flex items-center justify-center mx-auto">
                    <Clock className="w-6 h-6" />
                  </div>
                  <div>
                    <p className="text-sm font-bold text-slate-800 dark:text-slate-200">
                      {isAr
                        ? 'لا توجد مواعيد استشارة محجوزة'
                        : 'Aucune consultation planifiée'}
                    </p>
                    <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                      {isAr
                        ? 'احجز استشارة مجانية لمدة 30 دقيقة مع مهندس حلول PSA.'
                        : 'Planifiez un appel gratuit de 30 minutes (Google Meet ou WhatsApp) avec un architecte PSA.'}
                    </p>
                  </div>
                  <Link
                    href="/#booking"
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-emerald-500/15 text-emerald-700 dark:text-emerald-400 border border-emerald-500/30 font-bold text-xs"
                  >
                    <Calendar className="w-4 h-4" />
                    <span>
                      {isAr
                        ? 'حجز استشارة مجانية'
                        : 'Réserver une consultation (30 min)'}
                    </span>
                  </Link>
                </div>
              ) : (
                <div className="space-y-4">
                  {bookings.map((b) => {
                    const stBadge =
                      BOOKING_STATUS_BADGES[b.status] ||
                      BOOKING_STATUS_BADGES.confirme;

                    return (
                      <div
                        key={b.id}
                        className="p-4 rounded-2xl bg-slate-50/80 dark:bg-slate-950/60 border border-slate-200/90 dark:border-slate-800 space-y-2.5"
                      >
                        <div className="flex items-start justify-between gap-2">
                          <h3 className="text-xs sm:text-sm font-black text-slate-900 dark:text-white">
                            {b.topic}
                          </h3>
                          <span
                            className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold border shrink-0 ${stBadge.classes}`}
                          >
                            {isAr ? stBadge.ar : stBadge.fr}
                          </span>
                        </div>

                        <div className="flex items-center gap-2 text-xs font-mono font-bold text-emerald-700 dark:text-emerald-400">
                          <Clock className="w-3.5 h-3.5" />
                          <span>
                            {b.date} • {b.timeSlot} (GMT+1)
                          </span>
                        </div>

                        <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400 pt-1">
                          <span className="inline-flex items-center gap-1.5 font-semibold">
                            {b.channel === 'google_meet' ? (
                              <Video className="w-3.5 h-3.5 text-emerald-500" />
                            ) : b.channel === 'whatsapp_call' ? (
                              <MessageCircle className="w-3.5 h-3.5 text-emerald-500" />
                            ) : (
                              <MapPin className="w-3.5 h-3.5 text-emerald-500" />
                            )}
                            {channelLabel(b.channel)}
                          </span>

                          <span className="font-mono text-[10px]">
                            #RDV-{b.id.slice(0, 5).toUpperCase()}
                          </span>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          </div>
        </div>
      </main>

      {/* Modal: Nouvelle Demande de Projet Préremplie */}
      {isNewRequestOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/65 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setIsNewRequestOpen(false)}
        >
          <div
            className="w-full max-w-lg rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-2xl p-6 sm:p-8 space-y-5"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-800 pb-4">
              <div>
                <h3 className="text-lg font-black text-slate-900 dark:text-white">
                  {isAr
                    ? 'طلب مشروع أو عرض سعر جديد'
                    : 'Nouvelle demande de projet'}
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  {displayName} ({user.email})
                </p>
              </div>
              <button
                type="button"
                onClick={() => setIsNewRequestOpen(false)}
                className="p-2 rounded-xl text-slate-400 hover:text-slate-700 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleCreateProjectRequest} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1.5">
                    {isAr ? 'رقم الهاتف / واتساب *' : 'Téléphone / WhatsApp *'}
                  </label>
                  <input
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+212 6 XX XX XX XX"
                    className="w-full px-4 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-300 dark:border-slate-700 text-sm text-slate-900 dark:text-white focus:border-emerald-500 focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1.5">
                    {isAr ? 'الشركة (اختياري)' : 'Entreprise (optionnel)'}
                  </label>
                  <input
                    type="text"
                    value={companyName}
                    onChange={(e) => setCompanyName(e.target.value)}
                    placeholder="Atlas Tech"
                    className="w-full px-4 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-300 dark:border-slate-700 text-sm text-slate-900 dark:text-white focus:border-emerald-500 focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1.5">
                  {isAr ? 'الخدمة المطلوبة' : 'Service souhaité'}
                </label>
                <select
                  value={serviceId}
                  onChange={(e) => setServiceId(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-300 dark:border-slate-700 text-sm text-slate-900 dark:text-white focus:border-emerald-500 focus:outline-none"
                >
                  {SERVICES.map((s) => (
                    <option key={s.id} value={s.id}>
                      {s.title[locale] || s.title.fr}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1.5">
                  {isAr ? 'الميزانية التقديرية' : 'Budget estimé'}
                </label>
                <select
                  value={budget}
                  onChange={(e) => setBudget(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-300 dark:border-slate-700 text-sm text-slate-900 dark:text-white focus:border-emerald-500 focus:outline-none"
                >
                  {budgetOptions.map((b) => (
                    <option key={b.id} value={b.id}>
                      {b.label}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1.5">
                  {isAr ? 'تفاصيل المشروع' : 'Détails de votre besoin'}
                </label>
                <textarea
                  rows={3}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder={
                    isAr
                      ? 'اشرح باختصار أهدافك والجدول الزمني...'
                      : 'Décrivez vos objectifs, fonctionnalités souhaitées et délais...'
                  }
                  className="w-full px-4 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-300 dark:border-slate-700 text-sm text-slate-900 dark:text-white focus:border-emerald-500 focus:outline-none"
                />
              </div>

              <div className="pt-2 flex items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setIsNewRequestOpen(false)}
                  className="px-4 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 text-xs font-bold text-slate-600 dark:text-slate-300"
                >
                  {isAr ? 'إلغاء' : 'Annuler'}
                </button>
                <button
                  type="submit"
                  disabled={submittingLead}
                  className="inline-flex items-center gap-2 px-6 py-2.5 rounded-xl bg-gradient-to-r from-[#0D9488] to-emerald-500 text-slate-950 font-black text-xs uppercase tracking-wider shadow-lg shadow-emerald-500/20 disabled:opacity-50"
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>
                    {submittingLead
                      ? isAr
                        ? 'جاري الإرسال...'
                        : 'Envoi...'
                      : isAr
                      ? 'إرسال الطلب'
                      : 'Envoyer ma demande'}
                  </span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
