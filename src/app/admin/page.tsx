'use client';

import React, { useState, useEffect, useMemo } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { signOut, type User } from 'firebase/auth';
import {
  collection,
  query,
  orderBy,
  onSnapshot,
  doc,
  updateDoc,
  type Timestamp,
} from 'firebase/firestore';
import { auth, db, isFirebaseConfigured } from '@/lib/firebase';
import { buildLeadWhatsAppUrl } from '@/lib/whatsapp';
import { useLocale } from '@/context/LocaleContext';
import ProtectedRoute from '@/components/admin/ProtectedRoute';
import LeadDetailsModal from '@/components/admin/LeadDetailsModal';
import ServiceManagerTab from '@/components/admin/ServiceManagerTab';
import BookingsManagerTab from '@/components/admin/BookingsManagerTab';
import ContactSettingsTab from '@/components/admin/ContactSettingsTab';
import AnalyticsPixelsTab from '@/components/admin/AnalyticsPixelsTab';
import ThemeToggle from '@/components/ThemeToggle';
import { LeadRecord, LeadStatus, ServicePole } from '@/types';
import { SERVICES } from '@/data/services';
import {
  LayoutDashboard,
  Users,
  Layers,
  Calendar,
  Phone,
  BarChart3,
  LogOut,
  ExternalLink,
  Search,
  Download,
  MessageCircle,
  Eye,
  Menu,
  X,
  TrendingUp,
  Inbox,
  Clock,
  CheckCircle2,
  Terminal,
  Globe,
  Sparkles,
} from 'lucide-react';

type AdminTab =
  | 'overview'
  | 'leads'
  | 'bookings'
  | 'services'
  | 'contact'
  | 'analytics';

