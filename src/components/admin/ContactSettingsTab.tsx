'use client';

import React, { useState, useEffect } from 'react';
import { doc, onSnapshot, setDoc, serverTimestamp } from 'firebase/firestore';
import { db, isFirebaseConfigured } from '@/lib/firebase';
import { DEFAULT_CONTACT_SETTINGS } from '@/hooks/useContactSettings';
import { formatWhatsAppPhone } from '@/lib/whatsapp';
import { ContactSettings } from '@/types';
import {
  Phone,
  Mail,
  MapPin,
  Clock,
  MessageCircle,
  Save,
  RotateCcw,
  CheckCircle2,
  Sparkles,
  AlertCircle,
} from 'lucide-react';

interface ContactSettingsTabProps {
  isAr: boolean;
}

export default function ContactSettingsTab({ isAr }: ContactSettingsTabProps) {
  const [form, setForm] = useState<ContactSettings>(DEFAULT_CONTACT_SETTINGS);
  const [loading, setLoading] = useState<boolean>(isFirebaseConfigured);
  const [saving, setSaving] = useState(false);
  const [savedToast, setSavedToast] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  useEffect(() => {
    if (!isFirebaseConfigured) return;

    const docRef = doc(db, 'settings', 'contact');
    const unsubscribe = onSnapshot(
      docRef,
      (snap) => {
        if (snap.exists()) {
          const data = snap.data();
          setForm({
            whatsappNumber:
              String(data.whatsappNumber || '').trim() ||
              DEFAULT_CONTACT_SETTINGS.whatsappNumber,
            whatsappDisplay:
              String(data.whatsappDisplay || '').trim() ||
              DEFAULT_CONTACT_SETTINGS.whatsappDisplay,
            phoneNumbers:
              String(data.phoneNumbers || '').trim() ||
              DEFAULT_CONTACT_SETTINGS.phoneNumbers,
            email:
              String(data.email || '').trim() || DEFAULT_CONTACT_SETTINGS.email,
            address:
              String(data.address || '').trim() ||
              DEFAULT_CONTACT_SETTINGS.address,
            workingHours:
              String(data.workingHours || '').trim() ||
              DEFAULT_CONTACT_SETTINGS.workingHours,
          });
        } else {
          setForm(DEFAULT_CONTACT_SETTINGS);
        }
        setLoading(false);
      },
      (err) => {
        console.error('Contact settings listener error:', err);
        setLoading(false);
      }
    );

    return () => unsubscribe();
  }, []);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!isFirebaseConfigured) return;

    setErrorMsg('');
    setSaving(true);
    try {
      await setDoc(doc(db, 'settings', 'contact'), {
        whatsappNumber:
          form.whatsappNumber.trim() || DEFAULT_CONTACT_SETTINGS.whatsappNumber,
        whatsappDisplay:
          form.whatsappDisplay.trim() ||
          DEFAULT_CONTACT_SETTINGS.whatsappDisplay,
        phoneNumbers:
          form.phoneNumbers.trim() || DEFAULT_CONTACT_SETTINGS.phoneNumbers,
        email: form.email.trim() || DEFAULT_CONTACT_SETTINGS.email,
        address: form.address.trim() || DEFAULT_CONTACT_SETTINGS.address,
        workingHours:
          form.workingHours.trim() || DEFAULT_CONTACT_SETTINGS.workingHours,
        updatedAt: serverTimestamp(),
      });
      setSavedToast(true);
      setTimeout(() => setSavedToast(false), 3500);
    } catch (err) {
      console.error('Failed to save contact settings:', err);
      setErrorMsg(
        isAr
          ? 'تعذر حفظ معلومات الاتصال في Firestore.'
          : 'Erreur lors de la sauvegarde dans Firestore.'
      );
    } finally {
      setSaving(false);
    }
  };

  const handleResetDefaults = async () => {
    setForm(DEFAULT_CONTACT_SETTINGS);
    if (!isFirebaseConfigured) return;

    setSaving(true);
    setErrorMsg('');
    try {
      await setDoc(doc(db, 'settings', 'contact'), {
        ...DEFAULT_CONTACT_SETTINGS,
        updatedAt: serverTimestamp(),
      });
      setSavedToast(true);
      setTimeout(() => setSavedToast(false), 3500);
    } catch (err) {
      console.error('Reset defaults error:', err);
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* Header Banner */}
      <div className="p-6 rounded-3xl backdrop-blur-xl bg-white/90 dark:bg-slate-900/75 border border-slate-200/80 dark:border-slate-800 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-700 dark:text-emerald-400 text-[11px] font-bold uppercase tracking-wider mb-2">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Firestore • settings/contact</span>
          </span>
          <h2 className="text-xl font-black text-slate-900 dark:text-white">
            {isAr
              ? 'إدارة قنوات ومعلومات الاتصال المباشرة (PSA)'
              : 'Canaux Directs & Informations de Contact PSA'}
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
            {isAr
              ? 'أي تعديل هنا ينعكس فوراً في الوقت الفعلي على بطاقة الاتصال، زر الواتساب العائم وتذييل الموقع.'
              : 'Toute modification est synchronisée en temps réel sur la carte Canaux Directs PSA, le bouton WhatsApp flottant et le Footer.'}
          </p>
        </div>

        <button
          type="button"
          onClick={handleResetDefaults}
          disabled={saving}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 text-xs font-bold transition-colors shrink-0"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          <span>
            {isAr ? 'استعادة القيم الافتراضية' : 'Valeurs par défaut'}
          </span>
        </button>
      </div>

      {savedToast && (
        <div className="p-4 rounded-2xl bg-emerald-500/15 border border-emerald-500/30 text-emerald-800 dark:text-emerald-300 text-xs font-bold flex items-center gap-2.5 shadow-sm">
          <CheckCircle2 className="w-4 h-4 shrink-0 text-emerald-500" />
          <span>
            {isAr
              ? 'تم حفظ وتحديث معلومات الاتصال بنجاح على الموقع المباشر!'
              : 'Informations de contact sauvegardées et mises à jour en direct sur le site !'}
          </span>
        </div>
      )}

      {errorMsg && (
        <div className="p-4 rounded-2xl bg-rose-500/15 border border-rose-500/30 text-rose-700 dark:text-rose-300 text-xs font-bold flex items-center gap-2.5">
          <AlertCircle className="w-4 h-4 shrink-0" />
          <span>{errorMsg}</span>
        </div>
      )}

      {/* Main Grid: Edit Form + Live Preview */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Form Column */}
        <form
          onSubmit={handleSave}
          className="lg:col-span-7 p-6 sm:p-8 rounded-3xl backdrop-blur-xl bg-white/90 dark:bg-slate-900/75 border border-slate-200/80 dark:border-slate-800 shadow-sm space-y-5"
        >
          {loading ? (
            <div className="py-12 text-center text-xs text-slate-400">
              {isAr
                ? 'جاري تحميل إعدادات الاتصال...'
                : 'Chargement des paramètres de contact...'}
            </div>
          ) : (
            <>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1.5">
                    {isAr
                      ? 'رقم واتساب الدولي (بدون +)'
                      : 'Numéro WhatsApp International (wa.me)'}
                  </label>
                  <input
                    type="text"
                    required
                    dir="ltr"
                    value={form.whatsappNumber}
                    onChange={(e) =>
                      setForm({ ...form, whatsappNumber: e.target.value })
                    }
                    placeholder="212603660658"
                    className="w-full px-4 py-3 rounded-xl bg-slate-50 dark:bg-slate-950/80 border border-slate-300 dark:border-slate-700 text-sm font-mono text-slate-900 dark:text-white focus:border-emerald-500 focus:outline-none"
                  />
                  <span className="block text-[10px] text-slate-400 mt-1">
                    {isAr
                      ? 'مثال: 212603660658'
                      : 'Utilisé pour les liens https://wa.me/...'}
                  </span>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1.5">
                    {isAr
                      ? 'عرض رقم واتساب للزوار'
                      : 'Affichage WhatsApp (Format lisible)'}
                  </label>
                  <input
                    type="text"
                    required
                    dir="ltr"
                    value={form.whatsappDisplay}
                    onChange={(e) =>
                      setForm({ ...form, whatsappDisplay: e.target.value })
                    }
                    placeholder="06 03 66 06 58"
                    className="w-full px-4 py-3 rounded-xl bg-slate-50 dark:bg-slate-950/80 border border-slate-300 dark:border-slate-700 text-sm font-mono text-slate-900 dark:text-white focus:border-emerald-500 focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1.5">
                    {isAr
                      ? 'أرقام الهاتف (الخط الساخن)'
                      : 'Hotline Commerciale & Technique'}
                  </label>
                  <input
                    type="text"
                    required
                    dir="ltr"
                    value={form.phoneNumbers}
                    onChange={(e) =>
                      setForm({ ...form, phoneNumbers: e.target.value })
                    }
                    placeholder="06 03 66 06 58"
                    className="w-full px-4 py-3 rounded-xl bg-slate-50 dark:bg-slate-950/80 border border-slate-300 dark:border-slate-700 text-sm font-mono text-slate-900 dark:text-white focus:border-emerald-500 focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1.5">
                    {isAr
                      ? 'البريد الإلكتروني الرسمي'
                      : 'E-mail Général & Commercial'}
                  </label>
                  <input
                    type="email"
                    required
                    dir="ltr"
                    value={form.email}
                    onChange={(e) =>
                      setForm({ ...form, email: e.target.value })
                    }
                    placeholder="machaibare@gmail.com"
                    className="w-full px-4 py-3 rounded-xl bg-slate-50 dark:bg-slate-950/80 border border-slate-300 dark:border-slate-700 text-sm text-slate-900 dark:text-white focus:border-emerald-500 focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1.5">
                  {isAr
                    ? 'العنوان والمقر (Siège & Ateliers)'
                    : "Siège & Ateliers d'Ingénierie"}
                </label>
                <input
                  type="text"
                  required
                  value={form.address}
                  onChange={(e) =>
                    setForm({ ...form, address: e.target.value })
                  }
                  placeholder="Rabat & Casablanca, Maroc — Rayonnement National & International"
                  className="w-full px-4 py-3 rounded-xl bg-slate-50 dark:bg-slate-950/80 border border-slate-300 dark:border-slate-700 text-sm text-slate-900 dark:text-white focus:border-emerald-500 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1.5">
                  {isAr
                    ? 'أوقات العمل والدعم الفني'
                    : 'Horaires & Disponibilité Support'}
                </label>
                <input
                  type="text"
                  required
                  value={form.workingHours}
                  onChange={(e) =>
                    setForm({ ...form, workingHours: e.target.value })
                  }
                  placeholder="Lundi - Samedi : 08h30 - 19h00 | Astreinte 24/7 pour contrats d'infogérance"
                  className="w-full px-4 py-3 rounded-xl bg-slate-50 dark:bg-slate-950/80 border border-slate-300 dark:border-slate-700 text-sm text-slate-900 dark:text-white focus:border-emerald-500 focus:outline-none"
                />
              </div>

              <div className="pt-3 flex justify-end">
                <button
                  type="submit"
                  disabled={saving}
                  className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl bg-gradient-to-r from-[#0D9488] via-emerald-500 to-teal-600 hover:brightness-110 text-slate-950 font-black text-xs uppercase tracking-wider shadow-lg shadow-emerald-500/20 transition-all disabled:opacity-50"
                >
                  <Save className="w-4 h-4" />
                  <span>
                    {saving
                      ? isAr
                        ? 'جاري الحفظ...'
                        : 'Sauvegarde en cours...'
                      : isAr
                      ? 'حفظ التغييرات في Firestore'
                      : 'Sauvegarder les canaux de contact'}
                  </span>
                </button>
              </div>
            </>
          )}
        </form>

        {/* Live Card Preview Column */}
        <div className="lg:col-span-5">
          <div className="p-6 sm:p-8 rounded-3xl bg-slate-50/90 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800/90 shadow-xl space-y-6">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
                <span>
                  {isAr ? 'معاينة البطاقة المباشرة' : 'Aperçu : Canaux Directs PSA'}
                </span>
              </h3>
              <span className="px-2.5 py-0.5 rounded-full bg-emerald-500/15 text-emerald-700 dark:text-emerald-400 text-[10px] font-bold">
                LIVE
              </span>
            </div>

            {/* Direct WhatsApp Callout */}
            <div className="p-4 rounded-2xl bg-emerald-500/10 border border-emerald-500/20">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-emerald-500 text-slate-950 flex items-center justify-center font-bold shrink-0">
                  <MessageCircle className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-xs text-slate-600 dark:text-slate-400">
                    {isAr
                      ? 'هل تحتاج إلى إجابة سريعة؟'
                      : "Besoin d'une réponse rapide ?"}{' '}
                    ({form.whatsappDisplay})
                  </div>
                  <a
                    href={`https://wa.me/${formatWhatsAppPhone(
                      form.whatsappNumber
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm font-bold text-emerald-700 dark:text-emerald-400 underline"
                  >
                    {isAr
                      ? 'تحدث مباشرة عبر واتساب ←'
                      : 'Échanger directement sur WhatsApp →'}
                  </a>
                </div>
              </div>
            </div>

            {/* Contact Items */}
            <div className="space-y-4">
              <div className="flex items-start gap-3.5">
                <div className="p-2.5 rounded-xl bg-white dark:bg-slate-800 text-emerald-600 dark:text-emerald-400 border border-slate-200 dark:border-slate-700/50 shadow-sm shrink-0">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-xs text-slate-500 dark:text-slate-400">
                    {isAr
                      ? 'الخط الساخن التجاري والتقني'
                      : 'Hotline Commerciale & Technique'}
                  </div>
                  <div
                    className="text-sm font-bold text-slate-900 dark:text-white mt-0.5 font-mono"
                    dir="ltr"
                  >
                    {form.phoneNumbers}
                  </div>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <div className="p-2.5 rounded-xl bg-white dark:bg-slate-800 text-emerald-600 dark:text-emerald-400 border border-slate-200 dark:border-slate-700/50 shadow-sm shrink-0">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-xs text-slate-500 dark:text-slate-400">
                    {isAr ? 'البريد الإلكتروني العام' : 'Email Général'}
                  </div>
                  <div className="text-sm font-bold text-slate-900 dark:text-white mt-0.5">
                    {form.email}
                  </div>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <div className="p-2.5 rounded-xl bg-white dark:bg-slate-800 text-emerald-600 dark:text-emerald-400 border border-slate-200 dark:border-slate-700/50 shadow-sm shrink-0">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-xs text-slate-500 dark:text-slate-400">
                    {isAr
                      ? 'المقر وورشات الهندسة'
                      : "Siège & Ateliers d'Ingénierie"}
                  </div>
                  <div className="text-sm text-slate-700 dark:text-slate-200 mt-0.5">
                    {form.address}
                  </div>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <div className="p-2.5 rounded-xl bg-white dark:bg-slate-800 text-emerald-600 dark:text-emerald-400 border border-slate-200 dark:border-slate-700/50 shadow-sm shrink-0">
                  <Clock className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-xs text-slate-500 dark:text-slate-400">
                    {isAr ? 'توافر الدعم الفني' : 'Disponibilité Support'}
                  </div>
                  <div className="text-sm text-slate-700 dark:text-slate-200 mt-0.5">
                    {form.workingHours}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
