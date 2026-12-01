'use client';

import React, { useState, useEffect, useMemo } from 'react';
import {
  collection,
  onSnapshot,
  doc,
  addDoc,
  updateDoc,
  deleteDoc,
  serverTimestamp,
  type Timestamp,
} from 'firebase/firestore';
import { db, isFirebaseConfigured } from '@/lib/firebase';
import { formatWhatsAppPhone } from '@/lib/whatsapp';
import { BookingRecord, BookingStatus, BookingChannel } from '@/types';
import { TIME_SLOTS } from '@/components/booking/ConsultationBooking';
import {
  Calendar,
  Clock,
  MessageCircle,
  Lock,
  Trash2,
  Video,
  MapPin,
  Search,
  Plus,
} from 'lucide-react';

interface BookingsManagerTabProps {
  isAr: boolean;
}

const BOOKING_STATUS_MAP: Record<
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
    fr: 'Créneau bloqué',
    ar: 'فترة محجوبة',
    classes:
      'bg-slate-200 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border-slate-300 dark:border-slate-700',
  },
};

const CHANNEL_LABELS: Record<BookingChannel, { fr: string; ar: string }> = {
  google_meet: { fr: 'Google Meet', ar: 'Google Meet' },
  whatsapp_call: { fr: 'Appel WhatsApp', ar: 'مكالمة واتساب' },
  presentiel: { fr: 'Présentiel', ar: 'حضوري' },
  blocage_admin: { fr: 'Blocage Admin', ar: 'حجب إداري' },
};

