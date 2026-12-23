# KURIVA — Prototype 1 — Quality Review

**File:** KURIVA — Prototype 1 — Discovery & Affiliate Links (`7WGnJpmJGB3DJrQGwD6q9E`)  
**Review date:** 23 Dec 2026  
**Evidence:** live Figma document decode (611 nodes), rendered 390×844 screens, prototype interaction inventory (26 interactive nodes), workspace brand-asset check.

## 1. Completed screens

**Screen check — PASS on inventory and dimensions; content completeness not met.**

- All 13 required screens exist under `03 — Screens` [5:2], each `390×844`, with no duplicate top-level screen frames:
  1. `01 — Onboarding (Interest Picker)` [5:3] — prototype flow starting point
  2. `02 — Home Feed` [5:39]
  3. `03 — Post Detail` [5:173]
  4. `04 — Explore (Category Grid)` [5:344]
  5. `05 — Category Feed (Fashion)` [5:440]
  6. `06 — Product Card` [5:240]
  7. `07 — You're Leaving KURIVA` [5:278]
  8. `08 — Mock Partner Page` [5:317]
  9. `09 — Save Sheet` [5:550]
  10. `10 — Profile` [5:577]
  11. `11 — Create Sheet` [5:663]
  12. `12 — Create: Discovery` [5:682]
  13. `13 — Report` [5:723]
- Screens reuse one component system (primary/secondary buttons, disclosure label, verification indicator, cards, headers, bottom navigation, Save Sheet, Report menu) and the shared variable/text-style collections.
- **Content gap:** Screens 09, 11 and 13 are full-screen dimmed frames, not overlays over an underlying screen; every image slot is a placeholder (see 4 and 5).

## 2. Completed interactions

**Prototype inventory:** 26 `ON_CLICK` interactions on 26 nodes — 21 explicit screen links (15 `SMART_ANIMATE`, 6 `DISSOLVE`) and 5 `BACK` actions. No `OPEN_OVERLAY`, URL, scroll or conditional actions.

- **Journey A is traceable end-to-end:**
  `01 Continue to Feed / Skip for now → 02 Home Feed → Post/MayaFashion [5:59] → 03 Post Detail → LinkedProductCard [5:201] → 06 Product Card → Continue to Partner [5:276] → 07 You're Leaving KURIVA → Continue to Aurelia Studio [5:313] → 08 Mock Partner Page → ← KURIVA [5:322] → 06 Product Card`.
- **Other working links:**
  - Onboarding: Continue [5:35] → Home; Skip [5:37] → Home.
  - Home: header search icon [5:46] → Explore; Post/MayaFashion [5:59] → Post Detail.
  - Post Detail: Back [5:179] → Home; More [5:184] → Report; Save [5:198] → Save Sheet; LinkedProductCard [5:201] → Product Card.
  - Product Card: Back [5:246] → Post Detail; header bookmark [5:251] and Save [5:274] → Save Sheet; Continue to Partner [5:276] → Leaving.
  - Leaving: Continue to Aurelia Studio [5:313] → Mock Partner; Back [5:284] and Stay on KURIVA [5:315] → `BACK`.
  - Mock Partner: ← KURIVA [5:322] → Product Card.
  - Explore: Category/Fashion [5:365] → Fashion Feed.
  - Fashion Feed: Back [5:446] → Explore; social post [5:466] → Post Detail; product card [5:498] → Product Card.
  - Profile: Business Profile header [5:601] → Leaving.
  - Create Sheet: New Discovery Post [5:672] → Create: Discovery; Cancel [5:680] → `BACK`.
  - Create: Discovery: Back [5:688] → `BACK`; Publish Discovery [5:721] → Home.
  - Report: whole Report sheet [5:728] → `BACK`.
- **Trust items present:**
  - Affiliate disclosure labels appear before outbound CTAs on Screen 03 (LinkedProductCard), Screen 06 (`Affiliate link · KURIVA may earn a commission`), and Screen 07.
  - Screen 07 has the `LEAVING KURIVA` tag, heading “You're leaving KURIVA”, partner URL `https://aureliastudio.example/overshirt`, and Continue / Stay choices.
  - Screen 08 is explicitly marked `External Partner Mock Page` with `Aurelia Studio Storefront`, `.example` URL and `Referral tracked via KURIVA Prototype 1`.
  - Screen 13 visibly lists four report reasons, `Cancel` and `Submit Report`; however, they are not functional (see 3).
- **Journey status:** A works (with non-functional Save/Report detours); B partial; C fails end-to-end (details below and in 3).

## 3. Incomplete interactions

- **P0 — Bottom navigation is entirely non-functional.** No tab (`Home`, `Reels`, `Create`, `Explore`, `Profile`) has any interaction in any bottom-navigation variant or instance. Reels is intentionally disabled; Home, Create, Explore and Profile are dead. Consequences:
  - `11 — Create Sheet` [5:663] has no incoming link anywhere and is unreachable from the prototype start.
  - `10 — Profile` [5:577] has no incoming link anywhere and is unreachable; it can only be inspected manually.
  - `04 — Explore` is reachable from Home only through the header search icon [5:46], not the Explore tab.
