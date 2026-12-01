'use client';

import React, { useState } from 'react';
import { doc, updateDoc, deleteDoc } from 'firebase/firestore';
import { db } from '@/lib/firebase';
import { buildLeadWhatsAppUrl } from '@/lib/whatsapp';
import { LeadRecord, LeadStatus } from '@/types';
import {
  X,
  MessageCircle,
  Trash2,
  Save,
  Building2,
  Phone,
  Mail,
  Calendar,
  Coins,
  Sparkles,
  CheckCircle2,
  AlertTriangle,
} from 'lucide-react';

interface LeadDetailsModalProps {
  lead: LeadRecord | null;
  onClose: () => void;
  isAr: boolean;
  dir: 'ltr' | 'rtl';
}

const STATUS_OPTIONS: { value: LeadStatus; labelFr: string; labelAr: string }[] = [
  { value: 'nouveau', labelFr: 'Nouveau', labelAr: 'جديد' },
  { value: 'en_cours', labelFr: 'En cours', labelAr: 'قيد المعالجة' },
  { value: 'devis_envoye', labelFr: 'Devis envoyé', labelAr: 'تم إرسال العرض' },
  { value: 'gagne', labelFr: 'Gagné', labelAr: 'مربوح' },
  { value: 'archive', labelFr: 'Archivé', labelAr: 'مؤرشف' },
];