export default function BookingsManagerTab({ isAr }: BookingsManagerTabProps) {
  const [bookings, setBookings] = useState<BookingRecord[]>([]);
  const [isLoading, setIsLoading] = useState(isFirebaseConfigured);
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<BookingStatus | 'all'>('all');

  // Manual Slot Blocker State
  const [blockDate, setBlockDate] = useState('');
  const [blockSlot, setBlockSlot] = useState(TIME_SLOTS[0]);
  const [blockReason, setBlockReason] = useState('');
  const [isBlocking, setIsBlocking] = useState(false);

  useEffect(() => {
    if (!isFirebaseConfigured) return;

    const unsubscribe = onSnapshot(
      collection(db, 'bookings'),
      (snapshot) => {
        const list: BookingRecord[] = snapshot.docs.map((docSnap) => {
          const d = docSnap.data();
          const ts = d.createdAt as Timestamp | undefined;
          return {
            id: docSnap.id,
            topic: String(d.topic || ''),
            date: String(d.date || ''),
            timeSlot: String(d.timeSlot || ''),
            fullName: String(d.fullName || ''),
            company: String(d.company || ''),
            phone: String(d.phone || ''),
            email: d.email ? String(d.email) : undefined,
            channel: (d.channel as BookingChannel) || 'google_meet',
            notes: d.notes ? String(d.notes) : '',
            status: (d.status as BookingStatus) || 'confirme',
            isBlocked: Boolean(d.isBlocked),
            createdAt:
              ts && typeof ts.toMillis === 'function' ? ts.toMillis() : null,
          };
        });

        // Sort chronologically by date then timeSlot
        list.sort((a, b) => {
          const cmpDate = a.date.localeCompare(b.date);
          if (cmpDate !== 0) return cmpDate;
          return a.timeSlot.localeCompare(b.timeSlot);
        });

        setBookings(list);
        setIsLoading(false);
      },
      () => {
        setIsLoading(false);
      }
    );

    return () => unsubscribe();
  }, []);

  const filteredBookings = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return bookings.filter((b) => {
      const matchesStatus =
        statusFilter === 'all' || b.status === statusFilter;
      const matchesSearch =
        !q ||
        b.fullName.toLowerCase().includes(q) ||
        b.company.toLowerCase().includes(q) ||
        b.phone.toLowerCase().includes(q) ||
        b.topic.toLowerCase().includes(q) ||
        b.date.includes(q);
      return matchesStatus && matchesSearch;
    });
  }, [bookings, searchQuery, statusFilter]);

  const handleStatusChange = async (
    bookingId: string,
    newStatus: BookingStatus
  ) => {
    await updateDoc(doc(db, 'bookings', bookingId), { status: newStatus });
  };

  const handleDeleteBooking = async (bookingId: string) => {
    await deleteDoc(doc(db, 'bookings', bookingId));
  };

  const handleBlockSlot = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!blockDate || !blockSlot) return;

    setIsBlocking(true);
    try {
      await addDoc(collection(db, 'bookings'), {
        topic: isAr ? 'فترة محجوبة من الإدارة' : 'Créneau bloqué par Admin',
        date: blockDate,
        timeSlot: blockSlot,
        fullName: isAr ? 'حجب إداري' : 'Indisponible (Admin)',
        company: 'Pro System Apps',
        phone: '+212603660658',
        email: '',
        channel: 'blocage_admin',
        notes: blockReason.trim(),
        status: 'bloque',
        isBlocked: true,
        locale: isAr ? 'ar' : 'fr',
        createdAt: serverTimestamp(),
      });
      setBlockReason('');
    } finally {
      setIsBlocking(false);
    }
  };

  const buildBookingWhatsAppLink = (b: BookingRecord) => {
    const cleaned = formatWhatsAppPhone(b.phone);
    const channelText = isAr
      ? CHANNEL_LABELS[b.channel]?.ar
      : CHANNEL_LABELS[b.channel]?.fr;
    const msg = isAr
      ? `السلام عليكم ${b.fullName}، معكم فريق برو سيستم آبس (PSA). نؤكد معكم موعد الاستشارة حول "${b.topic}" يوم ${b.date} على الساعة ${b.timeSlot} (GMT+1) عبر ${channelText}.`
      : `Bonjour ${b.fullName}, ici l'équipe Pro System Apps (PSA). Nous vous confirmons votre rendez-vous de consultation "${b.topic}" prévu le ${b.date} à ${b.timeSlot} (GMT+1) via ${channelText}.`;
    return `https://wa.me/${cleaned}?text=${encodeURIComponent(msg)}`;
  };

  return (
    <div className="space-y-6">
      {/* Header & Manual Slot Blocker */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-5 p-6 rounded-2xl bg-white dark:bg-slate-900/70 border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
          <div className="flex items-center gap-2.5">
            <div className="p-2.5 rounded-xl bg-emerald-500/15 text-emerald-600 dark:text-emerald-400">
              <Lock className="w-4 h-4" />
            </div>
            <div>
              <h3 className="text-sm font-black text-slate-900 dark:text-white">
                {isAr
                  ? 'حجب فترة زمنية غير متاحة'
                  : 'Bloquer un créneau horaire'}
              </h3>
              <p className="text-[11px] text-slate-500 dark:text-slate-400">
                {isAr
                  ? 'سيتم تعطيل هذا التوقيت فوراً في تقويم الحجز العام.'
                  : 'Désactive instantanément ce créneau sur le calendrier public.'}
              </p>
            </div>
          </div>

          <form onSubmit={handleBlockSlot} className="space-y-3">
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-[11px] font-bold text-slate-600 dark:text-slate-300 mb-1">
                  {isAr ? 'التاريخ' : 'Date'} *
                </label>
                <input
                  type="date"
                  required
                  value={blockDate}
                  onChange={(e) => setBlockDate(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-950/80 border border-slate-300 dark:border-slate-700 text-xs text-slate-900 dark:text-white focus:border-emerald-500 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-[11px] font-bold text-slate-600 dark:text-slate-300 mb-1">
                  {isAr ? 'التوقيت (GMT+1)' : 'Créneau (GMT+1)'} *
                </label>
                <select
                  value={blockSlot}
                  onChange={(e) => setBlockSlot(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-950/80 border border-slate-300 dark:border-slate-700 text-xs font-mono font-bold text-slate-900 dark:text-white focus:border-emerald-500 focus:outline-none"
                >
                  {TIME_SLOTS.map((slot) => (
                    <option key={slot} value={slot}>
                      {slot}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div>
              <input
                type="text"
                value={blockReason}
                onChange={(e) => setBlockReason(e.target.value)}
                placeholder={
                  isAr
                    ? 'سبب الحجب (اختياري)...'
                    : 'Motif (ex: Réunion interne, déplacement)...'
                }
                className="w-full px-3.5 py-2 rounded-xl bg-slate-50 dark:bg-slate-950/80 border border-slate-300 dark:border-slate-700 text-xs text-slate-900 dark:text-white focus:border-emerald-500 focus:outline-none"
              />
            </div>

            <button
              type="submit"
              disabled={isBlocking || !blockDate}
              className="w-full inline-flex items-center justify-center gap-2 py-2.5 rounded-xl bg-slate-900 dark:bg-emerald-500 text-white dark:text-slate-950 font-black text-xs transition-all disabled:opacity-50"
            >
              <Plus className="w-4 h-4" />
              <span>
                {isBlocking
                  ? '...'
                  : isAr
                  ? 'حجب هذه الفترة'
                  : 'Verrouiller ce créneau'}
              </span>
            </button>
          </form>
        </div>

        {/* Bookings Stats & Filters */}
        <div className="lg:col-span-7 p-6 rounded-2xl bg-white dark:bg-slate-900/70 border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <h2 className="text-lg font-black text-slate-900 dark:text-white">
                {isAr
                  ? 'جدول المواعيد والاستشارات (30 دقيقة)'
                  : 'Planning des Consultations & Rendez-vous'}
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                {isAr
                  ? 'مرتبة زمنياً حسب التاريخ والساعة (توقيت المغرب GMT+1)'
                  : 'Triés chronologiquement par date et heure (Fuseau Maroc GMT+1)'}
              </p>
            </div>

            {/* Search Input */}
            <div className="relative w-full sm:w-64">
              <Search
                className={`w-3.5 h-3.5 text-slate-400 absolute top-1/2 -translate-y-1/2 ${
                  isAr ? 'right-3' : 'left-3'
                }`}
              />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={
                  isAr ? 'بحث بالاسم أو التاريخ...' : 'Nom, date, téléphone...'
                }
                className={`w-full py-2 rounded-xl bg-slate-50 dark:bg-slate-950/80 border border-slate-200 dark:border-slate-700 text-xs text-slate-900 dark:text-white focus:border-emerald-500 focus:outline-none ${
                  isAr ? 'pr-9 pl-3' : 'pl-9 pr-3'
                }`}
              />
            </div>
          </div>

          {/* Status Filter Pills */}
          <div className="flex flex-wrap items-center gap-2 pt-1">
            <button
              type="button"
              onClick={() => setStatusFilter('all')}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-colors ${
                statusFilter === 'all'
                  ? 'bg-emerald-500 text-slate-950'
                  : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300'
              }`}
            >
              {isAr ? 'الكل' : 'Tous'} ({bookings.length})
            </button>
            {(Object.keys(BOOKING_STATUS_MAP) as BookingStatus[]).map((st) => {
              const count = bookings.filter((b) => b.status === st).length;
              return (
                <button
                  key={st}
                  type="button"
                  onClick={() => setStatusFilter(st)}
                  className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-colors ${
                    statusFilter === st
                      ? 'bg-emerald-500 text-slate-950'
                      : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300'
                  }`}
                >
                  {isAr ? BOOKING_STATUS_MAP[st].ar : BOOKING_STATUS_MAP[st].fr}{' '}
                  ({count})
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Appointments Table */}
      <div className="rounded-2xl bg-white dark:bg-slate-900/70 border border-slate-200 dark:border-slate-800 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-xs text-left rtl:text-right">
            <thead className="bg-slate-50 dark:bg-slate-950/60 border-b border-slate-200 dark:border-slate-800 text-[11px] uppercase tracking-wider text-slate-500 dark:text-slate-400">
              <tr>
                <th className="px-5 py-3.5">
                  {isAr ? 'التاريخ والتوقيت' : 'Date & Créneau'}
                </th>
                <th className="px-4 py-3.5">
                  {isAr ? 'العميل والشركة' : 'Client & Entreprise'}
                </th>
                <th className="px-4 py-3.5">
                  {isAr ? 'الموضوع والقناة' : 'Sujet & Canal'}
                </th>
                <th className="px-4 py-3.5">
                  {isAr ? 'الحالة' : 'Statut'}
                </th>
                <th className="px-5 py-3.5 text-end">
                  {isAr ? 'إجراءات' : 'Actions'}
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 dark:divide-slate-800/70">
              {filteredBookings.length === 0 ? (
                <tr>
                  <td
                    colSpan={5}
                    className="px-5 py-12 text-center text-slate-500 dark:text-slate-400"
                  >
                    {isLoading
                      ? isAr
                        ? 'جاري تحميل المواعيد...'
                        : 'Chargement des rendez-vous...'
                      : isAr
                      ? 'لا توجد مواعيد مسجلة حالياً.'
                      : 'Aucun rendez-vous trouvé.'}
                  </td>
                </tr>
              ) : (
                filteredBookings.map((b) => (
                  <tr
                    key={b.id}
                    className="hover:bg-slate-50/70 dark:hover:bg-slate-800/40 transition-colors"
                  >
                    <td className="px-5 py-4 whitespace-nowrap">
                      <div className="font-mono font-black text-slate-900 dark:text-white flex items-center gap-1.5">
                        <Calendar className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
                        <span>{b.date}</span>
                      </div>
                      <div className="font-mono text-[11px] text-emerald-700 dark:text-emerald-400 font-bold mt-0.5 flex items-center gap-1.5">
                        <Clock className="w-3 h-3" />
                        <span>{b.timeSlot} (GMT+1)</span>
                      </div>
                    </td>

                    <td className="px-4 py-4">
                      <div className="font-bold text-slate-900 dark:text-white">
                        {b.fullName}
                      </div>
                      {b.company && (
                        <div className="text-[11px] text-slate-500 dark:text-slate-400">
                          {b.company}
                        </div>
                      )}
                      {!b.isBlocked && (
                        <div
                          className="font-mono text-[11px] text-slate-600 dark:text-slate-300 mt-0.5"
                          dir="ltr"
                        >
                          {b.phone}
                        </div>
                      )}
                    </td>

                    <td className="px-4 py-4 max-w-xs">
                      <div className="font-semibold text-slate-900 dark:text-white truncate">
                        {b.topic}
                      </div>
                      <div className="inline-flex items-center gap-1 text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">
                        {b.channel === 'google_meet' ? (
                          <Video className="w-3 h-3 text-emerald-500" />
                        ) : b.channel === 'presentiel' ? (
                          <MapPin className="w-3 h-3 text-emerald-500" />
                        ) : (
                          <MessageCircle className="w-3 h-3 text-emerald-500" />
                        )}
                        <span>
                          {isAr
                            ? CHANNEL_LABELS[b.channel]?.ar
                            : CHANNEL_LABELS[b.channel]?.fr}
                        </span>
                      </div>
                      {b.notes && (
                        <div className="text-[11px] text-slate-400 italic truncate mt-0.5">
                          “{b.notes}”
                        </div>
                      )}
                    </td>

                    <td className="px-4 py-4">
                      <select
                        value={b.status}
                        onChange={(e) =>
                          handleStatusChange(
                            b.id,
                            e.target.value as BookingStatus
                          )
                        }
                        className={`px-2.5 py-1.5 rounded-xl text-[11px] font-bold border focus:outline-none cursor-pointer ${
                          BOOKING_STATUS_MAP[b.status]?.classes
                        }`}
                      >
                        {(Object.keys(BOOKING_STATUS_MAP) as BookingStatus[]).map(
                          (st) => (
                            <option
                              key={st}
                              value={st}
                              className="bg-white dark:bg-slate-900 text-slate-900 dark:text-white"
                            >
                              {isAr
                                ? BOOKING_STATUS_MAP[st].ar
                                : BOOKING_STATUS_MAP[st].fr}
                            </option>
                          )
                        )}
                      </select>
                    </td>

                    <td className="px-5 py-4">
                      <div className="flex items-center justify-end gap-2">
                        {!b.isBlocked && (
                          <a
                            href={buildBookingWhatsAppLink(b)}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-emerald-500/15 hover:bg-emerald-500/25 text-emerald-700 dark:text-emerald-400 border border-emerald-500/30 font-bold text-[11px] transition-colors whitespace-nowrap"
                          >
                            <MessageCircle className="w-3.5 h-3.5" />
                            <span>WhatsApp</span>
                          </a>
                        )}

                        <button
                          type="button"
                          onClick={() => handleDeleteBooking(b.id)}
                          className="p-2 rounded-xl text-slate-400 hover:text-rose-600 dark:hover:text-rose-400 hover:bg-rose-500/10 transition-colors"
                          title={isAr ? 'حذف / إلغاء الحجب' : 'Supprimer / Débloquer'}
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