- **Onboarding:** all 8 interest tiles are static; only Fashion and Tech & Desk are styled selected by default; neither can be toggled. “Choose 2 or more categories” is not enforced; Continue and Skip both go to Home regardless.
- **Home Feed:** `For You` / `Following` / `Verified Partners` tabs are static; `Studio Kanso` post [5:99] has no click action. Only `Post/MayaFashion` opens Post Detail.
- **Explore:** the search bar is static; only 1 of 6 category tiles (`Fashion`) links anywhere. `Tech & Desk`, `Home Living`, `Beauty`, `Travel Gear` and `Coffee & Food` are dead. No category feeds exist for those five categories, and `Lifestyle` is absent.
- **Fashion Feed:** filter chips (`All`, `Top Picks`, `Verified`, `Under $150`) and header search icon are dead; only the social post and product card are linked. There is no feed-level Save action.
- **09 — Save Sheet is a dead end.** Collections `All Saved`, `Spring Capsule`, `Minimal Workspace`, `+ Add`, `Saved` labels and `Done` have no interactions; the sheet has no close, scrim-dismiss or Back link. Tapping Save on Screen 03 or 06 lands here with no on-screen way out. It is also a full-screen scrim frame, not an overlay.
- **10 — Profile:** `Switch View` and creator `Follow` are dead; only the Business Profile block links to Leaving.
- **11 — Create Sheet:** unreachable (see above). Inside it, `New Discovery Post` and `Cancel` work, and `Short Video Reel (Coming soon)` is intentionally disabled.
- **12 — Create: Discovery:** `+ Add Cover Photo`, `Title`, `Category`, `Affiliate / Partner URL`, `Why you recommend it` and header `Draft` are static (no input, validation or draft state). `Publish Discovery` always returns to Home regardless of content.
- **08 — Mock Partner Page:** size options `S / M / L / XL` and `Add to Bag (Partner Checkout)` are dead.
- **13 — Report:** the only interaction is on the whole `Menu / Report` instance [5:728] → `BACK`. The four reason rows, `Cancel` and `Submit Report` have no separate interactions, so any click anywhere on the sheet exits back; there is no selected state, confirmation or submit result.
- **Overlays:** Screens 09, 11 and 13 are full `390×844` frames with a `55% #14122B` scrim fill and no underlying content. Opening them via DISSOLVE/SMART_ANIMATE replaces the screen with a blank dimmed field, so they do not behave as Figma overlays or bottom sheets.

## 4. Visual inconsistencies

- **Screen 01 heading overlap:** “Pick topics to shape your discovery feed” wraps onto two lines and overlaps the helper copy “Choose 2 or more categories. You can customize anytime.”
- **Bottom-nav clipping:** the `Coming soon` sub-label under the greyed Reels tab is clipped at the bottom edge of rendered screens.
- **Home Feed content mismatch:** the Studio Kanso post is about a desk lamp, yet its card keeps the `Fashion` pill, `Fashion · 2h ago`, the default `Structured Linen Overshirt · Affiliate Link` strip and `142` likes from the MayaFashion template. The feed therefore does not visibly read as a mixed-category feed.
- **Category check — FAIL (representation and balance):**
  - Explore has 6 tiles: Fashion (124), Tech & Desk (89), Home Living (76), Beauty (64), Travel Gear (52), Coffee & Food (41).
  - The required five categories are not represented as named, equal pillars: `Lifestyle` is missing; `Technology` appears only as `Tech & Desk`; `Food` only as `Coffee & Food`; `Travel` only as `Travel Gear`; Beauty and Home Living are extra.
  - Fashion dominates the prototype: it is the only live Explore category/feed, the only live Home post, the subject of Post Detail/Product Card, the Create: Discovery default, and the Profile creator’s niche. Equal representation is not met.
- **False selection affordances:** the first Save collection (`All Saved`), first Report reason (pink fill) and Create Sheet option (`New Discovery Post`) are styled as selected but have no interactive state behind them.
- **Typography metadata mismatch:** rendered glyphs use Inter Regular/Medium/SemiBold/Bold at 10–22 px in screens (28 px on foundations), but many node-level `fontName`/`fontSize` fields still report `Inter Regular 12` while `derivedTextData` resolves the actual applied styles. The visual font is Inter, but metadata is unreliable for handoff.
- **Palette:** the four required colours are present and bound to variables — Indigo `#3A2FD0`, Coral `#FF6B4A`, Navy `#14122B`, Cool White `#F8F8FC`; no cream/beige UI fill was found. Additional neutrals/semantic tints are in use (`#FFFFFF`, `#EAE8FC`, `#E2E1EE`, `#646182`, `#128A52`, `#E5F6ED`, `#FFEAE5`, `#EFEFF6`, `#291FA6`); confirm these are intentional documented tokens.
- **Brand logo not preserved as artwork:** UI headers render plain text `KURIVA` (e.g., [5:9], [5:45]) or `← KURIVA`, with no logo image or logo component placed. Official vector/PNG logo assets exist in `KURIVA_Prototype_Assets`, so this does not meet the official-logo requirement.

