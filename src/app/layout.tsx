import type { Metadata } from 'next';
import { Inter, Cairo } from 'next/font/google';
import './globals.css';
import { LocaleProvider } from '@/context/LocaleContext';
import ThemeProvider from '@/components/ThemeProvider';
import TrackingScripts from '@/components/TrackingScripts';

const inter = Inter({
  variable: '--font-inter',
  subsets: ['latin'],
  display: 'swap',
});

const cairo = Cairo({
  variable: '--font-cairo',
  subsets: ['arabic', 'latin'],
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Pro System Apps (PSA) | Ingénierie Logicielle, ERP & IA d’Entreprise',
  description:
    'Pro System Apps conçoit des logiciels métier sur-mesure, des ERP souverains, des agents IA WhatsApp 24/7 et des automatisations n8n haute performance.',
  keywords: [
    'Pro System Apps',
    'PSA',
    'ERP sur mesure Maroc',
    'Agent IA WhatsApp',
    'Automatisation n8n',
    'Développement Next.js',
    'Ingénierie logicielle Casablanca',
    'Logiciel de caisse POS',
    'Intelligence Artificielle entreprise',
  ],
  authors: [{ name: 'Pro System Apps' }],
  metadataBase: new URL('https://prosystemapps.com'),
  openGraph: {
    title: 'Pro System Apps (PSA) | Systèmes Numériques & IA d’Entreprise',
    description:
      'Architectes de logiciels sur-mesure, ERP modernes et écosystèmes d’agents IA conversationnels pour entreprises ambitieuses.',
    url: 'https://prosystemapps.com',
    siteName: 'Pro System Apps',
    locale: 'fr_FR',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Pro System Apps (PSA) | Ingénierie Logicielle & IA',
    description: 'Bâtisseurs de logiciels sur-mesure, ERP souverains et agents IA autonomes.',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="fr"
      dir="ltr"
      className={`${inter.variable} ${cairo.variable} scroll-smooth`}
      suppressHydrationWarning
    >
      <body className="min-h-screen bg-slate-50 dark:bg-[#0B0F17] text-slate-800 dark:text-slate-100 antialiased selection:bg-emerald-500/30 selection:text-emerald-600 dark:selection:text-emerald-300 transition-colors duration-300">
        <ThemeProvider attribute="class" defaultTheme="dark" enableSystem={false}>
          <LocaleProvider>
            <TrackingScripts />
            {children}
          </LocaleProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
