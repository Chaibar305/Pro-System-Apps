'use client';

import React, { useState, useEffect } from 'react';
import {
  collection,
  onSnapshot,
  doc,
  setDoc,
  addDoc,
  updateDoc,
  deleteDoc,
  serverTimestamp,
} from 'firebase/firestore';
import { db, isFirebaseConfigured } from '@/lib/firebase';
import { SERVICES } from '@/data/services';
import { AdminServiceRecord, ServicePole } from '@/types';
import {
  Plus,
  Edit3,
  Eye,
  EyeOff,
  Star,
  Trash2,
  DownloadCloud,
  Check,
  X,
} from 'lucide-react';

interface ServiceManagerTabProps {
  isAr: boolean;
}

const POLE_LABELS: Record<ServicePole, { fr: string; ar: string }> = {
  ai: { fr: 'IA & Automation', ar: 'الذكاء الاصطناعي والأتمتة' },
  software: { fr: 'ERP / Logiciels', ar: 'البرمجيات و ERP' },
  'web-mobile': { fr: 'Web & Mobile', ar: 'الويب والجوال' },
  cloud: { fr: 'Cloud & Sécurité', ar: 'السحابة والأمان' },
};

export default function ServiceManagerTab({ isAr }: ServiceManagerTabProps) {
  const [services, setServices] = useState<AdminServiceRecord[]>([]);
  const [isLoading, setIsLoading] = useState(isFirebaseConfigured);
  const [isSeeding, setIsSeeding] = useState(false);

  // Add / Edit Form state
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [titleFr, setTitleFr] = useState('');
  const [titleAr, setTitleAr] = useState('');
  const [pole, setPole] = useState<ServicePole>('ai');
  const [priceMAD, setPriceMAD] = useState<number>(8500);
  const [popular, setPopular] = useState(false);
  const [visible, setVisible] = useState(true);
  const [isSaving, setIsSaving] = useState(false);

  useEffect(() => {
    if (!isFirebaseConfigured) return;

    const unsubscribe = onSnapshot(
      collection(db, 'services'),
      (snapshot) => {
        const list: AdminServiceRecord[] = snapshot.docs.map((d) => {
          const data = d.data();
          return {
            id: d.id,
            pole: (data.pole as ServicePole) || 'ai',
            titleFr: String(data.titleFr || ''),
            titleAr: String(data.titleAr || ''),
            priceMAD: Number(data.priceMAD || 0),
            popular: Boolean(data.popular),
            visible: data.visible !== false,
          };
        });
        setServices(list);
        setIsLoading(false);
      },
      () => {
        setIsLoading(false);
      }
    );

    return () => unsubscribe();
  }, []);

  const resetForm = () => {
    setEditingId(null);
    setTitleFr('');
    setTitleAr('');
    setPole('ai');
    setPriceMAD(8500);
    setPopular(false);
    setVisible(true);
    setIsFormOpen(false);
  };

  const openCreateForm = () => {
    resetForm();
    setIsFormOpen(true);
  };

  const openEditForm = (item: AdminServiceRecord) => {
    setEditingId(item.id);
    setTitleFr(item.titleFr);
    setTitleAr(item.titleAr);
    setPole(item.pole);
    setPriceMAD(item.priceMAD);
    setPopular(item.popular);
    setVisible(item.visible);
    setIsFormOpen(true);
  };

  const handleSaveService = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSaving(true);
    try {
      const payload = {
        titleFr: titleFr.trim(),
        titleAr: titleAr.trim() || titleFr.trim(),
        pole,
        priceMAD: Number(priceMAD) || 0,
        popular,
        visible,
        updatedAt: serverTimestamp(),
      };

      if (editingId) {
        await updateDoc(doc(db, 'services', editingId), payload);
      } else {
        await addDoc(collection(db, 'services'), payload);
      }
      resetForm();
    } finally {
      setIsSaving(false);
    }
  };

  const handleToggleVisible = async (item: AdminServiceRecord) => {
    await updateDoc(doc(db, 'services', item.id), {
      visible: !item.visible,
      updatedAt: serverTimestamp(),
    });
  };

  const handleTogglePopular = async (item: AdminServiceRecord) => {
    await updateDoc(doc(db, 'services', item.id), {
      popular: !item.popular,
      updatedAt: serverTimestamp(),
    });
  };

  const handleDeleteService = async (id: string) => {
    await deleteDoc(doc(db, 'services', id));
  };

  const handleSeedDefaultServices = async () => {
    setIsSeeding(true);
    try {
      await Promise.all(
        SERVICES.map((s) =>
          setDoc(
            doc(db, 'services', s.id),
            {
              titleFr: s.title.fr,
              titleAr: s.title.ar,
              shortDescFr: s.shortDesc.fr,
              shortDescAr: s.shortDesc.ar,
              pole: s.pole,
              priceMAD: s.basePriceMAD,
              popular: Boolean(s.featured),
              visible: true,
              pricingType: s.pricingType,
              updatedAt: serverTimestamp(),
            },
            { merge: true }
          )
        )
      );
    } finally {
      setIsSeeding(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* Header Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-black text-slate-900 dark:text-white">
            {isAr ? 'إدارة الخدمات والأسعار (Firestore)' : 'Gestion des Services & Tarifs'}
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
            {isAr
              ? 'أي تعديل أو إخفاء ينعكس مباشرة على كتالوج الموقع العام.'
              : 'Ajoutez, modifiez ou masquez les offres affichées sur le site public en temps réel.'}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            disabled={isSeeding}
            onClick={handleSeedDefaultServices}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-xs font-bold text-slate-700 dark:text-slate-200 hover:border-emerald-500/50 shadow-sm transition-colors disabled:opacity-50"
          >
            <DownloadCloud className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
            <span>
              {isSeeding
                ? isAr
                  ? 'جاري المزامنة...'
                  : 'Synchronisation...'
                : isAr
                ? 'استيراد الكتالوج الافتراضي'
                : 'Importer catalogue par défaut'}
            </span>
          </button>

          <button
            type="button"
            onClick={openCreateForm}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-400 hover:to-teal-500 text-slate-950 font-black text-xs shadow-md shadow-emerald-500/20 transition-all"
          >
            <Plus className="w-4 h-4" />
            <span>{isAr ? 'إضافة خدمة جديدة' : 'Nouveau Service / Pack'}</span>
          </button>
        </div>
      </div>

      {/* Add / Edit Drawer Form */}
      {isFormOpen && (
        <form
          onSubmit={handleSaveService}
          className="p-6 rounded-2xl bg-white dark:bg-slate-900/80 border border-emerald-500/40 shadow-xl space-y-4"
        >
          <div className="flex items-center justify-between pb-3 border-b border-slate-200 dark:border-slate-800">
            <h3 className="text-sm font-black text-slate-900 dark:text-white">
              {editingId
                ? isAr
                  ? 'تعديل الخدمة'
                  : 'Modifier le service'
                : isAr
                ? 'إضافة خدمة جديدة'
                : 'Ajouter un service'}
            </h3>
            <button
              type="button"
              onClick={resetForm}
              className="p-1.5 rounded-lg text-slate-400 hover:text-slate-700 dark:hover:text-white"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
                {isAr ? 'العنوان بالفرنسية' : 'Titre (FR)'} *
              </label>
              <input
                type="text"
                required
                value={titleFr}
                onChange={(e) => setTitleFr(e.target.value)}
                placeholder="ex: Agent IA WhatsApp 24/7"
                className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-950/80 border border-slate-300 dark:border-slate-700 text-sm text-slate-900 dark:text-white focus:border-emerald-500 focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
                {isAr ? 'العنوان بالعربية' : 'Titre (AR)'} *
              </label>
              <input
                type="text"
                required
                dir="rtl"
                value={titleAr}
                onChange={(e) => setTitleAr(e.target.value)}
                placeholder="مثال: وكيل واتساب الذكي 24/7"
                className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-950/80 border border-slate-300 dark:border-slate-700 text-sm text-slate-900 dark:text-white focus:border-emerald-500 focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
                {isAr ? 'الفئة (القطب)' : 'Catégorie / Pôle'}
              </label>
              <select
                value={pole}
                onChange={(e) => setPole(e.target.value as ServicePole)}
                className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-950/80 border border-slate-300 dark:border-slate-700 text-sm text-slate-900 dark:text-white focus:border-emerald-500 focus:outline-none"
              >
                {(Object.keys(POLE_LABELS) as ServicePole[]).map((key) => (
                  <option key={key} value={key}>
                    {isAr ? POLE_LABELS[key].ar : POLE_LABELS[key].fr}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
                {isAr ? 'السعر المرجعي بالدرهم (MAD)' : 'Prix de référence (MAD)'} *
              </label>
              <input
                type="number"
                min={0}
                required
                value={priceMAD}
                onChange={(e) => setPriceMAD(Number(e.target.value))}
                className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-950/80 border border-slate-300 dark:border-slate-700 text-sm font-mono text-slate-900 dark:text-white focus:border-emerald-500 focus:outline-none"
              />
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-6 pt-2">
            <label className="inline-flex items-center gap-2 text-xs font-semibold text-slate-700 dark:text-slate-300 cursor-pointer">
              <input
                type="checkbox"
                checked={popular}
                onChange={(e) => setPopular(e.target.checked)}
                className="w-4 h-4 accent-emerald-500 rounded"
              />
              <span>{isAr ? 'شارة "الأكثر طلباً"' : 'Badge Populaire'}</span>
            </label>

            <label className="inline-flex items-center gap-2 text-xs font-semibold text-slate-700 dark:text-slate-300 cursor-pointer">
              <input
                type="checkbox"
                checked={visible}
                onChange={(e) => setVisible(e.target.checked)}
                className="w-4 h-4 accent-emerald-500 rounded"
              />
              <span>{isAr ? 'ظاهر على الموقع العام' : 'Affiché sur le site public'}</span>
            </label>
          </div>

          <div className="flex items-center justify-end gap-3 pt-2">
            <button
              type="button"
              onClick={resetForm}
              className="px-4 py-2 rounded-xl border border-slate-300 dark:border-slate-700 text-xs font-bold text-slate-600 dark:text-slate-300"
            >
              {isAr ? 'إلغاء' : 'Annuler'}
            </button>
            <button
              type="submit"
              disabled={isSaving}
              className="inline-flex items-center gap-1.5 px-5 py-2 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-black text-xs"
            >
              <Check className="w-4 h-4" />
              <span>{isSaving ? '...' : isAr ? 'حفظ' : 'Enregistrer'}</span>
            </button>
          </div>
        </form>
      )}

      {/* Services Table */}
      <div className="rounded-2xl bg-white dark:bg-slate-900/70 border border-slate-200 dark:border-slate-800 shadow-sm overflow-hidden">
        {isLoading ? (
          <div className="p-10 text-center text-xs text-slate-500">
            {isAr ? 'جاري التحميل...' : 'Chargement des services...'}
          </div>
        ) : services.length === 0 ? (
          <div className="p-10 text-center space-y-3">
            <p className="text-sm font-semibold text-slate-700 dark:text-slate-300">
              {isAr
                ? 'لا توجد خدمات مسجلة في Firestore بعد.'
                : 'Aucun service personnalisé dans la collection Firestore `services`.'}
            </p>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              {isAr
                ? 'اضغط على "استيراد الكتالوج الافتراضي" لنسخ جميع خدمات الموقع وتعديلها بسهولة.'
                : 'Cliquez sur « Importer catalogue par défaut » pour initialiser et modifier vos services en direct.'}
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-xs text-left rtl:text-right">
              <thead className="bg-slate-50 dark:bg-slate-950/60 border-b border-slate-200 dark:border-slate-800 text-[11px] uppercase tracking-wider text-slate-500 dark:text-slate-400">
                <tr>
                  <th className="px-5 py-3.5">{isAr ? 'الخدمة (FR / AR)' : 'Service (FR / AR)'}</th>
                  <th className="px-4 py-3.5">{isAr ? 'القطب' : 'Catégorie'}</th>
                  <th className="px-4 py-3.5">{isAr ? 'السعر (MAD)' : 'Prix (MAD)'}</th>
                  <th className="px-4 py-3.5">{isAr ? 'الحالة' : 'Options'}</th>
                  <th className="px-5 py-3.5 text-end">{isAr ? 'إجراءات' : 'Actions'}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 dark:divide-slate-800/70">
                {services.map((srv) => (
                  <tr
                    key={srv.id}
                    className={`hover:bg-slate-50/70 dark:hover:bg-slate-800/40 transition-colors ${
                      !srv.visible ? 'opacity-60' : ''
                    }`}
                  >
                    <td className="px-5 py-3.5">
                      <div className="font-bold text-slate-900 dark:text-white">
                        {srv.titleFr}
                      </div>
                      <div className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">
                        {srv.titleAr}
                      </div>
                    </td>
                    <td className="px-4 py-3.5">
                      <span className="px-2.5 py-1 rounded-full text-[10px] font-bold bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-700">
                        {isAr ? POLE_LABELS[srv.pole]?.ar : POLE_LABELS[srv.pole]?.fr}
                      </span>
                    </td>
                    <td className="px-4 py-3.5 font-mono font-bold text-emerald-700 dark:text-emerald-400">
                      {srv.priceMAD.toLocaleString('fr-FR')} MAD
                    </td>
                    <td className="px-4 py-3.5">
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => handleTogglePopular(srv)}
                          title="Badge Populaire"
                          className={`inline-flex items-center gap-1 px-2 py-1 rounded-lg border text-[10px] font-bold transition-colors ${
                            srv.popular
                              ? 'bg-amber-500/15 border-amber-500/30 text-amber-700 dark:text-amber-300'
                              : 'bg-slate-100 dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-400'
                          }`}
                        >
                          <Star className="w-3 h-3" />
                          <span>{isAr ? 'شائع' : 'Populaire'}</span>
                        </button>

                        <button
                          type="button"
                          onClick={() => handleToggleVisible(srv)}
                          title="Visibilité"
                          className={`inline-flex items-center gap-1 px-2 py-1 rounded-lg border text-[10px] font-bold transition-colors ${
                            srv.visible
                              ? 'bg-emerald-500/15 border-emerald-500/30 text-emerald-700 dark:text-emerald-400'
                              : 'bg-slate-200 dark:bg-slate-800 border-slate-300 dark:border-slate-700 text-slate-500'
                          }`}
                        >
                          {srv.visible ? (
                            <>
                              <Eye className="w-3 h-3" />
                              <span>{isAr ? 'مرئي' : 'Visible'}</span>
                            </>
                          ) : (
                            <>
                              <EyeOff className="w-3 h-3" />
                              <span>{isAr ? 'مخفي' : 'Masqué'}</span>
                            </>
                          )}
                        </button>
                      </div>
                    </td>
                    <td className="px-5 py-3.5">
                      <div className="flex items-center justify-end gap-1.5">
                        <button
                          type="button"
                          onClick={() => openEditForm(srv)}
                          className="p-2 rounded-lg text-slate-500 hover:text-emerald-600 dark:hover:text-emerald-400 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
                          title={isAr ? 'تعديل' : 'Modifier'}
                        >
                          <Edit3 className="w-4 h-4" />
                        </button>
                        <button
                          type="button"
                          onClick={() => handleDeleteService(srv.id)}
                          className="p-2 rounded-lg text-slate-500 hover:text-rose-600 dark:hover:text-rose-400 hover:bg-rose-500/10 transition-colors"
                          title={isAr ? 'حذف' : 'Supprimer'}
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
