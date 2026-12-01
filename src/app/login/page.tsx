'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import {
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  signInWithPopup,
  updateProfile,
  onAuthStateChanged,
  type User,
} from 'firebase/auth';
import {
  auth,
  googleProvider,
  isFirebaseConfigured,
  isAdminEmail,
} from '@/lib/firebase';
import { useLocale } from '@/context/LocaleContext';
import ThemeToggle from '@/components/ThemeToggle';
import {
  Terminal,
  Lock,
  Mail,
  User as UserIcon,
  Eye,
  EyeOff,
  ArrowLeft,
  AlertCircle,
  Sparkles,
  Globe,
  ShieldCheck,
} from 'lucide-react';

export default function UnifiedLoginPage() {
  const router = useRouter();
  const { locale, currency, setLocaleAndCurrency, dir } = useLocale();
  const isAr = locale === 'ar';

  const [mode, setMode] = useState<'login' | 'register'>('login');
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [isGoogleLoading, setIsGoogleLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSmartRedirect = (user: User) => {
    if (isAdminEmail(user.email)) {
      router.replace('/admin');
    } else {
      router.replace('/dashboard');
    }
  };

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      if (currentUser) {
        if (isAdminEmail(currentUser.email)) {
          router.replace('/admin');
        } else {
          router.replace('/dashboard');
        }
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
          : 'E-mail ou mot de passe incorrect.';
      case 'auth/email-already-in-use':
        return isAr
          ? 'هذا البريد الإلكتروني مستخدم بالفعل. يرجى تسجيل الدخول.'
          : 'Cette adresse e-mail est déjà utilisée. Veuillez vous connecter.';
      case 'auth/weak-password':
        return isAr
          ? 'كلمة المرور ضعيفة جداً (يجب أن تتكون من 6 أحرف على الأقل).'
          : 'Le mot de passe doit contenir au moins 6 caractères.';
      case 'auth/invalid-email':
        return isAr
          ? 'صيغة البريد الإلكتروني غير صالحة.'
          : 'Adresse e-mail invalide.';
      case 'auth/popup-closed-by-user':
        return isAr
          ? 'تم إغلاق نافذة تسجيل الدخول عبر Google قبل إتمام العملية.'
          : 'La fenêtre de connexion Google a été fermée.';
      case 'auth/operation-not-allowed':
        return isAr
          ? 'يرجى تفعيل مزود تسجيل الدخول (Google أو Email) في لوحة تحكم Firebase.'
          : "Cette méthode de connexion n'est pas encore activée dans Firebase Console > Authentication.";
      case 'auth/too-many-requests':
        return isAr
          ? 'تم حظر المحاولات مؤقتاً لكثرة الطلبات. يرجى الانتظار قليلاً.'
          : 'Trop de tentatives. Veuillez patienter quelques minutes.';
      default:
        return isAr
          ? 'تعذر تسجيل الدخول. يرجى التحقق من بياناتك والمحاولة مرة أخرى.'
          : 'Authentification impossible. Vérifiez vos identifiants et réessayez.';
    }
  };

  const handleGoogleLogin = async () => {
    setError('');
    setIsGoogleLoading(true);
    try {
      const cred = await signInWithPopup(auth, googleProvider);
      handleSmartRedirect(cred.user);
    } catch (err: unknown) {
      const firebaseErr = err as { code?: string };
      setError(mapFirebaseAuthError(firebaseErr?.code || 'unknown'));
    } finally {
      setIsGoogleLoading(false);
    }
  };

  const handleEmailAuth = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);

    try {
      if (mode === 'login') {
        const cred = await signInWithEmailAndPassword(
          auth,
          email.trim(),
          password
        );
        handleSmartRedirect(cred.user);
      } else {
        const cred = await createUserWithEmailAndPassword(
          auth,
          email.trim(),
          password
        );
        if (fullName.trim()) {
          await updateProfile(cred.user, {
            displayName: fullName.trim(),
          });
        }
        handleSmartRedirect(cred.user);
      }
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
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[620px] h-[360px] bg-gradient-to-tr from-[#0D9488]/20 via-emerald-500/15 to-transparent rounded-full blur-[130px] pointer-events-none" />
      <div className="absolute bottom-10 right-10 w-80 h-80 bg-[#064E3B]/20 rounded-full blur-[110px] pointer-events-none" />

      {/* Top Navigation & Theme Controls */}
      <div className="w-full max-w-md flex items-center justify-between mb-6 relative z-10">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-xs font-bold text-slate-600 dark:text-slate-300 hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors"
        >
          <ArrowLeft className="w-4 h-4 rtl:rotate-180" />
          <span>{isAr ? 'العودة إلى الموقع' : 'Retour au site'}</span>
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

      {/* Main Glassmorphism Auth Card */}
      <div className="w-full max-w-md relative z-10 rounded-3xl backdrop-blur-xl bg-white/90 dark:bg-slate-900/80 border border-slate-200/90 dark:border-emerald-500/20 shadow-2xl p-6 sm:p-8">
        {/* Header */}
        <div className="text-center mb-6">
          <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-gradient-to-br from-[#0D9488] via-emerald-500 to-[#064E3B] p-0.5 shadow-lg shadow-emerald-500/25 mb-3">
            <div className="w-full h-full bg-slate-50 dark:bg-[#0B0F17] rounded-[14px] flex items-center justify-center">
              <Terminal className="w-6 h-6 text-emerald-600 dark:text-emerald-400" />
            </div>
          </div>

          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-700 dark:text-emerald-400 text-[11px] font-bold uppercase tracking-wider mb-2 block mx-auto w-fit">
            <Sparkles className="w-3 h-3" />
            <span>
              {isAr ? 'بوابة العملاء والإدارة PSA' : 'Portail Client & Admin PSA'}
            </span>
          </div>

          <h1 className="text-2xl font-black text-slate-900 dark:text-white tracking-tight">
            {mode === 'login'
              ? isAr
                ? 'تسجيل الدخول إلى حسابك'
                : 'Connexion à votre espace'
              : isAr
              ? 'إنشاء حساب عميل جديد'
              : 'Créer votre compte client'}
          </h1>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
            {isAr
              ? 'تابع طلبات عروض الأسعار، مواعيد الاستشارة ومشاريعك في الوقت الفعلي'
              : 'Suivez vos demandes de devis, vos rendez-vous et vos projets en temps réel'}
          </p>
        </div>

        {/* Mode Switcher Tabs (Connexion / Inscription) */}
        <div className="grid grid-cols-2 p-1 rounded-2xl bg-slate-100 dark:bg-slate-950/80 border border-slate-200/80 dark:border-slate-800 mb-6">
          <button
            type="button"
            onClick={() => {
              setMode('login');
              setError('');
            }}
            className={`py-2.5 rounded-xl text-xs font-bold transition-all ${
              mode === 'login'
                ? 'bg-white dark:bg-slate-900 text-emerald-600 dark:text-emerald-400 shadow-sm'
                : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
            }`}
          >
            {isAr ? 'تسجيل الدخول' : 'Connexion'}
          </button>
          <button
            type="button"
            onClick={() => {
              setMode('register');
              setError('');
            }}
            className={`py-2.5 rounded-xl text-xs font-bold transition-all ${
              mode === 'register'
                ? 'bg-white dark:bg-slate-900 text-emerald-600 dark:text-emerald-400 shadow-sm'
                : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
            }`}
          >
            {isAr ? 'حساب جديد' : 'Créer un compte'}
          </button>
        </div>

        {!isFirebaseConfigured && (
          <div className="mb-5 p-3.5 rounded-xl bg-amber-500/10 border border-amber-500/30 text-amber-800 dark:text-amber-300 text-xs">
            {isAr
              ? 'يرجى ضبط متغيرات NEXT_PUBLIC_FIREBASE_* في ملف .env.local.'
              : 'Configurez NEXT_PUBLIC_FIREBASE_* dans .env.local pour activer Firebase Auth.'}
          </div>
        )}

        {error && (
          <div className="mb-5 p-3.5 rounded-xl bg-rose-500/10 border border-rose-500/30 text-rose-700 dark:text-rose-300 text-xs flex items-center gap-2.5">
            <AlertCircle className="w-4 h-4 shrink-0" />
            <span>{error}</span>
          </div>
        )}

        {/* 1-Click Google Login Button */}
        <button
          type="button"
          onClick={handleGoogleLogin}
          disabled={isGoogleLoading || isLoading}
          className="w-full py-3.5 px-4 rounded-xl bg-white dark:bg-slate-950 hover:bg-slate-50 dark:hover:bg-slate-800/80 text-slate-800 dark:text-slate-100 border border-slate-300 dark:border-slate-700 font-bold text-xs flex items-center justify-center gap-3 shadow-sm transition-all hover:border-emerald-500/50 disabled:opacity-50"
        >
          {/* Official Google G SVG */}
          <svg className="w-4 h-4 shrink-0" viewBox="0 0 24 24">
            <path
              fill="#4285F4"
              d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
            />
            <path
              fill="#34A853"
              d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
            />
            <path
              fill="#FBBC05"
              d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
            />
            <path
              fill="#EA4335"
              d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
            />
          </svg>
          <span>
            {isGoogleLoading
              ? isAr
                ? 'جاري الاتصال بـ Google...'
                : 'Connexion Google en cours...'
              : isAr
              ? 'المتابعة باستخدام Google'
              : 'Continuer avec Google'}
          </span>
        </button>

        {/* Divider */}
        <div className="relative my-6">
          <div className="absolute inset-0 flex items-center">
            <div className="w-full border-t border-slate-200 dark:border-slate-800" />
          </div>
          <div className="relative flex justify-center text-[11px] uppercase">
            <span className="bg-white dark:bg-slate-900 px-3 text-slate-400 font-semibold">
              {isAr ? 'أو عبر البريد الإلكتروني' : 'Ou par e-mail'}
            </span>
          </div>
        </div>

        {/* Classic Email & Password Form */}
        <form onSubmit={handleEmailAuth} className="space-y-4">
          {mode === 'register' && (
            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
                {isAr ? 'الاسم الكامل / الشركة' : 'Nom complet ou Entreprise'}
              </label>
              <div className="relative">
                <UserIcon
                  className={`w-4 h-4 text-slate-400 absolute top-1/2 -translate-y-1/2 ${
                    isAr ? 'right-3.5' : 'left-3.5'
                  }`}
                />
                <input
                  type="text"
                  required
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder={isAr ? 'كريم العمراني' : 'Karim El Amrani'}
                  className={`w-full py-3 rounded-xl bg-white dark:bg-slate-950/80 border border-slate-300 dark:border-slate-700/80 text-sm text-slate-900 dark:text-white placeholder-slate-400 focus:border-emerald-500 focus:outline-none focus:ring-1 focus:ring-emerald-500 transition-colors ${
                    isAr ? 'pr-10 pl-4' : 'pl-10 pr-4'
                  }`}
                />
              </div>
            </div>
          )}

          <div>
            <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
              {isAr ? 'البريد الإلكتروني' : 'Adresse E-mail'}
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
                placeholder="client@entreprise.ma"
                dir="ltr"
                className={`w-full py-3 rounded-xl bg-white dark:bg-slate-950/80 border border-slate-300 dark:border-slate-700/80 text-sm text-slate-900 dark:text-white placeholder-slate-400 focus:border-emerald-500 focus:outline-none focus:ring-1 focus:ring-emerald-500 transition-colors ${
                  isAr ? 'pr-10 pl-4 text-left' : 'pl-10 pr-4'
                }`}
              />
            </div>
          </div>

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
                minLength={6}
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
                {showPassword ? (
                  <EyeOff className="w-4 h-4" />
                ) : (
                  <Eye className="w-4 h-4" />
                )}
              </button>
            </div>
          </div>

          <button
            type="submit"
            disabled={isLoading || isGoogleLoading}
            className="w-full mt-2 py-3.5 rounded-xl bg-gradient-to-r from-[#0D9488] via-emerald-500 to-teal-600 hover:brightness-110 text-slate-950 font-black text-xs uppercase tracking-wider shadow-lg shadow-emerald-500/25 transition-all hover:scale-[1.01] active:scale-[0.99] disabled:opacity-50"
          >
            {isLoading
              ? isAr
                ? 'جاري المعالجة...'
                : 'Authentification...'
              : mode === 'login'
              ? isAr
                ? 'تسجيل الدخول'
                : 'Se connecter'
              : isAr
              ? 'إنشاء حسابي والوصول إلى لوحتي'
              : 'Créer mon compte & Accéder au Portail'}
          </button>
        </form>

        <div className="mt-6 pt-5 border-t border-slate-200 dark:border-slate-800 flex items-center justify-center gap-2 text-[11px] text-slate-500 dark:text-slate-400">
          <ShieldCheck className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
          <span>
            {isAr
              ? 'توجيه ذكي تلقائي (لوحة العميل / الإدارة)'
              : 'Redirection intelligente Espace Client / Console Admin'}
          </span>
        </div>
      </div>
    </div>
  );
}