const STATUS_BADGE_MAP: Record<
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
    ar: 'قيد المعالجة',
    classes:
      'bg-amber-500/15 text-amber-700 dark:text-amber-300 border-amber-500/30',
  },
  devis_envoye: {
    fr: 'Devis envoyé',
    ar: 'تم إرسال العرض',
    classes: 'bg-cyan-500/15 text-cyan-700 dark:text-cyan-400 border-cyan-500/30',
  },
  gagne: {
    fr: 'Gagné',
    ar: 'مربوح',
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

function inferPoleFromLead(lead: LeadRecord): ServicePole | 'other' {
  if (lead.servicePole) return lead.servicePole;
  if (lead.serviceId) {
    const found = SERVICES.find((s) => s.id === lead.serviceId);
    if (found) return found.pole;
  }
  const sLower = (lead.service || '').toLowerCase();
  if (sLower.includes('ia') || sLower.includes('n8n') || sLower.includes('whatsapp') || sLower.includes('rag') || sLower.includes('الذكاء')) {
    return 'ai';
  }
  if (sLower.includes('erp') || sLower.includes('crm') || sLower.includes('pos') || sLower.includes('logiciel') || sLower.includes('البرمجيات')) {
    return 'software';
  }
  if (sLower.includes('web') || sLower.includes('mobile') || sLower.includes('commerce') || sLower.includes('mvp') || sLower.includes('الويب')) {
    return 'web-mobile';
  }
  if (sLower.includes('cloud') || sLower.includes('héberg') || sLower.includes('sécur') || sLower.includes('السحابة')) {
    return 'cloud';
  }
  return 'other';
}

function AdminDashboardContent({ user }: { user: User }) {
  const router = useRouter();
  const { locale, currency, setLocaleAndCurrency, dir } = useLocale();
  const isAr = locale === 'ar';

  const [activeTab, setActiveTab] = useState<AdminTab>('overview');
  const [isMobileSidebarOpen, setIsMobileSidebarOpen] = useState(false);

  // Leads state
  const [leads, setLeads] = useState<LeadRecord[]>([]);
  const [leadsLoading, setLeadsLoading] = useState(isFirebaseConfigured);
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<LeadStatus | 'all'>('all');
  const [poleFilter, setPoleFilter] = useState<ServicePole | 'all'>('all');
  const [selectedLeadId, setSelectedLeadId] = useState<string | null>(null);

  const selectedLead = useMemo(
    () => leads.find((l) => l.id === selectedLeadId) || null,
    [leads, selectedLeadId]
  );

  // Real-time Firestore listener on `leads`
  useEffect(() => {
    if (!isFirebaseConfigured) return;

    const q = query(collection(db, 'leads'), orderBy('createdAt', 'desc'));
    const unsubscribe = onSnapshot(
      q,
      (snapshot) => {
        const list: LeadRecord[] = snapshot.docs.map((docSnap) => {
          const data = docSnap.data();
          const ts = data.createdAt as Timestamp | undefined;
          return {
            id: docSnap.id,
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
            source: data.source === 'simulateur_ia' ? 'simulateur_ia' : 'formulaire_web',
            notes: data.notes ? String(data.notes) : '',
            createdAt: ts && typeof ts.toMillis === 'function' ? ts.toMillis() : null,
          };
        });
        setLeads(list);
        setLeadsLoading(false);
      },
      (err) => {
        console.error('Firestore leads listener error:', err);
        setLeadsLoading(false);
      }
    );

    return () => unsubscribe();
  }, []);

  // Real-time KPIs
  const kpis = useMemo(() => {
    const total = leads.length;
    const nouveaux = leads.filter((l) => l.status === 'nouveau').length;
    const activeQuotes = leads.filter(
      (l) => l.status === 'en_cours' || l.status === 'devis_envoye'
    ).length;
    const won = leads.filter((l) => l.status === 'gagne').length;
    const conversionRate = total > 0 ? Math.round((won / total) * 100) : 0;

    return { total, nouveaux, activeQuotes, won, conversionRate };
  }, [leads]);

  // Filtered Leads for CRM table
  const filteredLeads = useMemo(() => {
    const qLower = searchQuery.trim().toLowerCase();
    return leads.filter((lead) => {
      const matchesSearch =
        !qLower ||
        lead.fullName.toLowerCase().includes(qLower) ||
        lead.company.toLowerCase().includes(qLower) ||
        lead.phone.toLowerCase().includes(qLower);

      const matchesStatus = statusFilter === 'all' || lead.status === statusFilter;
      const matchesPole =
        poleFilter === 'all' || inferPoleFromLead(lead) === poleFilter;

      return matchesSearch && matchesStatus && matchesPole;
    });
  }, [leads, searchQuery, statusFilter, poleFilter]);

  const handleStatusChange = async (leadId: string, newStatus: LeadStatus) => {
    await updateDoc(doc(db, 'leads', leadId), { status: newStatus });
  };

  const handleExportCSV = () => {
    const headers = [
      'ID',
      'Nom Complet',
      'Entreprise',
      'Téléphone',
      'Email',
      'Service',
      'Budget',
      'Statut',
      'Source',
      'Date',
      'Message',
    ];

    const escapeCsv = (val: string) => `"${(val || '').replace(/"/g, '""')}"`;

    const rows = filteredLeads.map((l) => [
      escapeCsv(l.id),
      escapeCsv(l.fullName),
      escapeCsv(l.company),
      escapeCsv(l.phone),
      escapeCsv(l.email || ''),
      escapeCsv(l.service),
      escapeCsv(l.budget),
      escapeCsv(l.status),
      escapeCsv(l.source),
      escapeCsv(l.createdAt ? new Date(l.createdAt).toISOString() : ''),
      escapeCsv(l.message),
    ]);

    // UTF-8 BOM so Excel parses French accents & Arabic characters properly
    const csvContent =
      '\uFEFF' + [headers.join(','), ...rows.map((r) => r.join(','))].join('\n');

    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `psa-leads-${new Date().toISOString().slice(0, 10)}.csv`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const handleLogout = async () => {
    await signOut(auth);
    router.replace('/admin/login');
  };

  const toggleLanguage = () => {
    setLocaleAndCurrency(isAr ? 'fr' : 'ar', currency);
  };

  const navItems: {
    id: AdminTab;
    labelFr: string;
    labelAr: string;
    icon: React.ComponentType<{ className?: string }>;
    badge?: number;
  }[] = [
    {
      id: 'overview',
      labelFr: "Vue d'ensemble",
      labelAr: 'نظرة عامة',
      icon: LayoutDashboard,
    },
    {
      id: 'leads',
      labelFr: 'Prospects & Devis',
      labelAr: 'العملاء وطلبات العروض',
      icon: Users,
      badge: kpis.nouveaux,
    },
    {
      id: 'bookings',
      labelFr: 'Réservations & RDV',
      labelAr: 'الحجوزات والمواعيد',
      icon: Calendar,
    },
    {
      id: 'services',
      labelFr: 'Services & Tarifs',
      labelAr: 'الخدمات والأسعار',
      icon: Layers,
    },
    {
      id: 'contact',
      labelFr: 'Canaux & Contact PSA',
      labelAr: 'قنوات الاتصال PSA',
      icon: Phone,
    },
    {
      id: 'analytics',
      labelFr: 'Analytiques & Pixels',
      labelAr: 'التحليلات والبيكسل',
      icon: BarChart3,
    },
  ];

  const poleFilters: { id: ServicePole | 'all'; labelFr: string; labelAr: string }[] = [
    { id: 'all', labelFr: 'Tous les pôles', labelAr: 'كل الأقطاب' },
    { id: 'ai', labelFr: 'IA & Automation', labelAr: 'الذكاء الاصطناعي' },
    { id: 'software', labelFr: 'ERP / CRM', labelAr: 'ERP / البرمجيات' },
    { id: 'web-mobile', labelFr: 'Web & Mobile', labelAr: 'الويب والجوال' },
    { id: 'cloud', labelFr: 'Cloud', labelAr: 'السحابة والأمان' },
  ];

  return (
    <div
      dir={dir}
      className="min-h-screen bg-slate-50 dark:bg-[#0B0F17] text-slate-800 dark:text-slate-100 flex transition-colors duration-300"
    >
      {/* Mobile Sidebar Backdrop */}
      {isMobileSidebarOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/60 backdrop-blur-sm lg:hidden"
          onClick={() => setIsMobileSidebarOpen(false)}
        />
      )}

      {/* Responsive Sidebar */}
      <aside
        className={`fixed lg:sticky top-0 z-50 lg:z-30 h-screen w-68 shrink-0 bg-white/95 dark:bg-[#0F172A]/95 backdrop-blur-xl border-e border-slate-200 dark:border-slate-800 flex flex-col justify-between transition-transform duration-300 ${
          isMobileSidebarOpen
            ? 'translate-x-0'
            : isAr
            ? 'translate-x-full lg:translate-x-0'
            : '-translate-x-full lg:translate-x-0'
        }`}
      >
        <div>
          {/* Sidebar Brand */}
          <div className="h-20 px-5 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between">
            <Link href="/" className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-emerald-400 to-teal-600 p-0.5 shadow-md shadow-emerald-500/20">
                <div className="w-full h-full bg-slate-50 dark:bg-[#0B0F17] rounded-[10px] flex items-center justify-center">
                  <Terminal className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
                </div>
              </div>
              <div>
                <span className="font-black text-sm text-slate-900 dark:text-white tracking-tight block">
                  PSA ADMIN
                </span>
                <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
                  CRM & Console
                </span>
              </div>
            </Link>
            <button
              type="button"
              onClick={() => setIsMobileSidebarOpen(false)}
              className="lg:hidden p-1.5 rounded-lg text-slate-400 hover:text-slate-800 dark:hover:text-white"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Navigation Menu */}
          <nav className="p-4 space-y-1.5">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    setActiveTab(item.id);
                    setIsMobileSidebarOpen(false);
                  }}
                  className={`w-full flex items-center justify-between px-4 py-3 rounded-xl text-xs font-bold transition-all ${
                    isActive
                      ? 'bg-gradient-to-r from-emerald-500/15 to-teal-500/10 text-emerald-700 dark:text-emerald-400 border border-emerald-500/30 shadow-sm'
                      : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800/60 hover:text-slate-900 dark:hover:text-white'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <Icon className="w-4 h-4" />
                    <span>{isAr ? item.labelAr : item.labelFr}</span>
                  </div>
                  {typeof item.badge === 'number' && item.badge > 0 && (
                    <span className="px-2 py-0.5 rounded-full bg-emerald-500 text-slate-950 text-[10px] font-black">
                      {item.badge}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>
        </div>

        {/* Sidebar Bottom Links */}
        <div className="p-4 border-t border-slate-200 dark:border-slate-800 space-y-2">
          <Link
            href="/"
            className="w-full flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-slate-100 dark:bg-slate-800/80 hover:bg-slate-200 dark:hover:bg-slate-800 text-xs font-bold text-slate-700 dark:text-slate-200 transition-colors"
          >
            <ExternalLink className="w-3.5 h-3.5" />
            <span>{isAr ? 'عرض الموقع العام' : 'Voir le site public'}</span>
          </Link>

          <button
            type="button"
            onClick={handleLogout}
            className="w-full flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-rose-500/10 hover:bg-rose-500/20 text-rose-700 dark:text-rose-400 border border-rose-500/20 text-xs font-bold transition-colors"
          >
            <LogOut className="w-3.5 h-3.5" />
            <span>{isAr ? 'تسجيل الخروج' : 'Déconnexion'}</span>
          </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Top Admin Header */}
        <header className="sticky top-0 z-20 h-20 px-4 sm:px-8 bg-white/80 dark:bg-[#0B0F17]/80 backdrop-blur-xl border-b border-slate-200 dark:border-slate-800 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              onClick={() => setIsMobileSidebarOpen(true)}
              className="lg:hidden p-2 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-200"
              aria-label="Menu"
            >
              <Menu className="w-5 h-5" />
            </button>

            <div className="min-w-0">
              <h1 className="text-base sm:text-lg font-black text-slate-900 dark:text-white truncate">
                {activeTab === 'overview'
                  ? isAr
                    ? 'لوحة القيادة والمؤشرات المباشرة'
                    : "Vue d'ensemble & KPIs Temps Réel"
                  : activeTab === 'leads'
                  ? isAr
                    ? 'إدارة العملاء وطلبات عروض الأسعار'
                    : 'Gestion des Prospects (CRM Leads)'
                  : activeTab === 'bookings'
                  ? isAr
                    ? 'إدارة الحجوزات ومواعيد الاستشارات'
                    : 'Réservations & Rendez-vous (30 min)'
                  : isAr
                  ? 'إدارة الخدمات والأسعار'
                  : 'Catalogue Services & Tarifs'}
              </h1>
              <div className="flex items-center gap-2 text-[11px] text-slate-500 dark:text-slate-400">
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                <span className="truncate">{user.email}</span>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2 sm:gap-3 shrink-0">
            <button
              type="button"
              onClick={toggleLanguage}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-xs font-bold text-slate-700 dark:text-slate-200 hover:border-emerald-500/40 shadow-sm transition-colors"
            >
              <Globe className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
              <span>{isAr ? 'FR' : 'AR'}</span>
            </button>

            <ThemeToggle />

            <Link
              href="/"
              className="hidden md:inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-xs font-bold text-slate-700 dark:text-slate-200 hover:border-emerald-500/40 shadow-sm transition-colors"
            >
              <ExternalLink className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
              <span>{isAr ? 'الموقع' : 'Voir le site'}</span>
            </Link>

            <button
              type="button"
              onClick={handleLogout}
              className="hidden sm:inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-rose-500/10 hover:bg-rose-500/20 text-rose-700 dark:text-rose-400 border border-rose-500/20 text-xs font-bold transition-colors"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span>{isAr ? 'خروج' : 'Déconnexion'}</span>
            </button>
          </div>
        </header>

        {/* Main Scrollable Workspace */}
        <main className="flex-1 p-4 sm:p-6 lg:p-8 space-y-8 max-w-7xl w-full mx-auto">
          {!isFirebaseConfigured && (
            <div className="p-4 rounded-2xl bg-amber-500/10 border border-amber-500/30 text-amber-800 dark:text-amber-300 text-xs">
              <strong>{isAr ? 'ملاحظة هامة :' : 'Note de configuration :'}</strong>{' '}
              {isAr
                ? 'لم يتم ضبط مفاتيح Firebase في .env.local بعد. ستظهر البيانات المباشرة بمجرد إضافة NEXT_PUBLIC_FIREBASE_*.'
                : 'Les variables NEXT_PUBLIC_FIREBASE_* ne sont pas encore définies dans .env.local. La synchronisation temps réel Firestore s’activera automatiquement dès leur configuration.'}
            </div>
          )}

          {/* KPI Cards Row (Visible on Overview & Leads) */}
          {(activeTab === 'overview' || activeTab === 'leads') && (
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 sm:gap-6">
              <div className="p-5 rounded-2xl bg-white dark:bg-slate-900/70 border border-slate-200 dark:border-slate-800 shadow-sm">
                <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
                  <span className="font-semibold">
                    {isAr ? 'إجمالي الطلبات المستلمة' : 'Total demandes reçues'}
                  </span>
                  <div className="p-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300">
                    <Inbox className="w-4 h-4" />
                  </div>
                </div>
                <div className="text-3xl font-black text-slate-900 dark:text-white mt-2 font-mono">
                  {kpis.total}
                </div>
                <div className="text-[11px] text-slate-500 mt-1">
                  {isAr ? 'تحديث مباشر (onSnapshot)' : 'Synchronisé en direct'}
                </div>
              </div>

              <div className="p-5 rounded-2xl bg-white dark:bg-slate-900/70 border border-emerald-500/30 shadow-sm">
                <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
                  <span className="font-semibold">
                    {isAr ? 'عملاء جدد للمعالجة' : 'Nouveaux prospects'}
                  </span>
                  <div className="p-2 rounded-xl bg-emerald-500/15 text-emerald-600 dark:text-emerald-400">
                    <Sparkles className="w-4 h-4" />
                  </div>
                </div>
                <div className="text-3xl font-black text-emerald-600 dark:text-emerald-400 mt-2 font-mono">
                  {kpis.nouveaux}
                </div>
                <div className="text-[11px] text-emerald-700 dark:text-emerald-400/80 mt-1 font-medium">
                  {isAr ? 'يتطلبون اتصالاً سريعاً' : 'À traiter en priorité'}
                </div>
              </div>

              <div className="p-5 rounded-2xl bg-white dark:bg-slate-900/70 border border-slate-200 dark:border-slate-800 shadow-sm">
                <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
                  <span className="font-semibold">
                    {isAr ? 'مشاريع قيد الدراسة / عروض مرسلة' : 'En cours / Devis envoyés'}
                  </span>
                  <div className="p-2 rounded-xl bg-cyan-500/15 text-cyan-600 dark:text-cyan-400">
                    <Clock className="w-4 h-4" />
                  </div>
                </div>
                <div className="text-3xl font-black text-cyan-600 dark:text-cyan-400 mt-2 font-mono">
                  {kpis.activeQuotes}
                </div>
                <div className="text-[11px] text-slate-500 mt-1">
                  {isAr ? 'متابعة جارية' : 'Pipeline commercial actif'}
                </div>
              </div>

              <div className="p-5 rounded-2xl bg-white dark:bg-slate-900/70 border border-slate-200 dark:border-slate-800 shadow-sm">
                <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
                  <span className="font-semibold">
                    {isAr ? 'معدل التحويل (المربوحة)' : 'Taux de conversion'}
                  </span>
                  <div className="p-2 rounded-xl bg-indigo-500/15 text-indigo-600 dark:text-indigo-400">
                    <TrendingUp className="w-4 h-4" />
                  </div>
                </div>
                <div className="text-3xl font-black text-slate-900 dark:text-white mt-2 font-mono">
                  {kpis.conversionRate}%
                </div>
                <div className="text-[11px] text-slate-500 mt-1 flex items-center gap-1">
                  <CheckCircle2 className="w-3 h-3 text-emerald-500" />
                  <span>
                    {kpis.won} {isAr ? 'صفقة ناجحة' : 'dossiers gagnés'}
                  </span>
                </div>
              </div>
            </div>
          )}

          {/* Overview Extra Summary */}
          {activeTab === 'overview' && (
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* Distribution by Pole */}
              <div className="p-6 rounded-2xl bg-white dark:bg-slate-900/70 border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
                <h3 className="text-sm font-black text-slate-900 dark:text-white">
                  {isAr ? 'توزيع الطلبات حسب الأقطاب' : 'Répartition par pôle'}
                </h3>
                <div className="space-y-3">
                  {(['ai', 'software', 'web-mobile', 'cloud'] as ServicePole[]).map(
                    (poleKey) => {
                      const count = leads.filter(
                        (l) => inferPoleFromLead(l) === poleKey
                      ).length;
                      const pct =
                        leads.length > 0
                          ? Math.round((count / leads.length) * 100)
                          : 0;
                      const poleObj = poleFilters.find((p) => p.id === poleKey);
                      return (
                        <div key={poleKey} className="space-y-1.5">
                          <div className="flex items-center justify-between text-xs">
                            <span className="font-semibold text-slate-700 dark:text-slate-300">
                              {isAr ? poleObj?.labelAr : poleObj?.labelFr}
                            </span>
                            <span className="font-mono font-bold text-emerald-600 dark:text-emerald-400">
                              {count} ({pct}%)
                            </span>
                          </div>
                          <div className="h-2 rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
                            <div
                              className="h-full bg-gradient-to-r from-emerald-500 to-teal-500 rounded-full transition-all duration-500"
                              style={{ width: `${pct}%` }}
                            />
                          </div>
                        </div>
                      );
                    }
                  )}
                </div>
              </div>

              {/* Latest Leads Preview */}
              <div className="lg:col-span-2 p-6 rounded-2xl bg-white dark:bg-slate-900/70 border border-slate-200 dark:border-slate-800 shadow-sm flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-sm font-black text-slate-900 dark:text-white">
                      {isAr ? 'أحدث الطلبات الواردة' : 'Dernières demandes reçues'}
                    </h3>
                    <button
                      type="button"
                      onClick={() => setActiveTab('leads')}
                      className="text-xs font-bold text-emerald-600 dark:text-emerald-400 hover:underline"
                    >
                      {isAr ? 'عرض الكل ←' : 'Gérer tous les prospects →'}
                    </button>
                  </div>

                  {leads.length === 0 ? (
                    <div className="py-10 text-center text-xs text-slate-500">
                      {leadsLoading
                        ? isAr
                          ? 'جاري المزامنة...'
                          : 'Connexion temps réel Firestore...'
                        : isAr
                        ? 'لا توجد طلبات مسجلة حالياً.'
                        : 'Aucune demande enregistrée pour le moment.'}
                    </div>
                  ) : (
                    <div className="divide-y divide-slate-200 dark:divide-slate-800">
                      {leads.slice(0, 5).map((lead) => (
                        <div
                          key={lead.id}
                          className="py-3 flex flex-wrap items-center justify-between gap-3"
                        >
                          <div className="min-w-0">
                            <div className="text-xs font-bold text-slate-900 dark:text-white flex items-center gap-2">
                              <span>{lead.fullName}</span>
                              {lead.company && (
                                <span className="text-slate-400 font-normal">
                                  • {lead.company}
                                </span>
                              )}
                            </div>
                            <div className="text-[11px] text-slate-500 dark:text-slate-400 truncate max-w-md">
                              {lead.service}
                            </div>
                          </div>

                          <div className="flex items-center gap-2">
                            <span
                              className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold border ${
                                STATUS_BADGE_MAP[lead.status]?.classes
                              }`}
                            >
                              {isAr
                                ? STATUS_BADGE_MAP[lead.status]?.ar
                                : STATUS_BADGE_MAP[lead.status]?.fr}
                            </span>

                            <button
                              type="button"
                              onClick={() => setSelectedLeadId(lead.id)}
                              className="p-1.5 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:text-emerald-600"
                              title={isAr ? 'التفاصيل' : 'Détails'}
                            >
                              <Eye className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </div>
          )}

          {/* CRM Leads Management Table */}
          {(activeTab === 'leads' || activeTab === 'overview') && (
            <div className="rounded-2xl bg-white dark:bg-slate-900/70 border border-slate-200 dark:border-slate-800 shadow-sm overflow-hidden">
              {/* CRM Filter Toolbar */}
              <div className="p-5 border-b border-slate-200 dark:border-slate-800 space-y-4">
                <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                  {/* Search */}
                  <div className="relative flex-1 max-w-md">
                    <Search
                      className={`w-4 h-4 text-slate-400 absolute top-1/2 -translate-y-1/2 ${
                        isAr ? 'right-3.5' : 'left-3.5'
                      }`}
                    />
                    <input
                      type="text"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      placeholder={
                        isAr
                          ? 'ابحث بالاسم، الشركة أو رقم الهاتف...'
                          : 'Rechercher par nom, entreprise ou téléphone...'
                      }
                      className={`w-full py-2.5 rounded-xl bg-slate-50 dark:bg-slate-950/80 border border-slate-200 dark:border-slate-700 text-xs text-slate-900 dark:text-white placeholder-slate-400 focus:border-emerald-500 focus:outline-none ${
                        isAr ? 'pr-10 pl-4' : 'pl-10 pr-4'
                      }`}
                    />
                  </div>

                  {/* Pole Filter & Export CSV */}
                  <div className="flex flex-wrap items-center gap-2.5">
                    <select
                      value={poleFilter}
                      onChange={(e) =>
                        setPoleFilter(e.target.value as ServicePole | 'all')
                      }
                      className="px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-950/80 border border-slate-200 dark:border-slate-700 text-xs font-semibold text-slate-800 dark:text-slate-200 focus:border-emerald-500 focus:outline-none"
                    >
                      {poleFilters.map((p) => (
                        <option key={p.id} value={p.id}>
                          {isAr ? p.labelAr : p.labelFr}
                        </option>
                      ))}
                    </select>

                    <button
                      type="button"
                      onClick={handleExportCSV}
                      disabled={filteredLeads.length === 0}
                      className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-black text-xs shadow-sm transition-colors disabled:opacity-50"
                    >
                      <Download className="w-3.5 h-3.5" />
                      <span>{isAr ? 'تصدير CSV' : 'Exporter en CSV'}</span>
                    </button>
                  </div>
                </div>

                {/* Status Filter Pills */}
                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setStatusFilter('all')}
                    className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-colors ${
                      statusFilter === 'all'
                        ? 'bg-emerald-500 text-slate-950'
                        : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
                    }`}
                  >
                    {isAr ? 'الكل' : 'Tous'} ({leads.length})
                  </button>
                  {(Object.keys(STATUS_BADGE_MAP) as LeadStatus[]).map((stKey) => {
                    const count = leads.filter((l) => l.status === stKey).length;
                    const isActive = statusFilter === stKey;
                    return (
                      <button
                        key={stKey}
                        type="button"
                        onClick={() => setStatusFilter(stKey)}
                        className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-colors ${
                          isActive
                            ? 'bg-emerald-500 text-slate-950'
                            : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
                        }`}
                      >
                        {isAr ? STATUS_BADGE_MAP[stKey].ar : STATUS_BADGE_MAP[stKey].fr} (
                        {count})
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Leads Table */}
              <div className="overflow-x-auto">
                <table className="w-full text-xs text-left rtl:text-right">
                  <thead className="bg-slate-50 dark:bg-slate-950/60 border-b border-slate-200 dark:border-slate-800 text-[11px] uppercase tracking-wider text-slate-500 dark:text-slate-400">
                    <tr>
                      <th className="px-5 py-3.5">{isAr ? 'العميل والشركة' : 'Prospect & Entreprise'}</th>
                      <th className="px-4 py-3.5">{isAr ? 'الهاتف' : 'Téléphone'}</th>
                      <th className="px-4 py-3.5">{isAr ? 'الخدمة والميزانية' : 'Service & Budget'}</th>
                      <th className="px-4 py-3.5">{isAr ? 'الحالة' : 'Statut'}</th>
                      <th className="px-5 py-3.5 text-end">{isAr ? 'إجراءات سريعة' : 'Actions'}</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200 dark:divide-slate-800/70">
                    {filteredLeads.length === 0 ? (
                      <tr>
                        <td
                          colSpan={5}
                          className="px-5 py-12 text-center text-slate-500 dark:text-slate-400"
                        >
                          {leadsLoading
                            ? isAr
                              ? 'جاري تحميل قائمة العملاء...'
                              : 'Chargement des prospects...'
                            : isAr
                            ? 'لا توجد نتائج مطابقة للبحث.'
                            : 'Aucun prospect ne correspond à ces critères.'}
                        </td>
                      </tr>
                    ) : (
                      filteredLeads.map((lead) => {
                        const waUrl = buildLeadWhatsAppUrl(
                          lead.phone,
                          lead.fullName,
                          lead.service,
                          isAr ? 'ar' : 'fr'
                        );

                        return (
                          <tr
                            key={lead.id}
                            className="hover:bg-slate-50/70 dark:hover:bg-slate-800/40 transition-colors"
                          >
                            <td className="px-5 py-4">
                              <div className="font-bold text-slate-900 dark:text-white">
                                {lead.fullName}
                              </div>
                              <div className="text-[11px] text-slate-500 dark:text-slate-400">
                                {lead.company || (isAr ? 'حساب فردي' : 'Particulier / Indépendant')}
                              </div>
                              <span className="inline-block mt-1 text-[10px] px-2 py-0.5 rounded bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400">
                                {lead.source === 'simulateur_ia'
                                  ? isAr
                                    ? 'محاكي IA'
                                    : 'Simulateur IA'
                                  : isAr
                                  ? 'نموذج الويب'
                                  : 'Formulaire Web'}
                              </span>
                            </td>

                            <td className="px-4 py-4 font-mono text-slate-700 dark:text-slate-200" dir="ltr">
                              {lead.phone}
                            </td>

                            <td className="px-4 py-4 max-w-xs">
                              <div className="font-semibold text-slate-900 dark:text-white truncate">
                                {lead.service}
                              </div>
                              <div className="text-[11px] text-emerald-700 dark:text-emerald-400 font-medium mt-0.5 truncate">
                                {lead.budget}
                              </div>
                            </td>

                            <td className="px-4 py-4">
                              <select
                                value={lead.status}
                                onChange={(e) =>
                                  handleStatusChange(lead.id, e.target.value as LeadStatus)
                                }
                                className={`px-2.5 py-1.5 rounded-xl text-[11px] font-bold border focus:outline-none cursor-pointer ${
                                  STATUS_BADGE_MAP[lead.status]?.classes
                                }`}
                              >
                                {(Object.keys(STATUS_BADGE_MAP) as LeadStatus[]).map((st) => (
                                  <option
                                    key={st}
                                    value={st}
                                    className="bg-white dark:bg-slate-900 text-slate-900 dark:text-white"
                                  >
                                    {isAr
                                      ? STATUS_BADGE_MAP[st].ar
                                      : STATUS_BADGE_MAP[st].fr}
                                  </option>
                                ))}
                              </select>
                            </td>

                            <td className="px-5 py-4">
                              <div className="flex items-center justify-end gap-2">
                                <a
                                  href={waUrl}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-emerald-500/15 hover:bg-emerald-500/25 text-emerald-700 dark:text-emerald-400 border border-emerald-500/30 font-bold text-[11px] transition-colors whitespace-nowrap"
                                  title={isAr ? 'تواصل عبر واتساب' : 'Contacter sur WhatsApp'}
                                >
                                  <MessageCircle className="w-3.5 h-3.5" />
                                  <span className="hidden xl:inline">
                                    {isAr ? 'واتساب' : 'WhatsApp'}
                                  </span>
                                </a>

                                <button
                                  type="button"
                                  onClick={() => setSelectedLeadId(lead.id)}
                                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 font-bold text-[11px] transition-colors"
                                >
                                  <Eye className="w-3.5 h-3.5" />
                                  <span className="hidden xl:inline">
                                    {isAr ? 'تفاصيل' : 'Détails'}
                                  </span>
                                </button>
                              </div>
                            </td>
                          </tr>
                        );
                      })
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* Bookings & Appointments Management Tab */}
          {activeTab === 'bookings' && <BookingsManagerTab isAr={isAr} />}

          {/* Services & Tarifs Management Tab */}
          {activeTab === 'services' && <ServiceManagerTab isAr={isAr} />}

          {/* Direct Channels & Contact Settings Tab */}
          {activeTab === 'contact' && <ContactSettingsTab isAr={isAr} />}

          {/* Analytics & Pixels (YouCan Style) Tab */}
          {activeTab === 'analytics' && <AnalyticsPixelsTab isAr={isAr} />}
        </main>
      </div>

      {/* Lead Details & Notes Modal */}
      <LeadDetailsModal
        key={selectedLead?.id || 'closed'}
        lead={selectedLead}
        onClose={() => setSelectedLeadId(null)}
        isAr={isAr}
        dir={dir}
      />
    </div>
  );
}

export default function AdminDashboardPage() {
  return (
    <ProtectedRoute>
      {(user) => <AdminDashboardContent user={user} />}
    </ProtectedRoute>
  );
}
