# KURIVA — Prototype 1 — Design File Report

**Project:** KURIVA — Prototype 1 — Discovery & Affiliate Links
**Tagline:** Discover · Explore · Connect
**Deliverable:** local Figma Desktop plugin in `KURIVA/KURIVA_Figma_Plugin/` (v1.1) that generates the complete design file.
**Format:** mobile 390 × 844, light + dark themes, Inter, 8px spacing, 6 pages.

## 1. Files

| File | Purpose |
| --- | --- |
| `manifest.json` | Development plugin manifest (`KURIVA Prototype 1 — Full Design File Builder`, `documentAccess: "dynamic-page"`). |
| `code.js` | Bundled plugin executed by Figma (rebuilt from `src/`). |
| `src/code.ts` | Plugin source: tokens, styles, pages, components, screens, dark variants, prototype links. |
| `src/data.ts` | Brand tokens, semantic colour palette, spacing tokens, official logo SVG paths, icons, 5-category content, product & save-sheet data. |
| `package.json` / `package-lock.json` | Dev tooling: TypeScript, esbuild, `@figma/plugin-typings`. |
| `tsconfig.json` | Strict TypeScript config. |
| `scripts/figma-mock.mjs` | Shared in-memory Figma API mock used by both the mock harness and the site generator. |
| `scripts/run-mock.mjs` | Verification harness that runs `code.js` in the mock and asserts the generated structure. |
| `scripts/build-site.mjs` | Runs `code.js` in the mock and generates the static showcase site in `../docs`. |
| `scripts/web/` | Front-end source (`index.html`, `styles.css`, `app.js`) copied into `../docs` by the site build. |
| `scripts/mock-run-*.json` | Generated verification summaries (git-ignored). |
| `../docs/` | Built static site published with GitHub Pages at https://ashwinreddy13.github.io/KURIVA/ (interactive prototype, gallery, foundations, components, links, test notes). |
| `README.txt` | How to import/run the plugin in Figma Desktop and what it builds. |
| `REPORT.md` | This report. |

To be clear: the **Figma file itself** is produced when the plugin runs inside Figma Desktop. This environment has no Figma session (Google SSO login failed earlier), so no `.fig` file could be generated directly here.

## 2. How to produce the file (≈1 minute)

1. In Figma Desktop: create/open a design file named **KURIVA — Prototype 1 — Discovery & Affiliate Links**.
2. `Plugins → Development → Import plugin from manifest…` → choose `KURIVA_Figma_Plugin/manifest.json`.
3. Run **KURIVA Prototype 1 — Full Design File Builder**.
4. Open `03 — Screens`, select `01 — Onboarding`, press **Present**.

## 3. Page structure

| Page | Contents |
| --- | --- |
| `00 — Cover` | Official vector logo (white/coral on navy), project title, tagline, official colour swatches, version badge. |
| `01 — Foundations` | Brand colours; light + dark token cards for all 23 semantic colour variables; Inter type ramp; 8px spacing/radius scale; local text + elevation styles. |
| `02 — Components` | Official logo (full, mark); **13 required components** + supporting `Chip / Interest` variants and badges. |
| `03 — Screens` | Row 1 — Light **01–11**; Row 2 — Dark **D01–D08**; all frames 390 × 844 with prototype reactions. |
| `04 — Prototype Links` | Matrix of every hotspot, trigger and destination (20 rows). |
| `05 — Test Notes` | Prototype 1 rules, affiliate/report trust rules, dark-theme notes, component inventory, 8-step test checklist, out-of-scope list. |

### 13 required components → actual layer names

| Requirement | Component on `02 — Components` |
| --- | --- |
| Primary button | `Button / Primary` (text property `Label`) |
| Secondary button | `Button / Secondary` (text property `Label`) |
| Product card | `Card / Product` (properties `Title`, `Partner`, `Price`) |
| Social post card | `Card / Social Post` |
| Creator profile header | `Header / Creator Profile` |
| Business profile header | `Header / Business Profile` |
| Category card | `Card / Category` (properties `Title`, `Count`) |
| Search bar | `Input / Search Bar` (property `Placeholder`) |
| Bottom navigation | `Nav / Bottom 5-Tab` (variants `Active=Home / Explore / None`; Reels disabled + “Coming Soon”) |
| Affiliate disclosure label | `Badge / Affiliate Disclosure` (variants `Compact`, `Full`) |
| Partner verification indicator | `Badge / Verified Partner` (“Demo partner (prototype)”) |
| Save collection sheet | `Sheet / Save Collection` |
| Report menu | `Menu / Report Listing` |

Supporting: `Logo / Full`, `Logo / Mark`, `Chip / Interest` (`Selected=True/False`).

### Screens

