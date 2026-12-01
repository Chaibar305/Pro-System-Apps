'use client';

import React, { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { onAuthStateChanged, signOut, type User } from 'firebase/auth';
import { auth, isAdminEmail } from '@/lib/firebase';
import { useContactSettings } from '@/hooks/useContactSettings';
import { formatWhatsAppPhone } from '@/lib/whatsapp';
import { useLocale } from '@/context/LocaleContext';
import {
  Globe,
  ChevronDown,
  Menu,
  Send,
  MessageCircle,
  Terminal,
  Calendar,
  User as UserIcon,
  LayoutDashboard,
  ShieldCheck,
  LogOut,
} from 'lucide-react';
import MegaMenu from './MegaMenu';
import MobileDrawer from './MobileDrawer';
import ThemeToggle from './ThemeToggle';
import MagneticButton from './motion/MagneticButton';
import { ServicePole } from '@/types';

interface NavbarProps {
  onSelectPole?: (pole: ServicePole) => void;
}

export default function Navbar({ onSelectPole }: NavbarProps) {
  const { locale, currency, openPreferenceModal, t, dir } = useLocale();
  const { contact } = useContactSettings();
  const isAr = locale === 'ar';

  const [isMegaMenuOpen, setIsMegaMenuOpen] = useState(false);
  const [isMobileDrawerOpen, setIsMobileDrawerOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  // Firebase Auth user state
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [isUserMenuOpen, setIsUserMenuOpen] = useState(false);
  const userMenuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      setCurrentUser(user);
    });
    return () => unsubscribe();
  }, []);

  // Close user dropdown on outside click
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (
        userMenuRef.current &&
        !userMenuRef.current.contains(e.target as Node)
      ) {
        setIsUserMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Monitor scroll for subtle shadow increase
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const flagMap = {
    fr: '🇫🇷',
    ar: '🇲🇦',
    en: '🇺🇸',
    es: '🇪🇸',
  };

  const handleSelectPole = (pole: ServicePole) => {
    if (onSelectPole) {
      onSelectPole(pole);
    }
    const servicesSection = document.getElementById('services');
    if (servicesSection) {
      servicesSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleLogout = async () => {
    setIsUserMenuOpen(false);
    await signOut(auth);
  };

  const userDisplayName =
    currentUser?.displayName ||
    currentUser?.email?.split('@')[0] ||
    (isAr ? 'حسابي' : 'Mon Compte');

  const userInitial = (userDisplayName[0] || 'U').toUpperCase();
  const isUserAdmin = isAdminEmail(currentUser?.email);

  const directWaUrl = `https://wa.me/${formatWhatsAppPhone(
    contact.whatsappNumber
  )}?text=${encodeURIComponent(
    isAr
      ? 'السلام عليكم Pro System Apps، أرغب في الحصول على عرض سعر'
      : 'Bonjour Pro System Apps, je souhaite un devis'
  )}`;

  return (
    <>
      <header
        className={`sticky top-0 z-40 w-full transition-all duration-300 ${
          isScrolled
            ? 'bg-white/85 dark:bg-[#0B0F17]/90 backdrop-blur-xl border-b border-slate-200/80 dark:border-slate-800 shadow-md dark:shadow-xl dark:shadow-black/40'
            : 'bg-white/70 dark:bg-[#0B0F17]/75 backdrop-blur-md border-b border-slate-200/60 dark:border-slate-800/60'
        }`}
        dir={dir}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            {/* Logo */}
            <a
              href="#"
              className="flex items-center gap-3 group focus:outline-none"
              aria-label="Pro System Apps Accueil"
            >
              <div className="relative flex items-center justify-center w-11 h-11 rounded-2xl bg-gradient-to-br from-emerald-500 via-teal-500 to-emerald-700 p-0.5 shadow-lg shadow-emerald-500/20 group-hover:shadow-emerald-500/40 transition-all duration-300 group-hover:scale-105">
                <div className="w-full h-full bg-slate-50 dark:bg-[#0B0F17] rounded-[14px] flex items-center justify-center">
                  <Terminal className="w-5 h-5 text-emerald-600 dark:text-emerald-400 transition-transform group-hover:scale-110" />
                </div>
              </div>
              <div className="flex flex-col">
                <div className="flex items-center gap-1.5">
                  <span className="text-xl font-extrabold tracking-tight text-slate-900 dark:text-white group-hover:text-emerald-600 dark:group-hover:text-emerald-300 transition-colors">
                    PRO SYSTEM
                  </span>
                  <span className="text-xs font-black uppercase px-1.5 py-0.5 rounded bg-emerald-500/15 text-emerald-700 dark:text-emerald-400 border border-emerald-500/30">
                    APPS
                  </span>
                </div>
                <span className="text-[10px] text-slate-500 dark:text-slate-400 font-medium tracking-wider uppercase">
                  Software Engineering & AI
                </span>
              </div>
            </a>

            {/* Desktop Navigation Links */}
            <nav className="hidden lg:flex items-center gap-1 xl:gap-1.5">
              {/* Services with MegaMenu trigger */}
              <div
                className="relative"
                onMouseEnter={() => setIsMegaMenuOpen(true)}
              >
                <button
                  type="button"
                  onClick={() => setIsMegaMenuOpen(!isMegaMenuOpen)}
                  className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-sm font-semibold transition-colors ${
                    isMegaMenuOpen
                      ? 'text-emerald-600 dark:text-emerald-400 bg-slate-100 dark:bg-slate-800/70'
                      : 'text-slate-700 dark:text-slate-200 hover:text-slate-950 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800/40'
                  }`}
                >
                  <span>{t('nav.services', 'Nos Services')}</span>
                  <ChevronDown
                    className={`w-4 h-4 transition-transform duration-200 ${
                      isMegaMenuOpen
                        ? 'rotate-180 text-emerald-600 dark:text-emerald-400'
                        : 'text-slate-400'
                    }`}
                  />
                </button>
              </div>

              <a
                href="#ai-simulator"
                className="px-3 py-2 rounded-xl text-sm font-semibold text-slate-700 dark:text-slate-200 hover:text-slate-950 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800/40 transition-colors"
              >
                {t('nav.aiSimulator', 'Simulateur IA')}
              </a>

              <a
                href="#why-us"
                className="px-3 py-2 rounded-xl text-sm font-semibold text-slate-700 dark:text-slate-200 hover:text-slate-950 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800/40 transition-colors"
              >
                {t('nav.whyUs', 'Pourquoi PSA')}
              </a>

              <a
                href="#pricing"
                className="px-3 py-2 rounded-xl text-sm font-semibold text-slate-700 dark:text-slate-200 hover:text-slate-950 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800/40 transition-colors"
              >
                {t('nav.pricing', 'Tarifs')}
              </a>

              <a
                href="#contact"
                className="px-3 py-2 rounded-xl text-sm font-semibold text-slate-700 dark:text-slate-200 hover:text-slate-950 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800/40 transition-colors"
              >
                {t('nav.contact', 'Contact')}
              </a>
            </nav>

            {/* Desktop Actions (Preferences, Theme Toggle, Booking, Quote CTA & Auth) */}
            <div className="hidden lg:flex items-center gap-2">
              {/* Language & Currency Modal Trigger Button */}
              <button
                type="button"
                onClick={openPreferenceModal}
                className="inline-flex items-center gap-1.5 px-2.5 py-2 rounded-xl bg-white dark:bg-slate-900/80 hover:bg-slate-100 dark:hover:bg-slate-800 border border-slate-200 dark:border-slate-700/80 text-xs font-semibold text-slate-700 dark:text-slate-200 hover:border-emerald-500/50 transition-all shadow-sm"
                title={t('modal.title', 'Préférences')}
              >
                <Globe className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
                <span className="text-xs" role="img" aria-label={locale}>
                  {flagMap[locale]}
                </span>
                <span className="uppercase font-bold tracking-wide">
                  {locale}
                </span>
                <span className="text-slate-400 dark:text-slate-500">|</span>
                <span className="text-emerald-600 dark:text-emerald-400 font-bold">
                  {currency}
                </span>
              </button>

              {/* Theme Toggle */}
              <ThemeToggle />

              {/* Direct WhatsApp Quick Connect */}
              <a
                href={directWaUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2.5 rounded-xl bg-white dark:bg-slate-900/80 hover:bg-slate-100 dark:hover:bg-slate-800 border border-slate-200 dark:border-slate-700/80 text-emerald-600 dark:text-emerald-400 hover:text-emerald-700 dark:hover:text-emerald-300 shadow-sm transition-colors"
                title="WhatsApp Direct"
              >
                <MessageCircle className="w-4 h-4" />
              </a>

              {/* Book Free Consultation (30 min) Button */}
              <a
                href="#booking"
                className="inline-flex items-center gap-1.5 px-3 py-2.5 rounded-xl bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-700 dark:text-emerald-400 border border-emerald-500/30 font-bold text-xs transition-all whitespace-nowrap"
              >
                <Calendar className="w-3.5 h-3.5" />
                <span className="hidden xl:inline">
                  {locale === 'ar'
                    ? 'استشارة مجانية (30د)'
                    : locale === 'en'
                    ? 'Free Consultation (30m)'
                    : locale === 'es'
                    ? 'Consulta Gratis (30m)'
                    : 'Consultation (30 min)'}
                </span>
              </a>

              {/* Request a Quote CTA with Magnetic Physics */}
              <MagneticButton
                href="#contact"
                strength={0.22}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-gradient-to-r from-emerald-500 via-teal-500 to-emerald-600 hover:from-emerald-400 hover:to-teal-500 text-slate-950 font-bold text-xs uppercase tracking-wider shadow-lg shadow-emerald-500/20 hover:shadow-emerald-500/30 transition-all active:scale-[0.98] whitespace-nowrap"
              >
                <Send className="w-3.5 h-3.5" />
                <span>{t('nav.quoteCta', 'Demander un devis')}</span>
              </MagneticButton>

              {/* Auth Status: "Connexion" Button OR User Dropdown */}
              {!currentUser ? (
                <Link
                  href="/login"
                  className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl bg-white dark:bg-slate-900/90 hover:bg-slate-100 dark:hover:bg-slate-800 border border-slate-200 dark:border-slate-700/80 text-slate-800 dark:text-slate-100 hover:border-emerald-500/50 font-bold text-xs transition-all shadow-sm whitespace-nowrap"
                >
                  <UserIcon className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
                  <span>
                    {locale === 'ar'
                      ? 'تسجيل الدخول'
                      : locale === 'en'
                      ? 'Sign In'
                      : locale === 'es'
                      ? 'Acceder'
                      : 'Connexion'}
                  </span>
                </Link>
              ) : (
                <div className="relative" ref={userMenuRef}>
                  <button
                    type="button"
                    onClick={() => setIsUserMenuOpen((prev) => !prev)}
                    className="inline-flex items-center gap-2 pl-2 pr-3 py-1.5 rounded-xl bg-white dark:bg-slate-900/90 hover:bg-slate-100 dark:hover:bg-slate-800 border border-emerald-500/40 text-xs font-bold text-slate-800 dark:text-slate-100 shadow-sm transition-all"
                  >
                    {currentUser.photoURL ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img
                        src={currentUser.photoURL}
                        alt={userDisplayName}
                        className="w-6 h-6 rounded-lg object-cover border border-emerald-500/30"
                      />
                    ) : (
                      <span className="w-6 h-6 rounded-lg bg-gradient-to-br from-[#0D9488] to-emerald-600 text-slate-950 font-black text-xs flex items-center justify-center">
                        {userInitial}
                      </span>
                    )}
                    <span className="max-w-[96px] truncate">
                      {userDisplayName}
                    </span>
                    <ChevronDown
                      className={`w-3.5 h-3.5 text-slate-400 transition-transform ${
                        isUserMenuOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>

                  {isUserMenuOpen && (
                    <div
                      className={`absolute ${
                        dir === 'rtl' ? 'left-0' : 'right-0'
                      } mt-2 w-56 rounded-2xl backdrop-blur-xl bg-white/95 dark:bg-slate-900/95 border border-slate-200 dark:border-slate-800 shadow-2xl p-2 z-50 space-y-1`}
                    >
                      <div className="px-3 py-2 border-b border-slate-100 dark:border-slate-800">
                        <p className="text-xs font-bold text-slate-900 dark:text-white truncate">
                          {userDisplayName}
                        </p>
                        <p className="text-[11px] text-slate-500 dark:text-slate-400 truncate">
                          {currentUser.email}
                        </p>
                      </div>

                      <Link
                        href="/dashboard"
                        onClick={() => setIsUserMenuOpen(false)}
                        className="flex items-center gap-2.5 px-3 py-2.5 rounded-xl text-xs font-bold text-slate-700 dark:text-slate-200 hover:bg-emerald-500/10 hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors"
                      >
                        <LayoutDashboard className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                        <span>
                          {isAr ? 'فضاء العميل الخاص بي' : 'Mon Espace Client'}
                        </span>
                      </Link>

                      {isUserAdmin && (
                        <Link
                          href="/admin"
                          onClick={() => setIsUserMenuOpen(false)}
                          className="flex items-center gap-2.5 px-3 py-2.5 rounded-xl text-xs font-bold text-emerald-700 dark:text-emerald-400 bg-emerald-500/10 hover:bg-emerald-500/20 transition-colors"
                        >
                          <ShieldCheck className="w-4 h-4" />
                          <span>
                            {isAr ? 'لوحة الإدارة' : 'Administration'}
                          </span>
                        </Link>
                      )}

                      <button
                        type="button"
                        onClick={handleLogout}
                        className="w-full flex items-center gap-2.5 px-3 py-2.5 rounded-xl text-xs font-bold text-rose-600 dark:text-rose-400 hover:bg-rose-500/10 transition-colors"
                      >
                        <LogOut className="w-4 h-4" />
                        <span>{isAr ? 'تسجيل الخروج' : 'Déconnexion'}</span>
                      </button>
                    </div>
                  )}
                </div>
              )}
            </div>

            {/* Mobile Controls */}
            <div className="flex items-center gap-2 lg:hidden">
              <button
                type="button"
                onClick={openPreferenceModal}
                className="inline-flex items-center gap-1.5 p-2 rounded-xl bg-white dark:bg-slate-900/80 border border-slate-200 dark:border-slate-800 text-xs font-semibold text-slate-800 dark:text-slate-200 shadow-sm"
                aria-label="Changer langue et devise"
              >
                <Globe className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                <span>{flagMap[locale]}</span>
                <span className="text-emerald-600 dark:text-emerald-400 font-bold">
                  {currency}
                </span>
              </button>

              <ThemeToggle />

              <button
                type="button"
                onClick={() => setIsMobileDrawerOpen(true)}
                className="p-2.5 rounded-xl bg-white dark:bg-slate-900/80 border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 hover:text-slate-950 dark:hover:text-white shadow-sm"
                aria-label="Ouvrir le menu"
              >
                <Menu className="w-6 h-6" />
              </button>
            </div>
          </div>
        </div>

        {/* MegaMenu Dropdown */}
        <MegaMenu
          isOpen={isMegaMenuOpen}
          onClose={() => setIsMegaMenuOpen(false)}
          onSelectPole={handleSelectPole}
        />
      </header>

      {/* Mobile Drawer */}
      <MobileDrawer
        isOpen={isMobileDrawerOpen}
        onClose={() => setIsMobileDrawerOpen(false)}
        onSelectPole={handleSelectPole}
      />
    </>
  );
}
