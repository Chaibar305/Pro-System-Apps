'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { onAuthStateChanged, signOut, type User } from 'firebase/auth';
import { auth, isAdminEmail } from '@/lib/firebase';
import { useContactSettings } from '@/hooks/useContactSettings';
import { formatWhatsAppPhone } from '@/lib/whatsapp';
import { useLocale, CURRENCIES } from '@/context/LocaleContext';
import {
  X,
  ChevronDown,
  Globe,
  Bot,
  Layers,
  ShoppingBag,
  Cloud,
  Send,
  MessageCircle,
  Sparkles,
  User as UserIcon,
  LayoutDashboard,
  ShieldCheck,
  LogOut,
} from 'lucide-react';
import { ServicePole } from '@/types';
import ThemeToggle from './ThemeToggle';

interface MobileDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectPole: (pole: ServicePole) => void;
}

export default function MobileDrawer({ isOpen, onClose, onSelectPole }: MobileDrawerProps) {
  const { t, locale, currency, openPreferenceModal, dir } = useLocale();
  const { contact } = useContactSettings();
  const isAr = locale === 'ar';
  const [isServicesExpanded, setIsServicesExpanded] = useState(true);
  const [currentUser, setCurrentUser] = useState<User | null>(null);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (u) => setCurrentUser(u));
    return () => unsubscribe();
  }, []);

  if (!isOpen) return null;

  const flagMap = {
    fr: '🇫🇷',
    ar: '🇲🇦',
    en: '🇺🇸',
    es: '🇪🇸',
  };

  const poles = [
    { id: 'ai' as ServicePole, label: t('megaMenu.poles.ai', 'IA & Automatisation'), icon: Bot },
    { id: 'software' as ServicePole, label: t('megaMenu.poles.software', 'Logiciels & ERP'), icon: Layers },
    { id: 'web-mobile' as ServicePole, label: t('megaMenu.poles.webMobile', 'Web & Mobile'), icon: ShoppingBag },
    { id: 'cloud' as ServicePole, label: t('megaMenu.poles.cloud', 'Cloud & Sécurité'), icon: Cloud },
  ];

  return (
    <div
      className="fixed inset-0 z-50 lg:hidden bg-black/60 dark:bg-black/80 backdrop-blur-sm transition-opacity"
      onClick={onClose}
      dir={dir}
    >
      <div
        className={`fixed inset-y-0 ${
          dir === 'rtl' ? 'left-0' : 'right-0'
        } w-full max-w-xs bg-white dark:bg-[#0F172A] border-l border-slate-200 dark:border-slate-800 shadow-2xl p-6 flex flex-col justify-between overflow-y-auto animate-in slide-in-from-${
          dir === 'rtl' ? 'left' : 'right'
        } duration-200`}
        onClick={(e) => e.stopPropagation()}
      >
        <div>
          {/* Header */}
          <div className="flex items-center justify-between pb-5 border-b border-slate-200 dark:border-slate-800">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-emerald-400 to-teal-600 flex items-center justify-center font-black text-slate-950 text-sm shadow-md shadow-emerald-500/20">
                PSA
              </div>
              <div>
                <span className="font-bold text-base text-slate-900 dark:text-white">Pro System Apps</span>
                <span className="block text-[10px] text-emerald-600 dark:text-emerald-400 font-semibold tracking-wide">
                  ENTERPRISE TECH
                </span>
              </div>
            </div>
            <div className="flex items-center gap-1.5">
              <ThemeToggle className="w-8 h-8" />
              <button
                onClick={onClose}
                className="p-1.5 text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
                aria-label="Fermer le menu"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Regional Settings Trigger inside Drawer */}
          <div className="mt-4 p-3 rounded-xl bg-slate-50 dark:bg-slate-900/80 border border-slate-200 dark:border-slate-800 flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <Globe className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
              <span className="text-xs font-medium text-slate-700 dark:text-slate-300">
                {flagMap[locale]} {locale.toUpperCase()} • {currency} ({CURRENCIES[currency].symbol})
              </span>
            </div>
            <button
              onClick={() => {
                onClose();
                openPreferenceModal();
              }}
              className="text-xs font-bold text-emerald-600 dark:text-emerald-400 hover:text-emerald-500 underline"
            >
              Changer
            </button>
          </div>

          {/* Nav items list */}
          <nav className="mt-6 space-y-1">
            {/* Services Accordion */}
            <div>
              <button
                type="button"
                onClick={() => setIsServicesExpanded(!isServicesExpanded)}
                className="w-full flex items-center justify-between py-3 px-3 rounded-xl text-sm font-semibold text-slate-800 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800/60 transition-colors"
              >
                <div className="flex items-center gap-2.5">
                  <Sparkles className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                  <span>{t('nav.services', 'Nos Services')}</span>
                </div>
                <ChevronDown
                  className={`w-4 h-4 text-slate-400 transition-transform duration-200 ${
                    isServicesExpanded ? 'rotate-180' : ''
                  }`}
                />
              </button>

              {isServicesExpanded && (
                <div className="mt-1 space-y-1 pl-4 rtl:pl-0 rtl:pr-4 border-l-2 rtl:border-l-0 rtl:border-r-2 border-slate-200 dark:border-slate-800">
                  {poles.map((p) => {
                    const Icon = p.icon;
                    return (
                      <a
                        key={p.id}
                        href="#services"
                        onClick={() => {
                          onSelectPole(p.id);
                          onClose();
                        }}
                        className="flex items-center gap-2.5 py-2.5 px-3 rounded-lg text-xs font-medium text-slate-600 dark:text-slate-300 hover:text-emerald-600 dark:hover:text-emerald-400 hover:bg-slate-100 dark:hover:bg-slate-800/40 transition-colors"
                      >
                        <Icon className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
                        <span>{p.label}</span>
                      </a>
                    );
                  })}
                </div>
              )}
            </div>

            <a
              href="#ai-simulator"
              onClick={onClose}
              className="flex items-center gap-2.5 py-3 px-3 rounded-xl text-sm font-semibold text-slate-800 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800/60 transition-colors"
            >
              <Bot className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
              <span>{t('nav.aiSimulator', 'Simulateur IA')}</span>
            </a>

            <a
              href="#why-us"
              onClick={onClose}
              className="flex items-center gap-2.5 py-3 px-3 rounded-xl text-sm font-semibold text-slate-800 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800/60 transition-colors"
            >
              <Layers className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
              <span>{t('nav.whyUs', 'Pourquoi PSA')}</span>
            </a>

            <a
              href="#pricing"
              onClick={onClose}
              className="flex items-center gap-2.5 py-3 px-3 rounded-xl text-sm font-semibold text-slate-800 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800/60 transition-colors"
            >
              <ShoppingBag className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
              <span>{t('nav.pricing', 'Tarifs & Packs')}</span>
            </a>

            <a
              href="#contact"
              onClick={onClose}
              className="flex items-center gap-2.5 py-3 px-3 rounded-xl text-sm font-semibold text-slate-800 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800/60 transition-colors"
            >
              <Send className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
              <span>{t('nav.contact', 'Contact')}</span>
            </a>
          </nav>
        </div>

        {/* Footer of Drawer */}
        <div className="pt-6 border-t border-slate-200 dark:border-slate-800 space-y-2.5">
          {!currentUser ? (
            <Link
              href="/login"
              onClick={onClose}
              className="w-full flex items-center justify-center gap-2 py-2.5 rounded-xl bg-slate-100 dark:bg-slate-900 hover:bg-slate-200 dark:hover:bg-slate-800 text-slate-800 dark:text-slate-100 border border-slate-200 dark:border-slate-700 text-xs font-bold transition-all"
            >
              <UserIcon className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
              <span>{isAr ? 'تسجيل الدخول / حسابي' : 'Connexion / Mon Compte'}</span>
            </Link>
          ) : (
            <div className="space-y-2">
              <Link
                href="/dashboard"
                onClick={onClose}
                className="w-full flex items-center justify-center gap-2 py-2.5 rounded-xl bg-slate-100 dark:bg-slate-900 text-slate-800 dark:text-slate-100 border border-emerald-500/30 text-xs font-bold"
              >
                <LayoutDashboard className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                <span>{isAr ? 'فضاء العميل الخاص بي' : 'Mon Espace Client'}</span>
              </Link>
              {isAdminEmail(currentUser.email) && (
                <Link
                  href="/admin"
                  onClick={onClose}
                  className="w-full flex items-center justify-center gap-2 py-2.5 rounded-xl bg-emerald-500/15 text-emerald-700 dark:text-emerald-400 border border-emerald-500/30 text-xs font-bold"
                >
                  <ShieldCheck className="w-4 h-4" />
                  <span>{isAr ? 'لوحة الإدارة' : 'Administration'}</span>
                </Link>
              )}
              <button
                type="button"
                onClick={async () => {
                  await signOut(auth);
                  onClose();
                }}
                className="w-full flex items-center justify-center gap-2 py-2 rounded-xl text-rose-600 dark:text-rose-400 hover:bg-rose-500/10 text-xs font-bold"
              >
                <LogOut className="w-3.5 h-3.5" />
                <span>{isAr ? 'تسجيل الخروج' : 'Déconnexion'}</span>
              </button>
            </div>
          )}

          <a
            href={`https://wa.me/${formatWhatsAppPhone(
              contact.whatsappNumber
            )}?text=Bonjour%20Pro%20System%20Apps,%20je%20souhaite%20des%20informations%20sur%20vos%20services`}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full flex items-center justify-center gap-2 py-2.5 rounded-xl bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-700 dark:text-emerald-400 border border-emerald-500/30 text-xs font-bold transition-all"
          >
            <MessageCircle className="w-4 h-4" />
            <span>{t('nav.whatsappDirect', 'WhatsApp Direct')}</span>
          </a>

          <a
            href="#contact"
            onClick={onClose}
            className="w-full flex items-center justify-center gap-2 py-3 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-400 hover:to-teal-500 text-slate-950 text-xs font-black shadow-lg shadow-emerald-500/20 transition-all"
          >
            <Send className="w-3.5 h-3.5" />
            <span>{t('nav.quoteCta', 'Demander un devis')}</span>
          </a>
        </div>
      </div>
    </div>
  );
}