## 5. Missing assets

- **No image fills exist in the file** (`imageHash` count = 0); all media slots are text/frame placeholders:
  - Home/Feed card media: `DISCOVERY MEDIA 16:9`; creator avatars are empty `#EAE8FC` ellipses.
  - Post Detail hero: `FEATURED LOOKBOOK PHOTO`.
  - Product Card image band: `STRUCTURED LINEN OVERSHIRT`; product thumbnail: `PRODUCT`.
  - Mock Partner storefront: `AURELIA STUDIO STOREFRONT` + `External Partner Mock Page`; no partner logo or product imagery.
- **Official KURIVA logo not placed.** Workspace contains `logo.svg`, `logo-white.svg`, `logo-mark.svg`, `app-icon.svg` and transparent PNGs (`logo.png`, `logo-white.png`) in `KURIVA_Prototype_Assets/`, but none appear in Figma, and no `Logo / Full`, `Logo / White` or `Logo / Mark` components exist. The existing Test Note #3 (“official SVG logos were not found”) is stale and conflicts with the current workspace.
- **Missing screen coverage:** no category-feed screens for Tech & Desk, Home Living, Beauty, Travel Gear or Coffee & Food; no Lifestyle category anywhere; only one Fashion feed.
- **Missing states:** no Save Sheet confirmation/close state, no Report selection/submission/confirmation state, no Create draft/validation state.

## 6. Known limitations

- **Figma Starter plan:** 3-page file limit means sections 00–05 are distributed across 3 content pages (plus the hidden `Internal Only Canvas`; 4 canvases total); 1 mode per variable collection means Light and Dark tokens are separate parallel semantic collections.
- **Reels is intentionally unavailable:** disabled bottom-nav tab (“Coming soon”) and disabled Create Sheet option (“Short Video Reel (Coming soon) / Unavailable in Prototype 1”). No Reels/video feature is present, consistent with scope.
- **History-dependent navigation:** five actions [5:284, 5:315, 5:680, 5:688, 5:728] use Figma `BACK`; they depend on prototype history and do nothing when a frame is opened directly without history.
- **Font availability:** Inter renders in Figma but is not installed locally on this Windows machine; local handoff/rendering outside Figma requires installing Inter.
- **Scope check — PASS with one watch item:** no real login/authentication, database, partner integration, payments, orders, delivery tracking, seller dashboard or AI recommendations were added. However, Screen 08 shows `Add to Bag (Partner Checkout)`, `$128.00 · In Stock` and `Ships directly from Aurelia Studio`; the button is non-functional and no cart/checkout exists, but the checkout wording implies out-of-scope capability and should be relabeled or removed.
- **Demo marking is not uniform:** Screen 08 is clearly marked `External Partner Mock Page`, and Screen 07 uses a `.example` URL; however Screen 06 and Screen 10 show `Aurelia Studio` with a `Verified Partner` badge and no explicit demo/mock label.

## 7. Readiness for user testing

**NOT READY for full end-to-end or unmoderated user testing.**

- **What can be tested now:** only the Journey A core path (`01 → 02 → 03 → 06 → 07 → 08 → 06`) as a moderated walkthrough of discovery, affiliate disclosure and the leaving-KURIVA confirmation. It is not suitable for testing Save, Report, Create, category browsing or profile flows.
- **Release-blocking issues before user testing:**
  1. Wire all bottom-nav destinations (Home, Explore, Create, Profile); ensure Create Sheet and Profile are reachable from the prototype start; keep Reels disabled by design.
  2. Implement Save Sheet Done/close/scrim/collection actions and make 09/11/13 true overlays (or at minimum retain visible parent context rather than a blank dimmed frame).
  3. Wire Report reason selection, Cancel and Submit (with confirmation); wire Create form fields/cover photo or clearly mark them non-interactive; wire all six Explore tiles and provide category feeds or explicitly scope them; make onboarding interests selectable or change the copy.
  4. Fix the Journey B and C blockers above; re-test all three journeys end-to-end.
  5. Fix Screen 01 heading overlap, Reels label clipping, Studio Kanso card data, category coverage/equal representation, and place the official KURIVA logo assets.
  6. Remove/relabel `Add to Bag (Partner Checkout)` and related checkout wording; add explicit demo marking wherever Aurelia Studio appears; update stale Test Note #3.
- **Recommendation:** fix the P0 navigation, overlay and dead-end defects first, then run moderated Journey A/B/C tests; do not invite testers to exercise a flow that currently cannot be completed.
