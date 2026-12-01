export type Locale = 'fr' | 'ar' | 'en' | 'es';
export type Direction = 'ltr' | 'rtl';
export type Currency = 'MAD' | 'EUR' | 'USD';

export interface CurrencyConfig {
  code: Currency;
  symbol: string;
  rateFromMAD: number; // 1 MAD = X in target currency
  decimals: number;
  label: string;
}

export type ServicePole = 'ai' | 'software' | 'web-mobile' | 'cloud';

export interface ServiceItem {  
  id: string;
  pole: ServicePole;
  iconName: string;
  featured?: boolean;
  badge?: {
    fr: string;
    ar: string;
    en: string;
    es: string;
  };
  title: {
    fr: string;
    ar: string;
    en: string;
    es: string;
  };
  shortDesc: {
    fr: string;
    ar: string;
    en: string;
    es: string;
  };
  fullDesc: {
    fr: string;
    ar: string;
    en: string;
    es: string;
  };
  features: {
    fr: string[];
    ar: string[];
    en: string[];
    es: string[];
  };
  basePriceMAD: number;
  pricingType: 'starting_at' | 'monthly' | 'custom';
}

export interface PricingPlan {
  id: string;
  name: {
    fr: string;
    ar: string;
    en: string;
    es: string;
  };
  tagline: {
    fr: string;
    ar: string;
    en: string;
    es: string;
  };
  priceMAD: number;
  isMonthly?: boolean;
  popular?: boolean;
  pole: ServicePole;
  features: {
    fr: string[];
    ar: string[];
    en: string[];
    es: string[];
  };
}

export interface ContactFormData {
  fullName: string;
  companyName: string;
  email: string;
  phone: string;
  serviceId: string;
  budget: string;
  message: string;
}

export type LeadStatus =
  | 'nouveau'
  | 'en_cours'
  | 'devis_envoye'
  | 'gagne'
  | 'archive';

export type LeadSource = 'formulaire_web' | 'simulateur_ia';

export interface LeadRecord {
  id: string;
  userId?: string;
  fullName: string;
  company: string;
  phone: string;
  email?: string;
  service: string;
  serviceId?: string;
  servicePole?: ServicePole;
  budget: string;
  message: string;
  status: LeadStatus;
  source: LeadSource;
  notes?: string;
  createdAt: number | null;
}

export interface AdminServiceRecord {
  id: string;
  pole: ServicePole;
  titleFr: string;
  titleAr: string;
  shortDescFr?: string;
  shortDescAr?: string;
  priceMAD: number;
  popular: boolean;
  visible: boolean;
  pricingType?: 'starting_at' | 'monthly' | 'custom';
  updatedAt?: number | null;
}

export type BookingStatus =
  | 'confirme'
  | 'termine'
  | 'annule'
  | 'reporte'
  | 'bloque';

export type BookingChannel =
  | 'google_meet'
  | 'whatsapp_call'
  | 'presentiel'
  | 'blocage_admin';

export interface BookingRecord {
  id: string;
  userId?: string;
  topic: string;
  date: string; // YYYY-MM-DD
  timeSlot: string; // e.g. '09:30'
  fullName: string;
  company: string;
  phone: string;
  email?: string;
  channel: BookingChannel;
  notes?: string;
  status: BookingStatus;
  isBlocked?: boolean;
  locale?: Locale;
  createdAt: number | null;
}

export interface ContactSettings {
  whatsappNumber: string;
  whatsappDisplay: string;
  phoneNumbers: string;
  email: string;
  address: string;
  workingHours: string;
  updatedAt?: number | null;
}

export type ConversionEventType = 'Lead' | 'Schedule' | 'Contact' | 'Purchase';

export interface TrackingSettings {
  googleTrackingIds: string[];
  conversionType: ConversionEventType;
  extraGoogleScript: string;
  facebookPixels: string[];
  snapchatPixels: string[];
  tiktokPixels: string[];
  customHeadCode: string;
  customFooterCode: string;
  updatedAt?: number | null;
}