export default function LeadDetailsModal({
  lead,
  onClose,
  isAr,
  dir,
}: LeadDetailsModalProps) {
  const [notes, setNotes] = useState(lead?.notes || '');
  const [status, setStatus] = useState<LeadStatus>(lead?.status || 'nouveau');
  const [isSaving, setIsSaving] = useState(false);
  const [savedFeedback, setSavedFeedback] = useState(false);
  const [confirmDelete, setConfirmDelete] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);

  if (!lead) return null;

  const formattedDate = lead.createdAt
    ? new Intl.DateTimeFormat(isAr ? 'ar-MA' : 'fr-FR', {
        dateStyle: 'medium',
        timeStyle: 'short',
      }).format(new Date(lead.createdAt))
    : isAr
    ? 'الآن'
    : "À l'instant";

  const handleSave = async () => {
    setIsSaving(true);
    try {
      await updateDoc(doc(db, 'leads', lead.id), {
        notes,
        status,
      });
      setSavedFeedback(true);
      setTimeout(() => setSavedFeedback(false), 2500);
    } finally {
      setIsSaving(false);
    }
  };

  const handleDelete = async () => {
    setIsDeleting(true);
    try {
      await deleteDoc(doc(db, 'leads', lead.id));
      onClose();
    } finally {
      setIsDeleting(false);
    }
  };

  const whatsappUrl = buildLeadWhatsAppUrl(
    lead.phone,
    lead.fullName,
    lead.service,
    isAr ? 'ar' : 'fr'
  );

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/65 backdrop-blur-md"
      onClick={onClose}
      dir={dir}
      role="dialog"
      aria-modal="true"
    >
      <div
        className="w-full max-w-2xl rounded-3xl bg-white dark:bg-[#0F172A] border border-slate-200 dark:border-slate-700/80 shadow-2xl overflow-hidden text-slate-800 dark:text-slate-100 max-h-[90vh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-5 border-b border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-900/60">
          <div>
            <div className="flex items-center gap-2">
              <span className="text-[11px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-emerald-500/15 text-emerald-700 dark:text-emerald-400 border border-emerald-500/30">
                {lead.source === 'simulateur_ia'
                  ? isAr
                    ? 'محاكي الذكاء الاصطناعي'
                    : 'Simulateur IA'
                  : isAr
                  ? 'نموذج الويب'
                  : 'Formulaire Web'}
              </span>
              <span className="text-xs text-slate-500 dark:text-slate-400 font-mono">
                #{lead.id.slice(0, 8).toUpperCase()}
              </span>
            </div>
            <h3 className="text-xl font-black text-slate-900 dark:text-white mt-1.5">
              {lead.fullName}
            </h3>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="p-2 rounded-xl text-slate-400 hover:text-slate-800 dark:hover:text-white hover:bg-slate-200/60 dark:hover:bg-slate-800 transition-colors"
            aria-label="Fermer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body */}
        <div className="p-6 space-y-5 overflow-y-auto">
          {/* Quick Meta Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 text-xs">
            <div className="p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-900/70 border border-slate-200 dark:border-slate-800 flex items-center gap-3">
              <Building2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
              <div className="min-w-0">
                <span className="block text-[10px] text-slate-400 uppercase font-bold">
                  {isAr ? 'الشركة' : 'Entreprise'}
                </span>
                <span className="font-semibold text-slate-900 dark:text-white truncate block">
                  {lead.company || (isAr ? 'غير محدد' : 'Non renseignée')}
                </span>
              </div>
            </div>

            <div className="p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-900/70 border border-slate-200 dark:border-slate-800 flex items-center gap-3">
              <Phone className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
              <div className="min-w-0">
                <span className="block text-[10px] text-slate-400 uppercase font-bold">
                  {isAr ? 'الهاتف / واتساب' : 'Téléphone / WhatsApp'}
                </span>
                <span className="font-mono font-semibold text-slate-900 dark:text-white block" dir="ltr">
                  {lead.phone}
                </span>
              </div>
            </div>

            <div className="p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-900/70 border border-slate-200 dark:border-slate-800 flex items-center gap-3">
              <Mail className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
              <div className="min-w-0">
                <span className="block text-[10px] text-slate-400 uppercase font-bold">
                  {isAr ? 'البريد الإلكتروني' : 'Email'}
                </span>
                <span className="font-semibold text-slate-900 dark:text-white truncate block">
                  {lead.email || (isAr ? 'غير متوفر' : 'Non fourni')}
                </span>
              </div>
            </div>

            <div className="p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-900/70 border border-slate-200 dark:border-slate-800 flex items-center gap-3">
              <Calendar className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
              <div className="min-w-0">
                <span className="block text-[10px] text-slate-400 uppercase font-bold">
                  {isAr ? 'تاريخ الطلب' : 'Date de réception'}
                </span>
                <span className="font-semibold text-slate-900 dark:text-white block">
                  {formattedDate}
                </span>
              </div>
            </div>
          </div>

          {/* Service & Budget */}
          <div className="p-4 rounded-2xl bg-emerald-500/10 border border-emerald-500/20 grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="flex items-start gap-2.5">
              <Sparkles className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
              <div>
                <span className="block text-[10px] font-bold uppercase text-emerald-700 dark:text-emerald-400">
                  {isAr ? 'الخدمة المطلوبة' : 'Service souhaité'}
                </span>
                <span className="text-xs font-bold text-slate-900 dark:text-white">
                  {lead.service}
                </span>
              </div>
            </div>
            <div className="flex items-start gap-2.5">
              <Coins className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
              <div>
                <span className="block text-[10px] font-bold uppercase text-emerald-700 dark:text-emerald-400">
                  {isAr ? 'الميزانية التقديرية' : 'Budget estimé'}
                </span>
                <span className="text-xs font-bold text-slate-900 dark:text-white">
                  {lead.budget}
                </span>
              </div>
            </div>
          </div>

          {/* Full Message */}
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-2">
              {isAr ? 'رسالة العميل وتفاصيل المشروع' : 'Message complet du prospect'}
            </label>
            <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-950/70 border border-slate-200 dark:border-slate-800 text-xs sm:text-sm text-slate-700 dark:text-slate-200 leading-relaxed whitespace-pre-wrap">
              {lead.message || (isAr ? 'لا توجد تفاصيل إضافية.' : 'Aucun message complémentaire saisi.')}
            </div>
          </div>

          {/* Status & Internal Notes */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1.5">
                {isAr ? 'تحديث الحالة' : 'Statut du dossier'}
              </label>
              <select
                value={status}
                onChange={(e) => setStatus(e.target.value as LeadStatus)}
                className="w-full px-3.5 py-2.5 rounded-xl bg-white dark:bg-slate-950/80 border border-slate-300 dark:border-slate-700 text-xs font-semibold text-slate-900 dark:text-white focus:border-emerald-500 focus:outline-none"
              >
                {STATUS_OPTIONS.map((opt) => (
                  <option key={opt.value} value={opt.value}>
                    {isAr ? opt.labelAr : opt.labelFr}
                  </option>
                ))}
              </select>
            </div>

            <div className="sm:col-span-2">
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1.5">
                {isAr ? 'ملاحظات داخلية (لفريق PSA فقط)' : 'Notes internes (équipe PSA uniquement)'}
              </label>
              <textarea
                rows={3}
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder={
                  isAr
                    ? 'أضف ملاحظات المتابعة، موعد الاتصال أو تفاصيل العرض المرسل...'
                    : 'Ajoutez vos comptes-rendus d’appel, montant du devis envoyé...'
                }
                className="w-full px-3.5 py-2.5 rounded-xl bg-white dark:bg-slate-950/80 border border-slate-300 dark:border-slate-700 text-xs text-slate-900 dark:text-white placeholder-slate-400 focus:border-emerald-500 focus:outline-none"
              />
            </div>
          </div>
        </div>

        {/* Footer Actions */}
        <div className="px-6 py-4 border-t border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-900/60 flex flex-wrap items-center justify-between gap-3">
          {/* Delete with Confirmation */}
          {!confirmDelete ? (
            <button
              type="button"
              onClick={() => setConfirmDelete(true)}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold text-rose-600 dark:text-rose-400 hover:bg-rose-500/10 border border-rose-500/20 transition-colors"
            >
              <Trash2 className="w-3.5 h-3.5" />
              <span>{isAr ? 'حذف' : 'Supprimer'}</span>
            </button>
          ) : (
            <div className="flex items-center gap-2 bg-rose-500/10 border border-rose-500/30 px-3 py-1.5 rounded-xl">
              <AlertTriangle className="w-3.5 h-3.5 text-rose-600 dark:text-rose-400" />
              <span className="text-[11px] font-bold text-rose-700 dark:text-rose-300">
                {isAr ? 'تأكيد الحذف؟' : 'Confirmer ?'}
              </span>
              <button
                type="button"
                disabled={isDeleting}
                onClick={handleDelete}
                className="px-2.5 py-1 rounded-lg bg-rose-600 hover:bg-rose-500 text-white text-[11px] font-bold"
              >
                {isDeleting ? '...' : isAr ? 'نعم' : 'Oui'}
              </button>
              <button
                type="button"
                onClick={() => setConfirmDelete(false)}
                className="px-2 py-1 rounded-lg text-[11px] font-semibold text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-800"
              >
                {isAr ? 'إلغاء' : 'Non'}
              </button>
            </div>
          )}

          {/* Save & WhatsApp */}
          <div className="flex flex-wrap items-center gap-2.5">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-emerald-500/15 hover:bg-emerald-500/25 text-emerald-700 dark:text-emerald-400 border border-emerald-500/30 text-xs font-bold transition-colors"
            >
              <MessageCircle className="w-4 h-4" />
              <span>{isAr ? 'واتساب' : 'Contacter sur WhatsApp'}</span>
            </a>

            <button
              type="button"
              disabled={isSaving}
              onClick={handleSave}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-400 hover:to-teal-500 text-slate-950 font-black text-xs shadow-md shadow-emerald-500/20 transition-all disabled:opacity-50"
            >
              {savedFeedback ? (
                <>
                  <CheckCircle2 className="w-4 h-4" />
                  <span>{isAr ? 'تم الحفظ' : 'Enregistré'}</span>
                </>
              ) : (
                <>
                  <Save className="w-4 h-4" />
                  <span>
                    {isSaving
                      ? isAr
                        ? 'جاري الحفظ...'
                        : 'Sauvegarde...'
                      : isAr
                      ? 'حفظ التغييرات'
                      : 'Enregistrer'}
                  </span>
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
