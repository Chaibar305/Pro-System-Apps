'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import {
  signInWithEmailAndPassword,
  onAuthStateChanged,
} from 'firebase/auth';
import { auth, isFirebaseConfigured } from '@/lib/firebase';
import { useLocale } from '@/context/LocaleContext';
import ThemeToggle from '@/components/ThemeToggle';
import {
  Terminal,
  Lock,
  Mail,
  Eye,
  EyeOff,
  ArrowLeft,
  AlertCircle,
  Sparkles,
  Globe,
  ShieldCheck,
} from 'lucide-react';

export default function AdminLoginPage() {
  const router = useRouter();
  const { locale, currency, setLocaleAndCurrency, dir } = useLocale();
  const isAr = locale === 'ar';

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      if (currentUser) {
        router.replace('/admin');
      }
    });
    return () => unsubscribe();
  }, [router]);

  const mapFirebaseAuthError = (code: string): string => {
    switch (code) {
      case 'auth/invalid-credential':
      case 'auth/wrong-password':
      case 'auth/user-not-found':
        return isAr
          ? 'البريد الإلكتروني أو كلمة المرور غير صحيحة.'
          : 'Email ou mot de passe incorrect.';
      case 'auth/invalid-email':
        return isAr
          ? 'صيغة البريد الإلكتروني غير صالحة.'
          : 'Adresse email invalide.';
      case 'auth/too-many-requests':
        return isAr
          ? 'تم حظر المحاولات مؤقتاً لكثرة الطلبات. يرجى الانتظار قليلاً.'
          : 'Trop de tentatives échouées. Veuillez patienter quelques minutes.';
      case 'auth/network-request-failed':
        return isAr
          ? 'تعذر الاتصال بخوادم Firebase. تحقق من اتصالك بالإنترنت.'
          : 'Erreur réseau lors de la connexion à Firebase.';
      case 'auth/user-disabled':
        return isAr
          ? 'تم تعطيل حساب المسؤول هذا.'
          : 'Ce compte administrateur a été désactivé.';
      default:
        return isAr
          ? 'تعذر تسجيل الدخول. يرجى التحقق من إعدادات Firebase.'
          : 'Connexion impossible. Vérifiez vos identifiants ou la configuration Firebase.';
    }
  };

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);

    try {
      await signInWithEmailAndPassword(auth, email.trim(), password);
      router.replace('/admin');
    } catch (err: unknown) {
      const firebaseErr = err as { code?: string };
      setError(mapFirebaseAuthError(firebaseErr?.code || 'unknown'));
    } finally {
      setIsLoading(false);
    }
  };

  const toggleLanguage = () => {
    setLocaleAndCurrency(isAr ? 'fr' : 'ar', currency);
  };

  return (
    <div
      dir={dir}
      className="min-h-screen relative overflow-hidden bg-slate-50 dark:bg-[#0B0F17] flex flex-col justify-center items-center p-4 sm:p-6 transition-colors duration-300"
    >
      {/* Ambient emerald glows */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[350px] bg-gradient-to-tr from-emerald-500/20 via-teal-500/15 to-transparent rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-10 right-10 w-80 h-80 bg-cyan-500/10 rounded-full blur-[100px] pointer-events-none" />

      {/* Top Controls Bar */}
      <div className="w-full max-w-md flex items-center justify-between mb-6 relative z-10">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-xs font-bold text-slate-600 dark:text-slate-300 hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors"
        >
          <ArrowLeft className="w-4 h-4 rtl:rotate-180" />
          <span>{isAr ? 'العودة إلى الموقع' : 'Retour au site public'}</span>
        </Link>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={toggleLanguage}
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-white dark:bg-slate-900/80 border border-slate-200 dark:border-slate-800 text-xs font-bold text-slate-700 dark:text-slate-200 hover:border-emerald-500/40 shadow-sm transition-colors"
          >
            <Globe className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
            <span>{isAr ? 'FR' : 'AR'}</span>
          </button>
          <ThemeToggle />
        </div>
      </div>

      {/* Glassmorphism Login Card */}
      <div className="w-full max-w-md relative z-10 rounded-3xl backdrop-blur-xl bg-white/85 dark:bg-slate-900/75 border border-slate-200/90 dark:border-emerald-500/20 shadow-2xl p-6 sm:p-8">
        {/* Brand Header */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-gradient-to-br from-emerald-400 via-teal-500 to-emerald-700 p-0.5 shadow-lg shadow-emerald-500/25 mb-4">
            <div className="w-full h-full bg-slate-50 dark:bg-[#0B0F17] rounded-[14px] flex items-center justify-center">
              <Terminal className="w-6 h-6 text-emerald-600 dark:text-emerald-400" />
            </div>
          </div>

          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-700 dark:text-emerald-400 text-[11px] font-bold uppercase tracking-wider mb-3 block mx-auto w-fit">
            <Sparkles className="w-3 h-3" />
            <span>PSA Admin Console</span>
          </div>

          <h1 className="text-2xl font-black text-slate-900 dark:text-white tracking-tight">
            {isAr ? 'تسجيل دخول الإدارة' : 'Connexion Administrateur'}
          </h1>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1.5">
            {isAr
              ? 'الوصول الآمن إلى لوحة تحكم العملاء والخدمات'
              : 'Accès sécurisé au CRM Leads & gestion du catalogue'}
          </p>
        </div>

        {!isFirebaseConfigured && (
          <div className="mb-5 p-3.5 rounded-xl bg-amber-500/10 border border-amber-500/30 text-amber-800 dark:text-amber-300 text-xs leading-relaxed">
            <strong>{isAr ? 'تنبيه الإعداد :' : 'Configuration requise :'}</strong>{' '}
            {isAr
              ? 'متغيرات Firebase غير مضبوطة بعد في .env.local.'
              : 'Ajoutez vos clés NEXT_PUBLIC_FIREBASE_* dans .env.local pour activer Firebase Auth.'}
          </div>
        )}

        {error && (
          <div className="mb-5 p-3.5 rounded-xl bg-rose-500/10 border border-rose-500/30 text-rose-700 dark:text-rose-300 text-xs flex items-center gap-2.5">
            <AlertCircle className="w-4 h-4 shrink-0" />
            <span>{error}</span>
          </div>
        )}

        <form onSubmit={handleLogin} className="space-y-4">
          {/* Email */}
          <div>
            <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
              {isAr ? 'البريد الإلكتروني للمسؤول' : 'Email Administrateur'}
            </label>
            <div className="relative">
              <Mail
                className={`w-4 h-4 text-slate-400 absolute top-1/2 -translate-y-1/2 ${
                  isAr ? 'right-3.5' : 'left-3.5'
                }`}
              />
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="admin@prosystemapps.com"
                dir="ltr"
                className={`w-full py-3 rounded-xl bg-white dark:bg-slate-950/80 border border-slate-300 dark:border-slate-700/80 text-sm text-slate-900 dark:text-white placeholder-slate-400 focus:border-emerald-500 focus:outline-none focus:ring-1 focus:ring-emerald-500 transition-colors ${
                  isAr ? 'pr-10 pl-4 text-left' : 'pl-10 pr-4'
                }`}
              />
            </div>
          </div>

          {/* Password */}
          <div>
            <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
              {isAr ? 'كلمة المرور' : 'Mot de passe'}
            </label>
            <div className="relative">
              <Lock
                className={`w-4 h-4 text-slate-400 absolute top-1/2 -translate-y-1/2 ${
                  isAr ? 'right-3.5' : 'left-3.5'
                }`}
              />
              <input
                type={showPassword ? 'text' : 'password'}
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••••••"
                dir="ltr"
                className={`w-full py-3 rounded-xl bg-white dark:bg-slate-950/80 border border-slate-300 dark:border-slate-700/80 text-sm text-slate-900 dark:text-white placeholder-slate-400 focus:border-emerald-500 focus:outline-none focus:ring-1 focus:ring-emerald-500 transition-colors ${
                  isAr ? 'pr-10 pl-10 text-left' : 'pl-10 pr-10'
                }`}
              />
              <button
                type="button"
                onClick={() => setShowPassword((prev) => !prev)}
                className={`absolute top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 ${
                  isAr ? 'left-3.5' : 'right-3.5'
                }`}
                aria-label="Afficher ou masquer le mot de passe"
              >
                {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
          </div>

          <button
            type="submit"
            disabled={isLoading}
            className="w-full mt-2 py-3.5 rounded-xl bg-gradient-to-r from-emerald-500 via-teal-500 to-emerald-600 hover:from-emerald-400 hover:to-teal-500 text-slate-950 font-black text-xs uppercase tracking-wider shadow-lg shadow-emerald-500/25 transition-all hover:scale-[1.01] active:scale-[0.99] disabled:opacity-50"
          >
            {isLoading
              ? isAr
                ? 'جاري تسجيل الدخول...'
                : 'Authentification...'
              : isAr
              ? 'الدخول إلى لوحة التحكم'
              : 'Accéder au Dashboard Admin'}
          </button>
        </form>

        <div className="mt-6 pt-5 border-t border-slate-200 dark:border-slate-800 flex items-center justify-center gap-2 text-[11px] text-slate-500 dark:text-slate-400">
          <ShieldCheck className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
          <span>
            {isAr
              ? 'حماية مشفرة عبر Firebase Authentication'
              : 'Session sécurisée par Firebase Authentication'}
          </span>
        </div>
      </div>
    </div>
  );
}
