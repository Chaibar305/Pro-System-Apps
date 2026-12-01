'use client';

import React from 'react';
import { useLocale } from '@/context/LocaleContext';
import { useContactSettings } from '@/hooks/useContactSettings';
import { formatWhatsAppPhone } from '@/lib/whatsapp';
import { Terminal, Globe, Phone, Mail, MapPin } from 'lucide-react';

export default function Footer() {
  const { t, openPreferenceModal, dir } = useLocale();
  const { contact } = useContactSettings();

  return (
    <footer
      className="bg-slate-100/80 dark:bg-[#070A0F] border-t border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400 text-xs py-16 transition-colors duration-300"
      dir={dir}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 pb-12 border-b border-slate-200 dark:border-slate-800/80">
          {/* Brand Info & Live Contact Details */}
          <div className="lg:col-span-2 space-y-4">
            <a href="#" className="flex items-center gap-3">
              <div className="flex items-center justify-center w-9 h-9 rounded-xl bg-gradient-to-br from-emerald-500 to-teal-600 p-0.5 shadow-md">
                <div className="w-full h-full bg-slate-50 dark:bg-[#0B0F17] rounded-[10px] flex items-center justify-center">
                  <Terminal className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                </div>
              </div>
              <span className="text-lg font-extrabold text-slate-900 dark:text-white tracking-tight">
                PRO SYSTEM{' '}
                <span className="text-emerald-600 dark:text-emerald-400">
                  APPS
                </span>
              </span>
            </a>

            <p className="text-slate-600 dark:text-slate-400 text-xs leading-relaxed max-w-sm">
              {t(
                'footer.description',
                'Pro System Apps (PSA) est une agence d’ingénierie logicielle spécialisée dans la création de systèmes métier, d’ERP sur-mesure et d’automatisations par agents IA.'
              )}
            </p>

            {/* Dynamic Contact Links from settings/contact */}
            <div className="space-y-1.5 pt-1 text-xs">
              <div className="flex items-center gap-2 text-slate-700 dark:text-slate-300">
                <Phone className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400 shrink-0" />
                <a
                  href={`https://wa.me/${formatWhatsAppPhone(
                    contact.whatsappNumber
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-mono font-bold hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors"
                  dir="ltr"
                >
                  {contact.phoneNumbers} (WhatsApp : {contact.whatsappDisplay})
                </a>
              </div>
              <div className="flex items-center gap-2 text-slate-700 dark:text-slate-300">
                <Mail className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400 shrink-0" />
                <a
                  href={`mailto:${contact.email}`}
                  className="font-semibold hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors"
                >
                  {contact.email}
                </a>
              </div>
              <div className="flex items-center gap-2 text-slate-500 dark:text-slate-400">
                <MapPin className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400 shrink-0" />
                <span>{contact.address}</span>
              </div>
            </div>

            {/* SLA Status Pill */}
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-700 dark:text-emerald-400 text-[11px] font-mono font-semibold">
              <span className="w-2 h-2 rounded-full bg-emerald-500 dark:bg-emerald-400 animate-pulse" />
              <span>
                {t(
                  'footer.systemStatus',
                  'Tous les services opérationnels (99.98% SLA)'
                )}
              </span>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-sm font-bold text-slate-900 dark:text-white uppercase tracking-wider mb-4">
              {t('footer.quickLinks', 'Navigation Rapide')}
            </h4>
            <ul className="space-y-2.5">
              <li>
                <a
                  href="#services"
                  className="hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors"
                >
                  {t('nav.services', 'Nos Services')}
                </a>
              </li>
              <li>
                <a
                  href="#ai-simulator"
                  className="hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors"
                >
                  {t('nav.aiSimulator', 'Simulateur IA')}
                </a>
              </li>
              <li>
                <a
                  href="#why-us"
                  className="hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors"
                >
                  {t('nav.whyUs', 'Pourquoi PSA')}
                </a>
              </li>
              <li>
                <a
                  href="#pricing"
                  className="hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors"
                >
                  {t('nav.pricing', 'Tarifs & Packs')}
                </a>
              </li>
              <li>
                <a
                  href="#booking"
                  className="hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors"
                >
                  Consultation Gratuite (30 min)
                </a>
              </li>
              <li>
                <a
                  href="#contact"
                  className="hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors"
                >
                  {t('nav.contact', 'Contact & Devis')}
                </a>
              </li>
            </ul>
          </div>

          {/* Pôles Technologiques */}
          <div>
            <h4 className="text-sm font-bold text-slate-900 dark:text-white uppercase tracking-wider mb-4">
              Pôles d&apos;Excellence
            </h4>
            <ul className="space-y-2.5">
              <li>
                <a
                  href="#services"
                  className="hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors"
                >
                  Agents IA & n8n
                </a>
              </li>
              <li>
                <a
                  href="#services"
                  className="hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors"
                >
                  ERP & Logiciels Métier
                </a>
              </li>
              <li>
                <a
                  href="#services"
                  className="hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors"
                >
                  Applications Web & Mobiles
                </a>
              </li>
              <li>
                <a
                  href="#services"
                  className="hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors"
                >
                  Infogérance Cloud & Sécurité
                </a>
              </li>
            </ul>
          </div>

          {/* Legal & Preferences */}
          <div>
            <h4 className="text-sm font-bold text-slate-900 dark:text-white uppercase tracking-wider mb-4">
              {t('footer.legalLinks', 'Conformité & Légal')}
            </h4>
            <ul className="space-y-2.5">
              <li>
                <span className="hover:text-emerald-600 dark:hover:text-emerald-400 cursor-pointer transition-colors">
                  {t('footer.privacy', 'Politique de Confidentialité')}
                </span>
              </li>
              <li>
                <span className="hover:text-emerald-600 dark:hover:text-emerald-400 cursor-pointer transition-colors">
                  {t('footer.terms', 'Conditions Générales')}
                </span>
              </li>
              <li>
                <span className="hover:text-emerald-600 dark:hover:text-emerald-400 cursor-pointer transition-colors">
                  {t('footer.security', 'Charte de Sécurité')}
                </span>
              </li>
              <li className="pt-2">
                <button
                  type="button"
                  onClick={openPreferenceModal}
                  className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-emerald-700 dark:text-emerald-400 hover:border-emerald-500/50 font-semibold shadow-sm"
                >
                  <Globe className="w-3.5 h-3.5" />
                  <span>Langue & Devise</span>
                </button>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] text-slate-500 dark:text-slate-500">
          <p>
            © 2026 Pro System Apps (PSA).{' '}
            {t('footer.rights', 'Tous droits réservés.')}
          </p>
          <div className="flex items-center gap-2">
            <span>{contact.workingHours}</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
