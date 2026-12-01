'use client';

import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { Locale, Direction, Currency, CurrencyConfig } from '@/types';

import fr from '@/locales/fr.json';
import ar from '@/locales/ar.json';
import en from '@/locales/en.json';
import es from '@/locales/es.json';

const dictionaries: Record<Locale, any> = {
  fr,
  ar,
  en,
  es,
};

export const CURRENCIES: Record<Currency, CurrencyConfig> = {
  MAD: {
    code: 'MAD',
    symbol: 'MAD',
    rateFromMAD: 1,
    decimals: 0,
    label: 'Dirham Marocain (MAD)',
  },
  EUR: {
    code: 'EUR',
    symbol: '€',
    rateFromMAD: 0.092,
    decimals: 0,
    label: 'Euro (€)',
  },
  USD: {
    code: 'USD',
    symbol: '$',
    rateFromMAD: 0.10,
    decimals: 0,
    label: 'US Dollar ($)',
  },
};

interface LocaleContextType {
  locale: Locale;
  dir: Direction;
  currency: Currency;
  isPreferenceModalOpen: boolean;
  openPreferenceModal: () => void;
  closePreferenceModal: () => void;
  setLocaleAndCurrency: (newLocale: Locale, newCurrency: Currency) => void;
  formatPrice: (amountInMAD: number) => string;
  t: (path: string, fallback?: string) => string;
}

const LocaleContext = createContext<LocaleContextType | undefined>(undefined);

export function LocaleProvider({ children }: { children: ReactNode }) {
  const [locale, setLocaleState] = useState<Locale>('fr');
  const [currency, setCurrencyState] = useState<Currency>('MAD');
  const [isPreferenceModalOpen, setIsPreferenceModalOpen] = useState(false);
  const [isMounted, setIsMounted] = useState(false);

  // Initialize from localStorage safely on mount
  useEffect(() => {
    setIsMounted(true);
    try {
      const savedLocale = localStorage.getItem('psa_locale') as Locale | null;
      const savedCurrency = localStorage.getItem('psa_currency') as Currency | null;

      if (savedLocale && ['fr', 'ar', 'en', 'es'].includes(savedLocale)) {
        setLocaleState(savedLocale);
      }
      if (savedCurrency && ['MAD', 'EUR', 'USD'].includes(savedCurrency)) {
        setCurrencyState(savedCurrency);
      }
    } catch {
      // localStorage may fail in private mode or SSR
    }
  }, []);

  const dir: Direction = locale === 'ar' ? 'rtl' : 'ltr';

  // Apply attributes to document root whenever locale changes
  useEffect(() => {
    if (typeof document !== 'undefined') {
      document.documentElement.lang = locale;
      document.documentElement.dir = dir;
      if (locale === 'ar') {
        document.documentElement.classList.add('font-cairo');
        document.documentElement.classList.remove('font-sans');
      } else {
        document.documentElement.classList.remove('font-cairo');
        document.documentElement.classList.add('font-sans');
      }
    }
  }, [locale, dir]);

  const setLocaleAndCurrency = (newLocale: Locale, newCurrency: Currency) => {
    setLocaleState(newLocale);
    setCurrencyState(newCurrency);
    try {
      localStorage.setItem('psa_locale', newLocale);
      localStorage.setItem('psa_currency', newCurrency);
    } catch {
      // ignore storage error
    }
  };

  const openPreferenceModal = () => setIsPreferenceModalOpen(true);
  const closePreferenceModal = () => setIsPreferenceModalOpen(false);

  // Currency Formatter
  const formatPrice = (amountInMAD: number): string => {
    const config = CURRENCIES[currency] || CURRENCIES.MAD;
    const converted = amountInMAD * config.rateFromMAD;
    const formattedNumber = new Intl.NumberFormat(locale === 'ar' ? 'ar-MA' : 'fr-FR', {
      maximumFractionDigits: config.decimals,
    }).format(Math.round(converted));

    if (currency === 'MAD') {
      return `${formattedNumber} ${config.symbol}`;
    }
    if (currency === 'EUR') {
      return `${formattedNumber} ${config.symbol}`;
    }
    return `${config.symbol}${formattedNumber}`;
  };

  // i18n lookup helper
  const t = (path: string, fallback?: string): string => {
    const currentDict = dictionaries[locale] || dictionaries.fr;
    const keys = path.split('.');
    let current: any = currentDict;

    for (const key of keys) {
      if (current && typeof current === 'object' && key in current) {
        current = current[key];
      } else {
        // Fallback to French if key missing in current dict
        let fallbackVal: any = dictionaries.fr;
        for (const fbKey of keys) {
          if (fallbackVal && typeof fallbackVal === 'object' && fbKey in fallbackVal) {
            fallbackVal = fallbackVal[fbKey];
          } else {
            fallbackVal = undefined;
            break;
          }
        }
        return typeof fallbackVal === 'string' ? fallbackVal : fallback || path;
      }
    }

    return typeof current === 'string' ? current : fallback || path;
  };

  return (
    <LocaleContext.Provider
      value={{
        locale,
        dir,
        currency,
        isPreferenceModalOpen,
        openPreferenceModal,
        closePreferenceModal,
        setLocaleAndCurrency,
        formatPrice,
        t,
      }}
    >
      <div dir={dir} className={locale === 'ar' ? 'font-cairo' : 'font-sans'}>
        {children}
      </div>
    </LocaleContext.Provider>
  );
}

export function useLocale() {
  const context = useContext(LocaleContext);
  if (!context) {
    throw new Error('useLocale must be used within a LocaleProvider');
  }
  return context;
}
