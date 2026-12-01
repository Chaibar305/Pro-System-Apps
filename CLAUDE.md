# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Important: Next.js version warning

This is Next.js 16 with breaking changes. APIs, conventions, and file structure may differ from training data. Read the relevant guide in `node_modules/next/dist/docs/` before writing code. Heed deprecation notices. Do not remove the `-- BEGIN:nextjs-agent-rules --` block in `AGENTS.md` — it is re-added by `next dev`; commit it with your work to keep the tree clean.

## Commands

All run from the repo root (`C:\Users\pc\Desktop\Projet de la vie\App\site Pro System Apps`).

| Task | Command |
|------|---------|
| Dev server (Turbopack) | `npm run dev` |
| Production build | `npm run build` |
| Production server | `npm run start` |
| Lint | `npm run lint` |
| Type check | `npx tsc --noEmit` |

There is no test framework configured and no test files in the repo. Do not invent test commands. If adding tests, pick a runner and add the script to `package.json` yourself.

## Code architecture & structure

This is a single-page Next.js App Router site for Pro System Apps (PSA), a Moroccan software engineering agency. Everything lives under `src/`.

**Routing / layout**
- `src/app/layout.tsx` — root layout. Wraps everything in `ThemeProvider` (next-themes, class strategy, default dark) then `LocaleProvider`. Sets `Inter` + `Cairo` fonts, metadata (title/description/OpenGraph), `suppressHydrationWarning`, and `scroll-smooth`.
- `src/app/page.tsx` — the single route. Client component (`'use client'`). Orchestrates all sections, holds two pieces of UI state: `selectedPoleFilter` (`ServicePole | 'all'`) and `preselectedServiceForQuote` (service id). Passes filter/callbacks down to `ServicesCatalog`, `AiSimulator`, `PricingPacks`, and `ContactSection`.
- `src/app/globals.css` — Tailwind import, `dark` custom variant (`&:where(.dark, .dark *)`), CSS variables for background/foreground, glassmorphism utilities, marquee animations, scrollbar styling, RTL helpers.
- `src/app/api/quote/route.ts` — Route Handler (`POST /api/quote`). Validates `fullName`, `email`, `phone`; optionally forwards to `N8N_WEBHOOK_URL` env if set; returns `{ success, reference, message, timestamp }`.

**Client components** (`src/components/`)
- `Navbar.tsx` — fixed navbar with MegaMenu, ThemeToggle, Language/Currency trigger. Receives `onSelectPole`.
- `MegaMenu.tsx` / `MobileDrawer.tsx` — navigation for poles and services.
- `Hero.tsx` — hero section with interactive ERP/WhatsApp mockup and dual CTAs.
- `TechStackBanner.tsx` — infinite scrolling tech stack marquee (`animate-marquee`, RTL-aware).
- `ServicesCatalog.tsx` — 4-pole services catalog with dynamic pricing. Accepts `selectedPoleFilter` and `onSelectServiceForQuote`.
- `AiSimulator.tsx` — AI ROI & hours-saved simulator. Accepts `onApplyAutomation`.
- `WhyUs.tsx` — 4 reassurance pillars.
- `PricingPacks.tsx` — dynamic pricing plans in MAD/EUR/USD. Accepts `onSelectPlan`.
- `ContactSection.tsx` — quote request form POSTing to `/api/quote`. Accepts `preselectedServiceId`. Includes WhatsApp direct line, phone, email, location, hours.
- `Footer.tsx`, `FloatingWhatsApp.tsx`, `ThemeToggle.tsx`, `LanguageCurrencyModal.tsx` — supporting UI.

**Data** (`src/data/`)
- `services.ts` — `SERVICES` array of `ServiceItem` objects across 4 poles (`ai`, `software`, `web-mobile`, `cloud`). Each has multilingual title/shortDesc/fullDesc/features, icon name, badge, basePriceMAD, pricingType.
- `pricingPacks.ts` — `PRICING_PACKS` array of `PricingPlan` objects with `priceMAD` and multilingual fields.
- `techStack.ts` — `TECH_STACK` array for the marquee banner.

**Context / i18n / theme**
- `src/context/LocaleContext.tsx` — `LocaleProvider` + `useLocale` hook. Manages `locale` (fr|ar|en|es), `currency` (MAD|EUR|USD), `dir` (rtl|ltr), preference modal, `formatPrice(amountInMAD)`, and `t(path, fallback)` translation lookup (falls back to French, then the fallback arg). Reads/writes `localStorage` keys `psa_locale` / `psa_currency` on mount. Applies `lang`/`dir`/`font-cairo`/`font-sans` to `document.documentElement`.
- `src/components/ThemeProvider.tsx` — thin wrapper over `next-themes` `ThemeProvider`.

**Types** (`src/types/index.ts`)
- `Locale`, `Direction`, `Currency`, `CurrencyConfig`, `ServicePole` ('ai'\|'software'\|'web-mobile'\|'cloud'), `ServiceItem`, `PricingPlan`, `ContactFormData`. Multilingual fields are objects keyed by locale code (e.g. `{ fr, ar, en, es }`).

**Locales** (`src/locales/*.json`): `fr.json`, `ar.json`, `en.json`, `es.json` — translation dictionaries consumed by `LocaleContext`.

**Config**
- `next.config.ts` — `cacheComponents: true`, `partialPrefetching: true`, Turbopack CSS loader via `@tailwindcss/turbopack`.
- `tailwind.config.ts` — `darkMode: 'class'`, primary color `#0D9488` (emerald), content paths under `src/`.
- `tsconfig.json` — strict mode, `isolatedModules`, path alias `@/*` → `./src/*`, `noEmit`.
- `eslint.config.mjs` — `eslint-config-next` core-web-vitals + typescript rules, with standard `.next`/`out`/`build` ignores.
- `.gitignore` — standard Next.js ignores plus `.env*`, `next-env.d.ts`, `.vercel`.

## Key conventions

- Path alias `@/` resolves to `./src/*`. Use it for imports from `src/components`, `src/context`, `src/data`, `src/types`, `src/locales`.
- Components that read locale/currency/theme must be `'use client'` and use `useLocale()` from `@/context/LocaleContext`. `useLocale` throws if used outside `LocaleProvider`.
- Multilingual content is stored inline as locale-keyed objects, not as separate component files per language.
- `formatPrice(amountInMAD)` converts from MAD using `CURRENCIES[currency].rateFromMAD` and formats with `Intl.NumberFormat` (fr-FR or ar-MA).
- Dark mode is class-based; toggling adds/removes the `.dark` class on the document root via `next-themes`.
- The quote API route reads `N8N_WEBHOOK_URL` from env; there is no `.env` committed (gitignored). Set it locally if you want webhook forwarding.
- README covers basic dev (`npm run dev` → `http://localhost:3000`) and Vercel deployment. No CI config exists in the repo.