| # | Light | Dark | Notes |
| --- | --- | --- | --- |
| 01 | Onboarding | — | Official logo, 5 interest chips (3 selected), Continue. |
| 02 | Home | D01 | Single-column feed mixing editorial and shopping posts; 5-tab nav. |
| 03 | Post Detail | — | Fashion shopping post, product tag chip, full affiliate disclosure, comments preview. |
| 04 | Explore | D02 | Search bar, trending searches, 3-column grid of all 5 categories + “All 5 Categories”, trending discoveries. |
| 05 | Category Feed (Fashion) | D03 | Category template: filter chips, non-shopping creator post, 2 product cards, shopping post. |
| 06 | Product Card / Details | D04 | Washed Linen Trench Coat · Atelier Veda · ₹4,850; demo-verified partner; disclosure **above** external button; Save + Report actions. |
| 07 | Leaving KURIVA | D05 | External-handoff confirmation with destination URL, Continue / Cancel. |
| 08 | Mock Partner Page | — | “MOCK PARTNER SITE” banner, fictional Atelier Veda storefront, non-functional demo shopping button. |
| 09 | Save Sheet | D06 | Bottom-sheet overlay: item strip, create-new-collection, 3 collections, Save. |
| 10 | Report Listing | D07 | Bottom-sheet: 5 report reasons (first selected), Submit report, Cancel, Close. |
| 11 | Report Received | D08 | Confirmation with report summary + reference `KRV-4821`, Back to listing, Return to Home. |

### Prototype links (Smart Animate, 250 ms, on click)

- 01 Continue → 02
- 02 fashion shopping post → 03 · 03 back → 02 · 03 product tag chip → 06
- 04 Fashion category card → 05 · 05 back → 04 · 05 product card / shopping tag → 06
- 06 “View at Atelier Veda” → 07 → Continue → 08 · 07 Cancel → 06 · 08 “← KURIVA” → 06
- 06 Save product / bookmark → 09 · 09 Save / Close → 06
- 06 flag icon or “Report listing” → 10 · 10 Submit report → 11 · 10 Cancel / Close → 06 · 11 Back to listing → 06 · 11 Return to Home → 02
- Bottom nav Home / Explore → 02 / 04 on screens 02–06
- **Dark D01–D08** are cloned after wiring, so they inherit the same links; each link is re-pointed to the dark destination where one exists. Destinations without a dark variant (Post Detail, Mock Partner Page, Onboarding) stay light.

## 4. What changed in v1.1 (this build)

- Added **Screens 10 (Report Listing)** and **11 (Report Received)** and wired the report flow from Screen 06 (both the header flag icon and the “Report listing” button).
- Added **dark variants D01–D08** with semantic dark-token remapping (real variable mode when supported; separate `Color — Dark` collection fallback for Starter plans) and mirrored prototype links.
- Added the missing required component **`Card / Social Post`** on `02 — Components` (now all 13 required components exist as reusable Figma components).
- Fixed fresh-clone / wiring order so dark links genuinely mirror light links.
- Updated Cover, Prototype Links and Test Notes pages for screens 01–11, dark variants, component inventory and test checklist.
- Added `npm` build tooling, strict `tsconfig.json`, `scripts/run-mock.mjs` verification harness, updated manifest name, README and this report.

## 5. Verification performed

- `npm run typecheck` — passes (strict TypeScript).
- `npm run build` — esbuild bundles `src/code.ts` + `src/data.ts` → `code.js` (IIFE, ~137 KB).
- `npm run mock` (multi-mode) — **102/102 checks pass**.
- `MOCK_SINGLE_MODE=1 npm run mock` (Starter fallback) — **103/103 checks pass**.
- Mock assertions cover: 6 pages in order; 23 colour tokens + spacing tokens; collections/modes; no error notifications; all 13 required components + supporting variants; 19 screen frames at 390 × 844; valid reaction destinations; dark variants mirror light links 1:1 and target dark destinations where available; specific report/save/affiliate/nav links; instance label overrides; dark surface token binding and unbound icon recolouring.

**Not verified:** actual rendering in Figma Desktop (layout engine output, SVG logo scaling, Inter availability, prototype playback, and whether instance-nested nav-tab reactions are accepted by the live app — they are wrapped in a safe fallback).

## 6. Missing assets & open items

- **Real imagery:** all photos (feed posts, product photos, category tiles, partner mock storefront), avatars and partner logos are gradient placeholders with descriptive labels; no licensed photography/fonts beyond Inter were supplied. SVG logos supplied are KURIVA-only.
- **Legal / copy sign-off:** affiliate disclosure wording, privacy note on the report confirmation, and “Demo partner (prototype)” label need product/legal approval.
- **Locale & currency:** INR sample price `₹4,850` is hard-coded; no multi-currency, tax or locale handling in Prototype 1.
- **Destination & partner data:** `atelierveda.example` and all brands/creators are fictional demo data.
- **Flow starting points:** Figma's Plugin API does not expose setting `flowStartingPoints`, so start the presentation from `01 — Onboarding`; no flows appear in the Flows panel until added manually in Figma.
- **Dark coverage:** Onboarding, Post Detail and Mock Partner Page have no dark variant in this build (D01–D08 cover Home, Explore, Category Feed, Product Details, Leaving KURIVA, Save Sheet, Report Listing, Report Received).
- **Fonts on machine:** Inter (Regular, Medium, Semi Bold, Bold) must be available in the Figma account; the plugin falls back to the first available Inter style otherwise.
- **Repo state:** changes are left uncommitted/unpushed (`git status` shows modified `src/code.ts`, `code.js`, `tsconfig.json`, `manifest.json`, `README.txt` + new files). Push when ready.
