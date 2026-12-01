'use client';

import React, { useEffect, useState, ReactNode } from 'react';
import { useRouter } from 'next/navigation';
import { onAuthStateChanged, type User } from 'firebase/auth';
import { auth } from '@/lib/firebase';
import { useLocale } from '@/context/LocaleContext';
import { ShieldCheck } from 'lucide-react';

interface ProtectedRouteProps {
  children: ReactNode | ((user: User) => ReactNode);
}

export default function ProtectedRoute({ children }: ProtectedRouteProps) {
  const router = useRouter();
  const { locale, dir } = useLocale();
  const isAr = locale === 'ar';

  const [user, setUser] = useState<User | null>(null);
  const [checking, setChecking] = useState(true);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (firebaseUser) => {
      if (!firebaseUser) {
        setUser(null);
        setChecking(false);
        router.replace('/admin/login');
      } else {
        setUser(firebaseUser);
        setChecking(false);
      }
    });

    return () => unsubscribe();
  }, [router]);

  if (checking || !user) {
    return (
      <div
        dir={dir}
        className="min-h-screen bg-slate-50 dark:bg-[#0B0F17] flex flex-col items-center justify-center p-6 transition-colors"
      >
        <div className="p-6 rounded-3xl backdrop-blur-xl bg-white/85 dark:bg-slate-900/75 border border-slate-200 dark:border-slate-800 shadow-2xl flex flex-col items-center gap-4">
          <div className="relative w-14 h-14 rounded-2xl bg-emerald-500/15 border border-emerald-500/30 flex items-center justify-center text-emerald-600 dark:text-emerald-400">
            <ShieldCheck className="w-7 h-7 animate-pulse" />
          </div>
          <div className="text-center">
            <p className="text-sm font-bold text-slate-900 dark:text-white">
              {isAr
                ? 'جاري التحقق من صلاحيات المسؤول...'
                : 'Vérification de session administrateur...'}
            </p>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
              Pro System Apps • Secure Admin Console
            </p>
          </div>
        </div>
      </div>
    );
  }

  return <>{typeof children === 'function' ? children(user) : children}</>;
}
