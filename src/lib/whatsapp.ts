/**
 * Formats Moroccan and international phone numbers for WhatsApp wa.me links.
 * Converts local formats like `06 12 34 56 78` or `07...` into `212612345678`.
 */
export function formatWhatsAppPhone(rawPhone: string): string {
  let cleaned = rawPhone.replace(/[^\d+]/g, '');

  if (cleaned.startsWith('+')) {
    cleaned = cleaned.slice(1);
  }
  if (cleaned.startsWith('00')) {
    cleaned = cleaned.slice(2);
  }

  // Convert Moroccan local mobile/landline number (06..., 07..., 05...) to 212...
  if (cleaned.startsWith('0') && cleaned.length >= 9) {
    cleaned = `212${cleaned.slice(1)}`;
  }

  return cleaned;
}

/**
 * Builds a personalized wa.me URL for contacting a lead from the Admin CRM.
 */
export function buildLeadWhatsAppUrl(
  rawPhone: string,
  fullName: string,
  serviceName: string,
  locale: 'fr' | 'ar' = 'fr'
): string {
  const formattedPhone = formatWhatsAppPhone(rawPhone);
  const message =
    locale === 'ar'
      ? `السلام عليكم ${fullName}، معكم فريق برو سيستم آبس (Pro System Apps). نتواصل معكم بخصوص طلبكم حول "${serviceName}". كيف يمكننا مساعدتكم اليوم؟`
      : `Bonjour ${fullName}, ici l'équipe Pro System Apps (PSA). Nous faisons suite à votre demande concernant "${serviceName}". Quand seriez-vous disponible pour un rapide échange technique ?`;

  return `https://wa.me/${formattedPhone}?text=${encodeURIComponent(message)}`;
}

/**
 * Builds a prefilled wa.me URL for a prospect submitting a quote from the public site.
 */
export function buildProspectToAgencyWhatsAppUrl(params: {
  fullName: string;
  company?: string;
  service: string;
  budget: string;
  message?: string;
  locale?: string;
  agencyPhone?: string;
}): string {
  const agencyPhone = formatWhatsAppPhone(params.agencyPhone || '212603660658');
  const isAr = params.locale === 'ar';
  const text = isAr
    ? `السلام عليكم Pro System Apps،\nالاسم: ${params.fullName}${params.company ? `\nالشركة: ${params.company}` : ''}\nالخدمة: ${params.service}\nالميزانية: ${params.budget}${params.message ? `\nالتفاصيل: ${params.message}` : ''}`
    : `Bonjour Pro System Apps,\nJe viens d'envoyer une demande de devis :\n• Nom : ${params.fullName}${params.company ? `\n• Entreprise : ${params.company}` : ''}\n• Service : ${params.service}\n• Budget : ${params.budget}${params.message ? `\n• Détails : ${params.message}` : ''}`;

  return `https://wa.me/${agencyPhone}?text=${encodeURIComponent(text)}`;
}
