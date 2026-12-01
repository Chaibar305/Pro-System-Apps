'use client';

import React from 'react';
import { useLocale } from '@/context/LocaleContext';
import { useContactSettings } from '@/hooks/useContactSettings';
import { formatWhatsAppPhone } from '@/lib/whatsapp';
import { MessageCircle } from 'lucide-react';

export default function FloatingWhatsApp() {
  const { locale, dir } = useLocale();
  const { contact } = useContactSettings();

  const prefilledMessages: Record<string, string> = {
    fr: "Bonjour Pro System Apps, je souhaite échanger sur un projet de développement logiciel ou d'automatisation IA.",
    ar: 'السلام عليكم برو سيستم آبس، أرغب في الاستفسار عن خدمات تطوير البرمجيات أو أتمتة الذكاء الاصطناعي.',
    en: 'Hello Pro System Apps, I would like to discuss a custom software or AI automation project.',
    es: 'Hola Pro System Apps, me gustaría consultar sobre un proyecto de software a medida o automatización con IA.',
  };

  const message = encodeURIComponent(
    prefilledMessages[locale] || prefilledMessages.fr
  );
  const whatsappUrl = `https://wa.me/${formatWhatsAppPhone(
    contact.whatsappNumber
  )}?text=${message}`;

  return (
    <aside
      aria-label="Contact WhatsApp"
      className={`fixed bottom-8 ${
        dir === 'rtl' ? 'left-8' : 'right-8'
      } z-50 flex items-center group`}
      dir={dir}
    >
      {/* Enhanced tooltip on hover */}
      <span
        className={`hidden sm:inline-block ${
          dir === 'rtl' ? 'ml-4' : 'mr-4'
        } px-4 py-2 rounded-xl bg-slate-900/95 text-white text-sm font-semibold shadow-2xl border border-slate-700/80 backdrop-blur-md opacity-0 group-hover:opacity-100 transition-all duration-200 pointer-events-none whitespace-nowrap`}
      >
        <span className="flex items-center gap-2">
          <MessageCircle className="w-4 h-4 text-green-400" />
          <span>WhatsApp Direct • {contact.whatsappDisplay}</span>
        </span>
      </span>

      {/* Enhanced Floating Button with pulsing emerald ring and glow */}
      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="relative flex items-center justify-center w-16 h-16 rounded-full bg-gradient-to-tr from-[#128C7E] to-[#25D366] text-white shadow-2xl shadow-emerald-500/50 hover:shadow-emerald-500/70 hover:scale-110 active:scale-95 transition-all duration-300 overflow-hidden"
        aria-label="Contacter Pro System Apps sur WhatsApp"
      >
        <span className="absolute -inset-1 rounded-full bg-emerald-400 opacity-50 animate-ping pointer-events-none" />
        <span className="absolute -inset-2 rounded-full bg-emerald-500/30 animate-pulse pointer-events-none" />
        <MessageCircle className="w-8 h-8 fill-white stroke-none" />
      </a>
    </aside>
  );
}
