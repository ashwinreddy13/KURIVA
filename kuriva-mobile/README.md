# KURIVA Mobile (`kuriva-mobile`)

Production-oriented React Native (Expo) mobile application for **KURIVA** — social discovery and transparent affiliate marketplace mediation.

> **Note:** The original web/Figma prototype in `../docs/`, `../KURIVA_Figma_Plugin/`, `../KURIVA_Prototype_1_Design/`, and `../KURIVA_Prototype_Assets/` is preserved untouched.

## Tech Stack

- **Framework:** React Native + Expo (SDK 58)
- **Language:** TypeScript (strict mode)
- **Navigation:** Expo Router (file-based routing)
- **Backend & Auth:** Supabase (PostgreSQL, Supabase Auth, Supabase Storage)
- **Code Quality:** ESLint (`eslint-config-expo`) + Prettier

## Architecture & Directory Structure

```text
kuriva-mobile/
├── app/                      # Expo Router screens & layouts
│   ├── _layout.tsx           # Root Stack + SafeAreaProvider + StatusBar
│   ├── index.tsx             # Entry redirect to (tabs)
│   ├── (auth)/               # Auth flow (sign-in, sign-up)
│   ├── (tabs)/               # Main 5-tab shell (feed, explore, create, saved, profile)
│   ├── post/[id].tsx         # Post detail route
│   ├── product/[id].tsx      # Product & affiliate disclosure route
│   ├── category/[slug].tsx   # Category discovery feed route
│   └── profile/[username].tsx# Public creator profile route
├── components/               # Reusable UI components
│   ├── common/               # Buttons, loading/error/empty StateView
│   ├── feed/                 # Feed post cards
│   ├── product/              # Product & affiliate badges
│   ├── profile/              # Profile summary views
│   └── navigation/           # Header bars & navigation UI
├── hooks/                    # Reusable React hooks (useTheme, useAuth, useAsyncState)
├── services/                 # Business logic & Supabase API calls (auth, feed, storage)
├── lib/                      # Third-party client singletons (lib/supabase.ts)
├── constants/                # Theme tokens, categories, typed env reader
├── types/                    # Domain & Supabase database TypeScript types
├── assets/                   # App icons, splash, and static media
├── .env.example              # Template for EXPO_PUBLIC_* environment variables
├── eslint.config.js          # ESLint flat configuration
├── .prettierrc               # Prettier formatting rules
└── tsconfig.json             # Strict TypeScript configuration (@/* path alias)
```

## Engineering Conventions

- **Separation of concerns:** UI components and `app/` screens delegate data fetching and auth calls to `services/` and `hooks/`.
- **Strict TypeScript:** `strict: true`, `noUncheckedIndexedAccess: true`, `noImplicitOverride: true`.
- **State handling:** Every async view uses `AsyncState<T>` and `components/common/StateView.tsx` for loading, error, and empty states.
- **Secrets safety:** Only `EXPO_PUBLIC_*` client keys are read via `constants/env.ts`; `.env` and `.env*.local` are git-ignored.

## Getting Started

1. Copy `.env.example` to `.env` and fill in your Supabase project URL and anon key:
   ```bash
   cp .env.example .env
   ```
2. Start Expo:
   ```bash
   npm start
   ```
3. Run quality checks:
   ```bash
   npm run typecheck
   npm run lint
   npm run format:check
   ```
