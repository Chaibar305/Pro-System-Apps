'use client';

import React, { useState } from 'react';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';
import { auth, db, isFirebaseConfigured } from '@/lib/firebase';
import {
  buildProspectToAgencyWhatsAppUrl,
  formatWhatsAppPhone,
} from '@/lib/whatsapp';
import { useContactSettings } from '@/hooks/useContactSettings';
import { trackConversionEvent } from '@/components/TrackingScripts';
import { useLocale } from '@/context/LocaleContext';
import { SERVICES } from '@/data/services';
import { LeadSource } from '@/types';
import {
  Send,
  CheckCircle2,
  Phone,
  Mail,
  MapPin,
  Clock,
  ShieldCheck,
  Sparkles,
  AlertCircle,
  MessageCircle,
  ArrowUpRight,
} from 'lucide-react';

interface ContactSectionProps {
  preselectedServiceId?: string;
  leadSource?: LeadSource;
}

interface SubmittedSummary {
  fullName: string;
  company: string;
  service: string;
  budget: string;
  message: string;
}

export default function ContactSection({
  preselectedServiceId,
  leadSource = 'formulaire_web',
}: ContactSectionProps) {
  const { t, locale, formatPrice, currency, dir } = useLocale();
  const { contact } = useContactSettings();
  const isAr = locale === 'ar';

  const [fullName, setFullName] = useState('');
  const [companyName, setCompanyName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [serviceOverride, setServiceOverride] = useState<{
    forProp?: string;
    value: string;
  } | null>(null);
  const serviceId =
    serviceOverride && serviceOverride.forProp === preselectedServiceId
      ? serviceOverride.value
      : preselectedServiceId || 'ai-agents-whatsapp';
  const setServiceId = (val: string) =>
    setServiceOverride({ forProp: preselectedServiceId, value: val });
  const [budget, setBudget] = useState('medium');
  const [message, setMessage] = useState('');

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submissionSuccess, setSubmissionSuccess] = useState(false);
  const [submissionReference, setSubmissionReference] = useState('');
  const [submittedSummary, setSubmittedSummary] =
    useState<SubmittedSummary | null>(null);
  const [errorMessage, setErrorMessage] = useState('');

  const budgetOptions = [
    {
      id: 'starter',
      label: `< ${formatPrice(10000)} (${isAr ? 'مشروع أولي / تدقيق' : 'Projet Starter / Audit'})`,
    },
    {
      id: 'medium',
      label: `${formatPrice(10000)} - ${formatPrice(25000)} (${isAr ? 'نشر قياسي' : 'Déploiement Standard'})`,
    },
    {
      id: 'pro',
      label: `${formatPrice(25000)} - ${formatPrice(60000)} (${isAr ? 'ERP / ذكاء اصطناعي متقدم' : 'ERP / IA Avancée'})`,
    },
    {
      id: 'enterprise',
      label: `> ${formatPrice(60000)} (${isAr ? 'منظومة شاملة / SaaS' : "Système d'Envergure / SaaS"})`,
    },
  ];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage('');
    setIsSubmitting(true);

    const selectedServiceObj = SERVICES.find((s) => s.id === serviceId);
    const serviceLabel = selectedServiceObj
      ? selectedServiceObj.title[locale] || selectedServiceObj.title.fr
      : serviceId;
    const servicePole = selectedServiceObj?.pole || 'ai';

    const selectedBudgetObj = budgetOptions.find((b) => b.id === budget);
    const formattedBudget = `${selectedBudgetObj?.label || budget} [${currency}]`;

    try {
      let generatedRef = `PSA-${Date.now().toString(36).toUpperCase()}`;

      if (isFirebaseConfigured) {
        const currentUser = auth.currentUser;
        const resolvedEmail =
          email.trim() || (currentUser?.email ? currentUser.email.trim() : '');
        const leadPayload: Record<string, unknown> = {
          fullName: fullName.trim(),
          company: companyName.trim(),
          phone: phone.trim(),
          email: resolvedEmail,
          service: serviceLabel,
          serviceId,
          servicePole,
          budget: formattedBudget,
          message: message.trim(),
          status: 'nouveau',
          source: leadSource,
          notes: '',
          createdAt: serverTimestamp(),
        };
        if (currentUser?.uid) {
          leadPayload.userId = currentUser.uid;
        }
        const docRef = await addDoc(collection(db, 'leads'), leadPayload);
        generatedRef = `PSA-${docRef.id.slice(0, 8).toUpperCase()}`;
      }

      // Trigger analytics & pixel conversion event
      trackConversionEvent('Lead', {
        service: serviceLabel,
        service_id: serviceId,
        service_pole: servicePole,
        budget: formattedBudget,
        currency,
        source: leadSource,
      });

      try {
        const apiRes = await fetch('/api/quote', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            fullName: fullName.trim(),
            companyName: companyName.trim(),
            email: email.trim() || 'non-fourni@psa.local',
            phone: phone.trim(),
            serviceId,
            service: serviceLabel,
            budget: formattedBudget,
            message: message.trim(),
            currency,
            locale,
            source: leadSource,
          }),
        });
        if (apiRes.ok) {
          const apiData = await apiRes.json();
          if (!isFirebaseConfigured && apiData.reference) {
            generatedRef = apiData.reference;
          }
        }
      } catch {
        // Non-fatal if webhook endpoint is unreachable
      }

      setSubmittedSummary({
        fullName: fullName.trim(),
        company: companyName.trim(),
        service: serviceLabel,
        budget: formattedBudget,
        message: message.trim(),
      });
      setSubmissionReference(generatedRef);
      setSubmissionSuccess(true);
      setFullName('');
      setCompanyName('');
      setEmail('');
      setPhone('');
      setMessage('');
    } catch (err) {
      console.error('Lead submission error:', err);
      setErrorMessage(
        isAr
          ? 'حدث خطأ أثناء إرسال الطلب. يرجى المحاولة مرة أخرى أو التواصل معنا عبر واتساب.'
          : 'Une erreur est survenue lors de l’enregistrement. Veuillez réessayer ou nous contacter sur WhatsApp.'
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const whatsappSuccessUrl = submittedSummary
    ? buildProspectToAgencyWhatsAppUrl({
        fullName: submittedSummary.fullName,
        company: submittedSummary.company,
        service: submittedSummary.service,
        budget: submittedSummary.budget,
        message: submittedSummary.message,
        locale,
        agencyPhone: contact.whatsappNumber,
      })
    : `https://wa.me/${formatWhatsAppPhone(contact.whatsappNumber)}`;

  return (
    <section
      id="contact"
      className="py-24 relative overflow-hidden bg-white dark:bg-[#0B0F17] transition-colors duration-300"
      dir={dir}
    >
      {/* Background glow effects */}
      <div className="absolute top-1/2 left-0 w-96 h-96 bg-emerald-600/10 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-teal-600/10 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-700 dark:text-emerald-400 text-xs font-bold tracking-wider uppercase mb-4">
            <Sparkles className="w-3.5 h-3.5" />
            <span>{t('contact.sectionBadge', 'Parlons de Votre Projet')}</span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-slate-900 dark:text-white tracking-tight">
            {t('contact.title', 'Concrétisons Vos Ambitions Numériques')}
          </h2>

          <p className="text-sm sm:text-base text-slate-600 dark:text-slate-400 mt-4 leading-relaxed">
            {t(
              'contact.subtitle',
              'Remplissez ce formulaire d’évaluation technique. Un architecte PSA vous contactera sous 2 heures avec une analyse préliminaire.'
            )}
          </p>
        </div>

        {/* Contact Form & Direct Information Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Form Column */}
          <div className="lg:col-span-7 bg-slate-50/90 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800/90 rounded-3xl p-6 sm:p-8 lg:p-10 shadow-xl relative">
            {submissionSuccess ? (
              <div className="py-10 text-center space-y-5">
                <div className="w-16 h-16 rounded-full bg-emerald-500/20 text-emerald-600 dark:text-emerald-400 flex items-center justify-center mx-auto border border-emerald-500/30 shadow-lg shadow-emerald-500/10">
                  <CheckCircle2 className="w-8 h-8" />
                </div>

                <div>
                  <h3 className="text-2xl font-black text-slate-900 dark:text-white">
                    {t('contact.form.successTitle', 'Demande transmise avec succès !')}
                  </h3>
                  <p className="text-sm text-slate-600 dark:text-slate-300 max-w-md mx-auto leading-relaxed mt-2">
                    {t(
                      'contact.form.successText',
                      'Merci pour votre confiance. Notre équipe d’architectes étudie vos éléments et revient vers vous sous peu.'
                    )}
                  </p>
                </div>

                <div className="p-3 bg-white dark:bg-slate-950/80 rounded-xl border border-slate-200 dark:border-slate-800 inline-block font-mono text-xs text-emerald-700 dark:text-emerald-400 font-bold shadow-sm">
                  {isAr ? 'رقم التتبع :' : 'Référence dossier :'} {submissionReference}
                </div>

                {/* Secondary Action: Direct WhatsApp Discussion with Prefilled Details */}
                <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-3">
                  <a
                    href={whatsappSuccessUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-xl bg-gradient-to-r from-[#128C7E] to-[#25D366] hover:brightness-110 text-white font-bold text-xs uppercase tracking-wider shadow-lg shadow-emerald-500/25 transition-all hover:scale-[1.02]"
                  >
                    <MessageCircle className="w-4 h-4" />
                    <span>
                      {isAr
                        ? 'متابعة المحادثة مباشرة عبر واتساب'
                        : 'Ouvrir la discussion sur WhatsApp'}
                    </span>
                    <ArrowUpRight className="w-4 h-4 rtl:-scale-x-100" />
                  </a>

                  <button
                    type="button"
                    onClick={() => {
                      setSubmissionSuccess(false);
                      setSubmittedSummary(null);
                    }}
                    className="w-full sm:w-auto px-5 py-3.5 rounded-xl border border-slate-300 dark:border-slate-700 text-xs font-bold text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
                  >
                    {isAr ? 'إرسال طلب آخر' : 'Envoyer une autre demande'}
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                {errorMessage && (
                  <div className="p-3.5 rounded-xl bg-rose-500/10 border border-rose-500/20 text-rose-700 dark:text-rose-300 text-xs flex items-center gap-2">
                    <AlertCircle className="w-4 h-4 shrink-0" />
                    <span>{errorMessage}</span>
                  </div>
                )}

                {leadSource === 'simulateur_ia' && (
                  <div className="p-3 rounded-xl bg-emerald-500/10 border border-emerald-500/25 text-xs text-emerald-700 dark:text-emerald-300 flex items-center gap-2 font-semibold">
                    <Sparkles className="w-4 h-4 shrink-0" />
                    <span>
                      {isAr
                        ? 'طلب منبثق عن محاكي عائد الذكاء الاصطناعي'
                        : 'Demande issue du Simulateur IA — Projet pré-configuré'}
                    </span>
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Full Name */}
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
                      {t('contact.form.fullName', 'Nom complet')} *
                    </label>
                    <input
                      type="text"
                      required
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder={t('contact.form.fullNamePlaceholder', 'ex: Karim El Amrani')}
                      className="w-full px-4 py-3 rounded-xl bg-white dark:bg-slate-950/80 border border-slate-300 dark:border-slate-700/80 text-sm text-slate-900 dark:text-white placeholder-slate-400 dark:placeholder-slate-500 focus:border-emerald-500 focus:outline-none focus:ring-1 focus:ring-emerald-500 transition-colors shadow-sm"
                    />
                  </div>

                  {/* Company */}
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
                      {t('contact.form.company', 'Nom de votre entreprise')}
                    </label>
                    <input
                      type="text"
                      value={companyName}
                      onChange={(e) => setCompanyName(e.target.value)}
                      placeholder={t('contact.form.companyPlaceholder', 'ex: Atlas Logistique')}
                      className="w-full px-4 py-3 rounded-xl bg-white dark:bg-slate-950/80 border border-slate-300 dark:border-slate-700/80 text-sm text-slate-900 dark:text-white placeholder-slate-400 dark:placeholder-slate-500 focus:border-emerald-500 focus:outline-none focus:ring-1 focus:ring-emerald-500 transition-colors shadow-sm"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Phone (Required) */}
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
                      {t('contact.form.phone', 'Téléphone / WhatsApp')} *
                    </label>
                    <input
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder={t('contact.form.phonePlaceholder', '+212 6 XX XX XX XX')}
                      className="w-full px-4 py-3 rounded-xl bg-white dark:bg-slate-950/80 border border-slate-300 dark:border-slate-700/80 text-sm text-slate-900 dark:text-white placeholder-slate-400 dark:placeholder-slate-500 focus:border-emerald-500 focus:outline-none focus:ring-1 focus:ring-emerald-500 transition-colors shadow-sm"
                    />
                  </div>

                  {/* Email (Optional) */}
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
                      {t('contact.form.email', 'Adresse Email professionnelle')}{' '}
                      <span className="text-[10px] font-normal text-slate-400">
                        ({isAr ? 'اختياري' : 'optionnel'})
                      </span>
                    </label>
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder={t('contact.form.emailPlaceholder', 'karim@entreprise.ma')}
                      className="w-full px-4 py-3 rounded-xl bg-white dark:bg-slate-950/80 border border-slate-300 dark:border-slate-700/80 text-sm text-slate-900 dark:text-white placeholder-slate-400 dark:placeholder-slate-500 focus:border-emerald-500 focus:outline-none focus:ring-1 focus:ring-emerald-500 transition-colors shadow-sm"
                    />
                  </div>
                </div>

                {/* Service Selector */}
                <div>
                  <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
                    {t('contact.form.serviceLabel', 'Pôle ou service principal souhaité')}
                  </label>
                  <select
                    value={serviceId}
                    onChange={(e) => setServiceId(e.target.value)}
                    className="w-full px-4 py-3 rounded-xl bg-white dark:bg-slate-950/80 border border-slate-300 dark:border-slate-700/80 text-sm text-slate-900 dark:text-white focus:border-emerald-500 focus:outline-none focus:ring-1 focus:ring-emerald-500 transition-colors shadow-sm"
                  >
                    {SERVICES.map((s) => (
                      <option key={s.id} value={s.id} className="bg-white dark:bg-slate-900 text-slate-900 dark:text-white">
                        [{s.pole.toUpperCase()}] {s.title[locale] || s.title.fr}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Budget Range Selector */}
                <div>
                  <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
                    {t('contact.form.budgetLabel', 'Budget estimé pour ce déploiement')}
                  </label>
                  <select
                    value={budget}
                    onChange={(e) => setBudget(e.target.value)}
                    className="w-full px-4 py-3 rounded-xl bg-white dark:bg-slate-950/80 border border-slate-300 dark:border-slate-700/80 text-sm text-slate-900 dark:text-white focus:border-emerald-500 focus:outline-none focus:ring-1 focus:ring-emerald-500 transition-colors shadow-sm"
                  >
                    {budgetOptions.map((opt) => (
                      <option key={opt.id} value={opt.id} className="bg-white dark:bg-slate-900 text-slate-900 dark:text-white">
                        {opt.label}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Message */}
                <div>
                  <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
                    {t('contact.form.message', 'Détails de votre besoin ou projet')}
                  </label>
                  <textarea
                    rows={4}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder={t(
                      'contact.form.messagePlaceholder',
                      'Décrivez brièvement vos objectifs, vos délais et vos difficultés actuelles...'
                    )}
                    className="w-full px-4 py-3 rounded-xl bg-white dark:bg-slate-950/80 border border-slate-300 dark:border-slate-700/80 text-sm text-slate-900 dark:text-white placeholder-slate-400 dark:placeholder-slate-500 focus:border-emerald-500 focus:outline-none focus:ring-1 focus:ring-emerald-500 transition-colors shadow-sm"
                  />
                </div>

                {/* Submit button */}
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full inline-flex items-center justify-center gap-2.5 px-8 py-4 rounded-xl bg-gradient-to-r from-emerald-500 via-teal-500 to-emerald-600 hover:from-emerald-400 hover:to-teal-500 text-slate-950 font-black text-sm uppercase tracking-wider shadow-lg shadow-emerald-500/20 transition-all hover:scale-[1.01] active:scale-[0.99] disabled:opacity-50"
                >
                  <Send className="w-4 h-4" />
                  <span>
                    {isSubmitting
                      ? t('contact.form.submitting', 'Transmission en cours...')
                      : t('contact.form.submitBtn', 'Envoyer ma demande de devis')}
                  </span>
                </button>

                {/* Security Reassurance */}
                <div className="flex items-center justify-center gap-2 text-[11px] text-slate-500 dark:text-slate-400 pt-2">
                  <ShieldCheck className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
                  <span>
                    {t(
                      'contact.form.securityNote',
                      'Vos données sont strictement confidentielles et protégées selon les normes CNDP.'
                    )}
                  </span>
                </div>
              </form>
            )}
          </div>

          {/* Direct Contacts & Agency Details Column */}
          <div className="lg:col-span-5 space-y-6">
            <div className="p-6 sm:p-8 rounded-3xl bg-slate-50/90 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800/90 shadow-xl space-y-6">
              <h3 className="text-xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
                <span>{t('contact.directContacts.title', 'Canaux Directs PSA')}</span>
              </h3>

              {/* Direct WhatsApp Callout */}
              <div className="p-4 rounded-2xl bg-emerald-500/10 border border-emerald-500/20">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-emerald-500 text-slate-950 flex items-center justify-center font-bold">
                    <MessageCircle className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-xs text-slate-600 dark:text-slate-400">
                      {isAr ? 'هل تحتاج إلى إجابة سريعة؟' : "Besoin d'une réponse rapide ?"} ({contact.whatsappDisplay})
                    </div>
                    <a
                      href={`https://wa.me/${formatWhatsAppPhone(
                        contact.whatsappNumber
                      )}?text=Bonjour%20Pro%20System%20Apps,%20je%20souhaite%20un%20devis%20direct`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm font-bold text-emerald-700 dark:text-emerald-400 hover:text-emerald-600 dark:hover:text-emerald-300 underline"
                    >
                      {isAr ? 'تحدث مباشرة عبر واتساب ←' : 'Échanger directement sur WhatsApp →'}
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
                      {t('contact.directContacts.phoneLabel', 'Hotline Commerciale & Technique')}
                    </div>
                    <div className="text-sm font-bold text-slate-900 dark:text-white mt-0.5 font-mono" dir="ltr">
                      {contact.phoneNumbers}
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <div className="p-2.5 rounded-xl bg-white dark:bg-slate-800 text-emerald-600 dark:text-emerald-400 border border-slate-200 dark:border-slate-700/50 shadow-sm shrink-0">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-xs text-slate-500 dark:text-slate-400">
                      {t('contact.directContacts.emailLabel', 'Email Général')}
                    </div>
                    <a
                      href={`mailto:${contact.email}`}
                      className="text-sm font-bold text-slate-900 dark:text-white hover:text-emerald-600 dark:hover:text-emerald-400 mt-0.5 block transition-colors"
                    >
                      {contact.email}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <div className="p-2.5 rounded-xl bg-white dark:bg-slate-800 text-emerald-600 dark:text-emerald-400 border border-slate-200 dark:border-slate-700/50 shadow-sm shrink-0">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-xs text-slate-500 dark:text-slate-400">
                      {t('contact.directContacts.locationLabel', 'Siège & Ateliers d’Ingénierie')}
                    </div>
                    <div className="text-sm text-slate-700 dark:text-slate-200 mt-0.5">
                      {contact.address}
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <div className="p-2.5 rounded-xl bg-white dark:bg-slate-800 text-emerald-600 dark:text-emerald-400 border border-slate-200 dark:border-slate-700/50 shadow-sm shrink-0">
                    <Clock className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-xs text-slate-500 dark:text-slate-400">
                      {t('contact.directContacts.hoursLabel', 'Disponibilité Support')}
                    </div>
                    <div className="text-sm text-slate-700 dark:text-slate-200 mt-0.5">
                      {contact.workingHours}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
