KURIVA Prototype 1 — Local Figma Desktop Plugin (Full Design File Builder)
=========================================================================

Builds the complete 6-page Figma project
"KURIVA — Prototype 1 — Discovery & Affiliate Links"
(390 × 844 mobile · Light + Dark themes · Inter · 8px spacing).

How to run in Figma Desktop
---------------------------
1. Open (or create) a Figma design file and name it
   "KURIVA — Prototype 1 — Discovery & Affiliate Links".
2. Plugins -> Development -> Import plugin from manifest...
   and select manifest.json in this folder.
3. Run "KURIVA Prototype 1 — Full Design File Builder"
   from Plugins -> Development.
   The plugin builds/refreshes all 6 pages, then closes with a confirmation toast.
4. To present: open 03 — Screens, select the "01 — Onboarding" frame and press
   Present (Play). Prototype links are stored as node reactions; flow starting
   points are not registered in Figma's Flows panel.

What it builds
--------------
- 00 — Cover
  Project title, tagline "Discover · Explore · Connect", official colour
  swatches and the official KURIVA vector logo.

- 01 — Foundations
  23 semantic colour tokens with Light + Dark values (real variable modes when
  the plan supports multiple modes, otherwise a separate "Color — Dark"
  collection), Inter typography scale, 8px spacing & radius variables, local
  text styles and the card elevation effect style.

- 02 — Components
  Official logo (full + mark), supporting Chip / Interest variants, and all 13
  required reusable components:
   1.  Button / Primary
   2.  Button / Secondary
   3.  Card / Social Post
   4.  Card / Product
   5.  Header / Creator Profile
   6.  Header / Business Profile
   7.  Card / Category
   8.  Input / Search Bar
   9.  Nav / Bottom 5-Tab (Home, Reels "Coming Soon" disabled, Create, Explore, Profile)
   10. Badge / Affiliate Disclosure (Compact + Full)
   11. Badge / Verified Partner ("Demo partner (prototype)")
   12. Sheet / Save Collection
   13. Menu / Report Listing

- 03 — Screens (all 390 × 844, row 1 = Light, row 2 = Dark)
  Light (11):
   01 — Onboarding
   02 — Home
   03 — Post Detail
   04 — Explore
   05 — Category Feed (Fashion)
   06 — Product Card / Details
   07 — Leaving KURIVA
   08 — Mock Partner Page
   09 — Save Sheet
   10 — Report Listing
   11 — Report Received
  Dark (8):
   D01 — Home · Dark
   D02 — Explore · Dark
   D03 — Category Feed · Dark
   D04 — Product Details · Dark
   D05 — Leaving KURIVA · Dark
   D06 — Save Sheet · Dark
   D07 — Report Listing · Dark
   D08 — Report Received · Dark

  Prototype links (Smart Animate, 250ms) are wired on all light screens:
   01 Continue -> 02
   02 fashion shopping post -> 03; 03 back -> 02; 03 product tag -> 06
   04 Fashion category card -> 05; 05 back -> 04; 05 product card / shopping tag -> 06
   06 "View at Atelier Veda" (below affiliate disclosure) -> 07 -> Continue -> 08
   07 Cancel -> 06; 08 "← KURIVA" -> 06
   06 Save product / bookmark -> 09; 09 Save / Close -> 06
   06 flag icon / Report listing -> 10; 10 Close / Cancel -> 06; 10 Submit -> 11
   11 Back to listing -> 06; 11 Return to Home -> 02
   Bottom nav Home / Explore tabs -> 02 / 04 on Screens 02–06
  Dark variants mirror the same links after cloning, pointing to the dark
  destination where one exists. Post Detail, Mock Partner Page and Onboarding
  have no dark variant and fall back to their light frames.

- 04 — Prototype Links
  Table of every hotspot, trigger and destination (including the report flow
  and the dark-variant mirroring rule).

- 05 — Test Notes
  Prototype 1 rules, affiliate trust rules, dark-theme notes, component
  inventory, an 8-step test checklist and out-of-scope items.

Rebuild & verify from source (optional)
---------------------------------------
  npm install
  npm run typecheck   # strict TypeScript check of src/code.ts + src/data.ts
  npm run build       # bundles src/code.ts -> code.js (esbuild, IIFE)
  npm run mock        # runs code.js against the in-memory Figma API mock
  $env:MOCK_SINGLE_MODE='1'; npm run mock   # Starter single-mode token fallback
  npm run verify      # typecheck + build + mock (multi-mode)

scripts/run-mock.mjs checks page names/order, token collections, all 13 required
components, 390 × 844 frame sizes, screen count (11 light + 8 dark), every key
prototype link, dark-token remapping and label overrides. It writes its result
to scripts/mock-run-multi.json / scripts/mock-run-single.json.

Interactive website (GitHub Pages)
---------------------------------
  npm run site        # builds the static site into ../docs (KURIVA/docs)

scripts/build-site.mjs runs code.js in the same Figma mock (single-mode so every
paint resolves to a hex), serializes the generated 03 — Screens layer trees,
page 04 links and page 05 test notes into ../docs/data.js, and copies the static
front-end from scripts/web/. The site is live at:
  https://ashwinreddy13.github.io/KURIVA/

It includes a clickable prototype viewer (19 screens, light/dark toggle,
hotspot highlighting, flow map, back/restart, #p=s06 deep links), the screen
gallery, foundations, the 13 required components, the prototype links table and
the test notes. Re-run `npm run site` after changing src/ to refresh the site.

Notes / limits
--------------
- Re-running the plugin clears and regenerates the 6 generated pages.
- Code has been verified with TypeScript and the Figma API mock in this
  environment; a real Figma Desktop run is still required to confirm rendering,
  font availability and prototype playback.
- Official KURIVA logo geometry lives in src/data.ts and matches the SVGs in
  ../KURIVA_Prototype_Assets/ (only fills are recoloured).
- Prototype 1 scope only: Reels/Create/Profile content, real search, auth, real
  checkout/payment, live partner handoff and a reporting backend are not built.
