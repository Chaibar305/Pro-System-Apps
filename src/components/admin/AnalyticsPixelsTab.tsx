'use client';

import React, { useState, useEffect } from 'react';
import { doc, onSnapshot, setDoc, serverTimestamp } from 'firebase/firestore';
import { db, isFirebaseConfigured } from '@/lib/firebase';
import {
  DEFAULT_TRACKING_SETTINGS,
  trackConversionEvent,
} from '@/components/TrackingScripts';
import { ConversionEventType, TrackingSettings } from '@/types';
import {
  BarChart3,
  Share2,
  Code2,
  Plus,
  Trash2,
  Save,
  CheckCircle2,
  AlertCircle,
  Sparkles,
  Zap,
} from 'lucide-react';

interface AnalyticsPixelsTabProps {
  isAr: boolean;
}

type YouCanSubTab = 'google' | 'social_pixels' | 'custom_js';
type SocialPlatform = 'facebook' | 'snapchat' | 'tiktok';

export default function AnalyticsPixelsTab({ isAr }: AnalyticsPixelsTabProps) {
  const [subTab, setSubTab] = useState<YouCanSubTab>('google');
  const [activeSocial, setActiveSocial] = useState<SocialPlatform>('facebook');

  const [settings, setSettings] = useState<TrackingSettings>(
    DEFAULT_TRACKING_SETTINGS
  );
  const [loading, setLoading] = useState<boolean>(isFirebaseConfigured);
  const [saving, setSaving] = useState(false);
  const [savedToast, setSavedToast] = useState(false);
  const [testToast, setTestToast] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  // Inputs for adding new tracking IDs
  const [newGoogleId, setNewGoogleId] = useState('');
  const [newSocialPixelId, setNewSocialPixelId] = useState('');

  useEffect(() => {
    if (!isFirebaseConfigured) return;

    const docRef = doc(db, 'settings', 'tracking');
    const unsubscribe = onSnapshot(
      docRef,
      (snap) => {
        if (snap.exists()) {
          const data = snap.data();
          const convType = (
            ['Lead', 'Schedule', 'Contact', 'Purchase'].includes(
              String(data.conversionType)
            )
              ? data.conversionType
              : 'Lead'
          ) as ConversionEventType;

          setSettings({
            googleTrackingIds: Array.isArray(data.googleTrackingIds)
              ? data.googleTrackingIds.map((v: unknown) => String(v || ''))
              : [],
            conversionType: convType,
            extraGoogleScript: String(data.extraGoogleScript || ''),
            facebookPixels: Array.isArray(data.facebookPixels)
              ? data.facebookPixels.map((v: unknown) => String(v || ''))
              : [],
            snapchatPixels: Array.isArray(data.snapchatPixels)
              ? data.snapchatPixels.map((v: unknown) => String(v || ''))
              : [],
            tiktokPixels: Array.isArray(data.tiktokPixels)
              ? data.tiktokPixels.map((v: unknown) => String(v || ''))
              : [],
            customHeadCode: String(data.customHeadCode || ''),
            customFooterCode: String(data.customFooterCode || ''),
          });
        }
        setLoading(false);
      },
      (err) => {
        console.error('Tracking settings listener error:', err);
        setLoading(false);
      }
    );

    return () => unsubscribe();
  }, []);

  // Handlers for Tab 1: Google Tracking IDs
  const handleAddGoogleId = () => {
    const cleaned = newGoogleId.trim();
    if (!cleaned) return;
    if (!settings.googleTrackingIds.includes(cleaned)) {
      setSettings((prev) => ({
        ...prev,
        googleTrackingIds: [...prev.googleTrackingIds, cleaned],
      }));
    }
    setNewGoogleId('');
  };

  const handleUpdateGoogleIdAt = (index: number, value: string) => {
    setSettings((prev) => {
      const next = [...prev.googleTrackingIds];
      next[index] = value;
      return { ...prev, googleTrackingIds: next };
    });
  };

  const handleRemoveGoogleId = (index: number) => {
    setSettings((prev) => ({
      ...prev,
      googleTrackingIds: prev.googleTrackingIds.filter((_, i) => i !== index),
    }));
  };

  // Handlers for Tab 2: Social Pixels (Facebook, Snapchat, TikTok)
  const getCurrentSocialList = (): string[] => {
    if (activeSocial === 'facebook') return settings.facebookPixels;
    if (activeSocial === 'snapchat') return settings.snapchatPixels;
    return settings.tiktokPixels;
  };

  const setCurrentSocialList = (nextList: string[]) => {
    setSettings((prev) => {
      if (activeSocial === 'facebook') {
        return { ...prev, facebookPixels: nextList };
      }
      if (activeSocial === 'snapchat') {
        return { ...prev, snapchatPixels: nextList };
      }
      return { ...prev, tiktokPixels: nextList };
    });
  };

  const handleAddSocialPixel = () => {
    const cleaned = newSocialPixelId.trim();
    if (!cleaned) return;
    const current = getCurrentSocialList();
    if (!current.includes(cleaned)) {
      setCurrentSocialList([...current, cleaned]);
    }
    setNewSocialPixelId('');
  };

  const handleUpdateSocialPixelAt = (index: number, value: string) => {
    const next = [...getCurrentSocialList()];
    next[index] = value;
    setCurrentSocialList(next);
  };

  const handleRemoveSocialPixel = (index: number) => {
    setCurrentSocialList(
      getCurrentSocialList().filter((_, i) => i !== index)
    );
  };

  // Save all tracking settings to Firestore `settings/tracking`
  const handleSaveTracking = async () => {
    if (!isFirebaseConfigured) return;

    setErrorMsg('');
    setSaving(true);

    // Also include any pending typed ID if user didn't click "+" first
    const finalGoogleIds = [
      ...settings.googleTrackingIds,
      ...(newGoogleId.trim() ? [newGoogleId.trim()] : []),
    ]
      .map((s) => s.trim())
      .filter(Boolean);

    const finalFb = [
      ...settings.facebookPixels,
      ...(activeSocial === 'facebook' && newSocialPixelId.trim()
        ? [newSocialPixelId.trim()]
        : []),
    ]
      .map((s) => s.trim())
      .filter(Boolean);

    const finalSnap = [
      ...settings.snapchatPixels,
      ...(activeSocial === 'snapchat' && newSocialPixelId.trim()
        ? [newSocialPixelId.trim()]
        : []),
    ]
      .map((s) => s.trim())
      .filter(Boolean);

    const finalTt = [
      ...settings.tiktokPixels,
      ...(activeSocial === 'tiktok' && newSocialPixelId.trim()
        ? [newSocialPixelId.trim()]
        : []),
    ]
      .map((s) => s.trim())
      .filter(Boolean);

    try {
      await setDoc(doc(db, 'settings', 'tracking'), {
        googleTrackingIds: finalGoogleIds,
        conversionType: settings.conversionType,
        extraGoogleScript: settings.extraGoogleScript,
        facebookPixels: finalFb,
        snapchatPixels: finalSnap,
        tiktokPixels: finalTt,
        customHeadCode: settings.customHeadCode,
        customFooterCode: settings.customFooterCode,
        updatedAt: serverTimestamp(),
      });
      setNewGoogleId('');
      setNewSocialPixelId('');
      setSavedToast(true);
      setTimeout(() => setSavedToast(false), 3500);
    } catch (err) {
      console.error('Failed to save tracking settings:', err);
      setErrorMsg(
        isAr
          ? 'حدث خطأ أثناء حفظ إعدادات التتبع والبيكسل.'
          : 'Erreur lors de la sauvegarde des paramètres analytiques & pixels.'
      );
    } finally {
      setSaving(false);
    }
  };

  const handleTestConversion = () => {
    trackConversionEvent(settings.conversionType, {
      test_mode: true,
      triggered_by: 'admin_console',
    });
    setTestToast(true);
    setTimeout(() => setTestToast(false), 3500);
  };

  return (
    <div className="space-y-6">
      {/* Header Banner */}
      <div className="p-6 rounded-3xl backdrop-blur-xl bg-white/90 dark:bg-slate-900/75 border border-slate-200/80 dark:border-slate-800 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-700 dark:text-emerald-400 text-[11px] font-bold uppercase tracking-wider mb-2">
            <Sparkles className="w-3.5 h-3.5" />
            <span>YouCan-Style Pixel Manager • settings/tracking</span>
          </span>
          <h2 className="text-xl font-black text-slate-900 dark:text-white">
            {isAr
              ? 'التحليلات وإعدادات البيكسل (Google, Meta, Snapchat, TikTok)'
              : 'Analytiques, Pixels Réseaux Sociaux & Scripts Personnalisés'}
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
            {isAr
              ? 'قم بإدارة معرفات Google Analytics وبيكسلات الإعلانات والأكواد المخصصة مع تتبع تلقائي للتحويلات.'
              : 'Gérez vos identifiants GA4/GTM, vos pixels Meta/Snapchat/TikTok et vos balises <head> / <footer>.'}
          </p>
        </div>

        <div className="flex items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={handleTestConversion}
            className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-700 dark:text-emerald-400 border border-emerald-500/30 text-xs font-bold transition-colors"
          >
            <Zap className="w-3.5 h-3.5" />
            <span>
              {isAr
                ? `اختبار الحدث (${settings.conversionType})`
                : `Tester (${settings.conversionType})`}
            </span>
          </button>

          <button
            type="button"
            onClick={handleSaveTracking}
            disabled={saving}
            className="inline-flex items-center gap-2 px-6 py-2.5 rounded-xl bg-gradient-to-r from-[#0D9488] via-emerald-500 to-teal-600 hover:brightness-110 text-slate-950 font-black text-xs uppercase tracking-wider shadow-lg shadow-emerald-500/20 transition-all disabled:opacity-50"
          >
            <Save className="w-3.5 h-3.5" />
            <span>
              {saving
                ? isAr
                  ? 'جاري الحفظ...'
                  : 'Enregistrement...'
                : isAr
                ? 'حفظ'
                : 'Enregistrer'}
            </span>
          </button>
        </div>
      </div>

      {savedToast && (
        <div className="p-4 rounded-2xl bg-emerald-500/15 border border-emerald-500/30 text-emerald-800 dark:text-emerald-300 text-xs font-bold flex items-center gap-2.5">
          <CheckCircle2 className="w-4 h-4 shrink-0 text-emerald-500" />
          <span>
            {isAr
              ? 'تم حفظ وتفعيل البيكسلات وأكواد التتبع بنجاح!'
              : 'Paramètres analytiques et pixels enregistrés et injectés en direct sur le site !'}
          </span>
        </div>
      )}

      {testToast && (
        <div className="p-4 rounded-2xl bg-cyan-500/15 border border-cyan-500/30 text-cyan-800 dark:text-cyan-300 text-xs font-bold flex items-center gap-2.5">
          <Zap className="w-4 h-4 shrink-0 text-cyan-500" />
          <span>
            {isAr
              ? `تم إرسال حدث الاختبار "${settings.conversionType}" إلى جميع البيكسلات النشطة.`
              : `Événement de conversion "${settings.conversionType}" déclenché vers tous les pixels actifs (vérifiez Pixel Helper / Tag Assistant).`}
          </span>
        </div>
      )}

      {errorMsg && (
        <div className="p-4 rounded-2xl bg-rose-500/15 border border-rose-500/30 text-rose-700 dark:text-rose-300 text-xs font-bold flex items-center gap-2.5">
          <AlertCircle className="w-4 h-4 shrink-0" />
          <span>{errorMsg}</span>
        </div>
      )}

      {/* YouCan-Style 3 Navigation Tabs */}
      <div className="rounded-3xl backdrop-blur-xl bg-white/90 dark:bg-slate-900/75 border border-slate-200/80 dark:border-slate-800 shadow-sm overflow-hidden">
        <div className="grid grid-cols-1 md:grid-cols-3 border-b border-slate-200 dark:border-slate-800 bg-slate-50/80 dark:bg-slate-950/50">
          <button
            type="button"
            onClick={() => setSubTab('google')}
            className={`py-4 px-5 flex items-center justify-center gap-2.5 text-xs sm:text-sm font-bold border-b-2 transition-all ${
              subTab === 'google'
                ? 'border-emerald-500 text-emerald-700 dark:text-emerald-400 bg-emerald-500/5'
                : 'border-transparent text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
            }`}
          >
            <BarChart3 className="w-4 h-4" />
            <span>
              {isAr
                ? '1. التحليلات والبيكسل (Google)'
                : '1. Analytiques et pixels (Google)'}
            </span>
          </button>

          <button
            type="button"
            onClick={() => setSubTab('social_pixels')}
            className={`py-4 px-5 flex items-center justify-center gap-2.5 text-xs sm:text-sm font-bold border-b-2 transition-all ${
              subTab === 'social_pixels'
                ? 'border-emerald-500 text-emerald-700 dark:text-emerald-400 bg-emerald-500/5'
                : 'border-transparent text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
            }`}
          >
            <Share2 className="w-4 h-4" />
            <span>
              {isAr
                ? '2. إعدادات البيكسل (الشبكات الاجتماعية)'
                : '2. Paramètres des pixels (Réseaux Sociaux)'}
            </span>
          </button>

          <button
            type="button"
            onClick={() => setSubTab('custom_js')}
            className={`py-4 px-5 flex items-center justify-center gap-2.5 text-xs sm:text-sm font-bold border-b-2 transition-all ${
              subTab === 'custom_js'
                ? 'border-emerald-500 text-emerald-700 dark:text-emerald-400 bg-emerald-500/5'
                : 'border-transparent text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
            }`}
          >
            <Code2 className="w-4 h-4" />
            <span>
              {isAr
                ? '3. JavaScript للبيكسل والتحليلات'
                : '3. JavaScript pour pixels et analytiques'}
            </span>
          </button>
        </div>

        {/* Tab Body */}
        <div className="p-6 sm:p-8">
          {loading ? (
            <div className="py-12 text-center text-xs text-slate-400">
              {isAr ? 'جاري التحميل...' : 'Chargement de la configuration...'}
            </div>
          ) : subTab === 'google' ? (
            /* ============================================================
               TAB 1: ANALYTIQUES ET PIXELS (GOOGLE)
               ============================================================ */
            <div className="space-y-6 max-w-3xl">
              <div>
                <h3 className="text-base font-black text-slate-900 dark:text-white">
                  {isAr
                    ? 'معرفات تتبع Google (GA4 / GTM / Google Ads)'
                    : 'Identifiants de suivi Google (GA4 / Google Tag Manager)'}
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                  {isAr
                    ? 'أضف معرفا واحدا أو أكثر مثل G-XXXXXXXXXX أو GTM-XXXXXXX أو AW-XXXXXXX.'
                    : 'Ajoutez un ou plusieurs identifiants de suivi Google (ex: G-XXXXXXXXXX, GTM-XXXXXXX ou AW-XXXXXXX).'}
                </p>

                {/* Existing Google IDs List */}
                <div className="mt-4 space-y-2.5">
                  {settings.googleTrackingIds.map((gid, idx) => (
                    <div key={idx} className="flex items-center gap-2.5">
                      <input
                        type="text"
                        dir="ltr"
                        value={gid}
                        onChange={(e) =>
                          handleUpdateGoogleIdAt(idx, e.target.value)
                        }
                        placeholder="G-XXXXXXXXXX / GTM-XXXXXXX"
                        className="flex-1 px-4 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-950/80 border border-slate-300 dark:border-slate-700 text-sm font-mono text-slate-900 dark:text-white focus:border-emerald-500 focus:outline-none"
                      />
                      <button
                        type="button"
                        onClick={() => handleRemoveGoogleId(idx)}
                        className="p-2.5 rounded-xl bg-rose-500/10 hover:bg-rose-500/20 text-rose-600 dark:text-rose-400 border border-rose-500/20 transition-colors"
                        title={isAr ? 'حذف المعرف' : 'Supprimer'}
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  ))}

                  {/* New Google ID Row */}
                  <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5 pt-1">
                    <input
                      type="text"
                      dir="ltr"
                      value={newGoogleId}
                      onChange={(e) => setNewGoogleId(e.target.value)}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter') {
                          e.preventDefault();
                          handleAddGoogleId();
                        }
                      }}
                      placeholder="Ex: G-1A2B3C4D5E ou GTM-ABC1234"
                      className="flex-1 px-4 py-3 rounded-xl bg-slate-50 dark:bg-slate-950/80 border border-slate-300 dark:border-slate-700 text-sm font-mono text-slate-900 dark:text-white focus:border-emerald-500 focus:outline-none"
                    />
                    <button
                      type="button"
                      onClick={handleAddGoogleId}
                      className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-emerald-500/15 hover:bg-emerald-500/25 text-emerald-700 dark:text-emerald-400 border border-emerald-500/30 font-bold text-xs transition-colors whitespace-nowrap"
                    >
                      <Plus className="w-4 h-4" />
                      <span>
                        {isAr
                          ? '+ إضافة معرف تتبع'
                          : '+ Ajouter un identifiant de suivi'}
                      </span>
                    </button>
                  </div>
                </div>
              </div>

              {/* Primary Conversion Event Type Selector */}
              <div className="pt-4 border-t border-slate-200 dark:border-slate-800">
                <label className="block text-sm font-black text-slate-900 dark:text-white mb-1.5">
                  {isAr
                    ? 'نوع التحويل الرئيسي (Type de conversion principal)'
                    : 'Type de conversion principal'}
                </label>
                <p className="text-xs text-slate-500 dark:text-slate-400 mb-3">
                  {isAr
                    ? 'الحدث القياسي الذي يتم إطلاقه عند إرسال طلب عرض سعر أو تأكيد موعد استشارة.'
                    : "Événement standard déclenché lors de l'envoi d'un devis ou de la réservation d'une consultation."}
                </p>

                <select
                  value={settings.conversionType}
                  onChange={(e) =>
                    setSettings({
                      ...settings,
                      conversionType: e.target.value as ConversionEventType,
                    })
                  }
                  className="w-full sm:w-80 px-4 py-3 rounded-xl bg-slate-50 dark:bg-slate-950/80 border border-slate-300 dark:border-slate-700 text-sm font-bold text-slate-900 dark:text-white focus:border-emerald-500 focus:outline-none"
                >
                  <option value="Lead">Lead (Prospect / Demande de devis)</option>
                  <option value="Schedule">
                    Schedule (Rendez-vous / Consultation)
                  </option>
                  <option value="Contact">Contact (Prise de contact)</option>
                  <option value="Purchase">Purchase (Achat / Commande)</option>
                </select>
              </div>

              {/* Extra Google Analytics Script */}
              <div className="pt-4 border-t border-slate-200 dark:border-slate-800">
                <label className="block text-sm font-black text-slate-900 dark:text-white mb-1.5">
                  {isAr
                    ? 'سكريبت Google Analytics إضافي'
                    : 'Google Analytics supplémentaire'}
                </label>
                <p className="text-xs text-slate-500 dark:text-slate-400 mb-3">
                  {isAr
                    ? 'كود JavaScript أو إعدادات gtag إضافية (اختياري).'
                    : 'Code JavaScript ou configuration gtag() supplémentaire (optionnel).'}
                </p>
                <textarea
                  rows={5}
                  dir="ltr"
                  value={settings.extraGoogleScript}
                  onChange={(e) =>
                    setSettings({
                      ...settings,
                      extraGoogleScript: e.target.value,
                    })
                  }
                  placeholder={`// Exemple :\n// gtag('set', 'linker', { 'domains': ['prosystemapps.com'] });`}
                  className="w-full px-4 py-3 rounded-2xl bg-slate-950 text-emerald-300 border border-slate-800 font-mono text-xs focus:border-emerald-500 focus:outline-none"
                />
              </div>
            </div>
          ) : subTab === 'social_pixels' ? (
            /* ============================================================
               TAB 2: PARAMÈTRES DES PIXELS (RÉSEAUX SOCIAUX)
               ============================================================ */
            <div className="space-y-6 max-w-3xl">
              {/* 3 Social Platform Cards / Selectors */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
                {[
                  {
                    id: 'facebook' as SocialPlatform,
                    title: 'Facebook Pixels',
                    subtitle: 'Meta Ads & Instagram',
                    count: settings.facebookPixels.length,
                    badgeColor:
                      'bg-blue-500/15 text-blue-600 dark:text-blue-400 border-blue-500/30',
                  },
                  {
                    id: 'snapchat' as SocialPlatform,
                    title: 'Snapchat Pixels',
                    subtitle: 'Snap Ads Manager',
                    count: settings.snapchatPixels.length,
                    badgeColor:
                      'bg-amber-500/15 text-amber-600 dark:text-amber-400 border-amber-500/30',
                  },
                  {
                    id: 'tiktok' as SocialPlatform,
                    title: 'TikTok Pixels',
                    subtitle: 'TikTok For Business',
                    count: settings.tiktokPixels.length,
                    badgeColor:
                      'bg-rose-500/15 text-rose-600 dark:text-rose-400 border-rose-500/30',
                  },
                ].map((card) => {
                  const isSelected = activeSocial === card.id;
                  return (
                    <button
                      key={card.id}
                      type="button"
                      onClick={() => {
                        setActiveSocial(card.id);
                        setNewSocialPixelId('');
                      }}
                      className={`p-4 rounded-2xl border text-start transition-all flex items-center justify-between ${
                        isSelected
                          ? 'bg-emerald-500/10 border-2 border-emerald-500 shadow-lg shadow-emerald-500/10'
                          : 'bg-slate-50 dark:bg-slate-950/60 border-slate-200 dark:border-slate-800 hover:border-emerald-500/40'
                      }`}
                    >
                      <div>
                        <div className="text-sm font-black text-slate-900 dark:text-white">
                          {card.title}
                        </div>
                        <div className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">
                          {card.subtitle}
                        </div>
                      </div>
                      <span
                        className={`px-2.5 py-1 rounded-xl text-xs font-black border ${card.badgeColor}`}
                      >
                        {card.count}
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* Active Platform Pixel List */}
              <div className="p-6 rounded-2xl bg-slate-50/70 dark:bg-slate-950/50 border border-slate-200 dark:border-slate-800 space-y-4">
                <div>
                  <h3 className="text-base font-black text-slate-900 dark:text-white">
                    {activeSocial === 'facebook'
                      ? 'Identifiants Facebook / Meta Pixel'
                      : activeSocial === 'snapchat'
                      ? 'Identifiants Snapchat Pixel'
                      : 'Identifiants TikTok Pixel'}
                  </h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                    {isAr
                      ? 'يمكنك إضافة عدة معرفات بيكسل لنفس المنصة ليتم تشغيلها تلقائياً.'
                      : 'Ajoutez un ou plusieurs identifiants de pixel pour cette plateforme. Tous les pixels ajoutés recevront PageView et les événements de conversion.'}
                  </p>
                </div>

                {/* List of Pixel IDs for selected platform */}
                <div className="space-y-2.5">
                  {getCurrentSocialList().length === 0 ? (
                    <div className="p-4 rounded-xl border border-dashed border-slate-300 dark:border-slate-800 text-xs text-slate-400 text-center">
                      {isAr
                        ? 'لم تتم إضافة أي معرف بيكسل لهذه المنصة بعد.'
                        : 'Aucun identifiant de pixel configuré pour cette plateforme.'}
                    </div>
                  ) : (
                    getCurrentSocialList().map((pid, idx) => (
                      <div key={idx} className="flex items-center gap-2.5">
                        <input
                          type="text"
                          dir="ltr"
                          value={pid}
                          onChange={(e) =>
                            handleUpdateSocialPixelAt(idx, e.target.value)
                          }
                          className="flex-1 px-4 py-2.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 text-sm font-mono text-slate-900 dark:text-white focus:border-emerald-500 focus:outline-none"
                        />
                        <button
                          type="button"
                          onClick={() => handleRemoveSocialPixel(idx)}
                          className="p-2.5 rounded-xl bg-rose-500/10 hover:bg-rose-500/20 text-rose-600 dark:text-rose-400 border border-rose-500/20 transition-colors"
                          title={isAr ? 'حذف' : 'Supprimer'}
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    ))
                  )}

                  {/* Add New Social Pixel Input */}
                  <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5 pt-2">
                    <input
                      type="text"
                      dir="ltr"
                      value={newSocialPixelId}
                      onChange={(e) => setNewSocialPixelId(e.target.value)}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter') {
                          e.preventDefault();
                          handleAddSocialPixel();
                        }
                      }}
                      placeholder={
                        activeSocial === 'facebook'
                          ? 'Ex: 123456789012345'
                          : activeSocial === 'snapchat'
                          ? 'Ex: a1b2c3d4-e5f6-7890-abcd-ef1234567890'
                          : 'Ex: C1234567890ABCDEF'
                      }
                      className="flex-1 px-4 py-3 rounded-xl bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 text-sm font-mono text-slate-900 dark:text-white focus:border-emerald-500 focus:outline-none"
                    />
                    <button
                      type="button"
                      onClick={handleAddSocialPixel}
                      className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-emerald-500/15 hover:bg-emerald-500/25 text-emerald-700 dark:text-emerald-400 border border-emerald-500/30 font-bold text-xs transition-colors whitespace-nowrap"
                    >
                      <Plus className="w-4 h-4" />
                      <span>
                        {isAr
                          ? '+ إضافة معرف تتبع'
                          : '+ Ajouter un identifiant de suivi'}
                      </span>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ) : (
            /* ============================================================
               TAB 3: JAVASCRIPT POUR PIXELS ET ANALYTIQUES (CODE PERSONNALISÉ)
               ============================================================ */
            <div className="space-y-6 max-w-4xl">
              {/* Custom Head Code */}
              <div>
                <label className="block text-base font-black text-slate-900 dark:text-white mb-1">
                  {isAr
                    ? 'كود الترويسة الإضافي (Code d’en-tête supplémentaire — <head>)'
                    : "Code d'en-tête supplémentaire (<head>)"}
                </label>
                <p className="text-xs text-slate-500 dark:text-slate-400 mb-3">
                  {isAr
                    ? 'يتم حقن هذا الكود داخل وسم <head> (مثال: meta verification لـ Facebook أو Google Search Console أو سكريبتات خارجية).'
                    : 'Injecté automatiquement dans la balise <head> du site public (ex: <meta name="facebook-domain-verification" content="..." />, Clarity, Hotjar, etc.).'}
                </p>
                <textarea
                  rows={7}
                  dir="ltr"
                  value={settings.customHeadCode}
                  onChange={(e) =>
                    setSettings({ ...settings, customHeadCode: e.target.value })
                  }
                  placeholder={`<!-- Exemple de vérification de domaine Meta ou script tiers -->\n<meta name="facebook-domain-verification" content="votre_code_verification" />`}
                  className="w-full px-4 py-3.5 rounded-2xl bg-slate-950 text-emerald-300 border border-slate-800 font-mono text-xs leading-relaxed focus:border-emerald-500 focus:outline-none"
                />
              </div>

              {/* Custom Footer Code */}
              <div className="pt-4 border-t border-slate-200 dark:border-slate-800">
                <label className="block text-base font-black text-slate-900 dark:text-white mb-1">
                  {isAr
                    ? 'كود تذييل الصفحة الإضافي (Code de pied de page supplémentaire — قبل </body>)'
                    : 'Code de pied de page supplémentaire (avant </body>)'}
                </label>
                <p className="text-xs text-slate-500 dark:text-slate-400 mb-3">
                  {isAr
                    ? 'يتم حقن هذا الكود قبل إغلاق وسم </body> في أسفل الصفحة.'
                    : 'Injecté juste avant la fermeture de la balise </body> (ex: widgets de chat, scripts analytiques différés, etc.).'}
                </p>
                <textarea
                  rows={7}
                  dir="ltr"
                  value={settings.customFooterCode}
                  onChange={(e) =>
                    setSettings({
                      ...settings,
                      customFooterCode: e.target.value,
                    })
                  }
                  placeholder={`<!-- Exemple de script de pied de page -->\n<script>\n  console.log("PSA Custom Footer Analytics Ready");\n</script>`}
                  className="w-full px-4 py-3.5 rounded-2xl bg-slate-950 text-emerald-300 border border-slate-800 font-mono text-xs leading-relaxed focus:border-emerald-500 focus:outline-none"
                />
              </div>
            </div>
          )}

          {/* Bottom Save Action */}
          <div className="mt-8 pt-5 border-t border-slate-200 dark:border-slate-800 flex justify-end">
            <button
              type="button"
              onClick={handleSaveTracking}
              disabled={saving}
              className="inline-flex items-center gap-2 px-8 py-3.5 rounded-xl bg-gradient-to-r from-[#0D9488] via-emerald-500 to-teal-600 hover:brightness-110 text-slate-950 font-black text-xs uppercase tracking-wider shadow-lg shadow-emerald-500/20 transition-all disabled:opacity-50"
            >
              <Save className="w-4 h-4" />
              <span>
                {saving
                  ? isAr
                    ? 'جاري الحفظ...'
                    : 'Enregistrement en cours...'
                  : isAr
                  ? 'حفظ إعدادات التحليلات والبيكسل'
                  : 'Enregistrer les configurations'}
              </span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
