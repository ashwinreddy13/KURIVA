import type { ThemeName } from './tokens';

export const PAGE_NAMES = {
  cover: '00 — Cover',
  foundations: '01 — Foundations',
  components: '02 — Components',
  screens: '03 — Screens',
  protoLinks: '04 — Prototype Links',
  testNotes: '05 — Test Notes',
} as const;

export interface ScreenMeta {
  id: string; // S01 / D01
  key: string; // stable key for linking e.g. 'home'
  title: string; // Discover — Home
  theme: ThemeName;
  group: string;
  note: string;
}

export const SCREENS_LIGHT: Omit<ScreenMeta, 'theme'>[] = [
  { id: 'S01', key: 'home', title: 'Discover — Home', group: 'A · Discover & Explore', note: 'Entry point. Search bar, categories, affiliate social feed, bottom nav.' },
  { id: 'S02', key: 'explore', title: 'Explore — Categories', group: 'A · Discover & Explore', note: 'All eight default categories in a grid; verified partner spotlight.' },
  { id: 'S03', key: 'search', title: 'Search — Results', group: 'A · Discover & Explore', note: 'Query “lamp”. Product results + a matching creator.' },
  { id: 'S04', key: 'category', title: 'Category — Home & Living', group: 'A · Discover & Explore', note: 'Category feed with filter chips and a 2-column product grid.' },
  { id: 'S05', key: 'product', title: 'Product — Arc Table Lamp', group: 'B · Affiliate Link Flow', note: 'Product detail with partner, verified indicator, disclosure and link CTA.' },
  { id: 'S06', key: 'redirect', title: 'Affiliate Redirect', group: 'B · Affiliate Link Flow', note: 'Pre-exit disclosure with partner summary and Continue / Stay.' },
  { id: 'S07', key: 'handoff', title: 'Partner Handoff — End', group: 'B · Affiliate Link Flow', note: 'Simulated end of prototype where the partner site would open.' },
  { id: 'S08', key: 'creator', title: 'Creator Profile — Maya Kapoor', group: 'C · Profiles', note: 'Creator profile header, stats, Follow / Message, affiliate post.' },
  { id: 'S09', key: 'business', title: 'Business Profile — Loom & Light', group: 'C · Profiles', note: 'Business profile header with verified partner indicator and featured finds.' },
  { id: 'S10', key: 'saved', title: 'Saved — Collections', group: 'D · Save & Report', note: 'Saved collections overview; reached from bottom nav or Save sheet.' },
  { id: 'S11', key: 'saveSheet', title: 'Save to Collection — Overlay', group: 'D · Save & Report', note: 'Overlay opened from product Save; Done returns to product.' },
  { id: 'S12', key: 'reportMenu', title: 'Report Listing — Overlay', group: 'D · Save & Report', note: 'Overlay opened from product flag; reason list + Submit report.' },
  { id: 'S13', key: 'reportDone', title: 'Report Received — Confirmation', group: 'D · Save & Report', note: 'Confirmation after submitting a report.' },
];

export const SCREENS_DARK: Omit<ScreenMeta, 'theme'>[] = [
  { id: 'D01', key: 'home', title: 'Discover — Home', group: 'E · Dark Theme', note: 'Dark mode validation of Discover.' },
  { id: 'D02', key: 'category', title: 'Category — Home & Living', group: 'E · Dark Theme', note: 'Dark mode validation of category cards, chips, product cards.' },
  { id: 'D03', key: 'product', title: 'Product — Arc Table Lamp', group: 'E · Dark Theme', note: 'Dark mode validation of disclosure, partner row, CTA bar.' },
  { id: 'D04', key: 'redirect', title: 'Affiliate Redirect', group: 'E · Dark Theme', note: 'Dark mode validation of disclosure card.' },
  { id: 'D05', key: 'creator', title: 'Creator Profile — Maya Kapoor', group: 'E · Dark Theme', note: 'Dark mode validation of creator header and social post.' },
  { id: 'D06', key: 'business', title: 'Business Profile — Loom & Light', group: 'E · Dark Theme', note: 'Dark mode validation of business header and product grid.' },
  { id: 'D07', key: 'saveSheet', title: 'Save to Collection — Overlay', group: 'E · Dark Theme', note: 'Dark mode validation of sheet component.' },
  { id: 'D08', key: 'reportMenu', title: 'Report Listing — Overlay', group: 'E · Dark Theme', note: 'Dark mode validation of report menu.' },
];

export const ALL_SCREENS: ScreenMeta[] = [
  ...SCREENS_LIGHT.map((s) => ({ ...s, theme: 'light' as ThemeName })),
  ...SCREENS_DARK.map((s) => ({ ...s, theme: 'dark' as ThemeName })),
];

export function screenLabel(s: { id: string; title: string; theme: ThemeName }): string {
  return `${s.id} · ${s.title} · ${s.theme === 'light' ? 'Light' : 'Dark'}`;
}

/** Ordered prototype flows for the 04 — Prototype Links page and test notes. */
export interface FlowLink {
  from: string;
  element: string;
  trigger: string;
  to: string;
  action: string;
}

export const FLOW_LINKS: FlowLink[] = [
  { from: 'S01 Discover', element: 'Search bar', trigger: 'Tap', to: 'S03 Search — Results', action: 'Navigate · Dissolve 0.2s' },
  { from: 'S01 Discover', element: 'Category card (Home & Living)', trigger: 'Tap', to: 'S04 Category — Home & Living', action: 'Navigate · Smart animate 0.25s' },
  { from: 'S01 Discover', element: 'Bottom nav · Explore', trigger: 'Tap', to: 'S02 Explore — Categories', action: 'Navigate · Dissolve 0.2s' },
  { from: 'S01 Discover', element: 'Post product link · Arc Table Lamp', trigger: 'Tap', to: 'S05 Product — Arc Table Lamp', action: 'Navigate · Smart animate 0.25s' },
  { from: 'S01 Discover', element: 'Creator avatar / name (post)', trigger: 'Tap', to: 'S08 Creator Profile — Maya Kapoor', action: 'Navigate · Smart animate 0.25s' },
  { from: 'S01 Discover', element: 'Bottom nav · Saved', trigger: 'Tap', to: 'S10 Saved — Collections', action: 'Navigate · Dissolve 0.2s' },
  { from: 'S01 Discover', element: 'Header avatar', trigger: 'Tap', to: 'S08 Creator Profile — Maya Kapoor', action: 'Navigate · Smart animate 0.25s' },
  { from: 'S02 Explore', element: 'Category card', trigger: 'Tap', to: 'S04 Category — Home & Living', action: 'Navigate · Smart animate 0.25s' },
  { from: 'S02 Explore', element: 'Partner spotlight · Loom & Light', trigger: 'Tap', to: 'S09 Business Profile — Loom & Light', action: 'Navigate · Smart animate 0.25s' },
  { from: 'S03 Search', element: 'Product card · Arc Table Lamp', trigger: 'Tap', to: 'S05 Product — Arc Table Lamp', action: 'Navigate · Smart animate 0.25s' },
  { from: 'S03 Search', element: 'Creator result · Maya Kapoor', trigger: 'Tap', to: 'S08 Creator Profile — Maya Kapoor', action: 'Navigate · Smart animate 0.25s' },
  { from: 'S03 Search', element: 'Bottom nav · Discover', trigger: 'Tap', to: 'S01 Discover — Home', action: 'Navigate · Dissolve 0.2s' },
  { from: 'S04 Category', element: 'Product card · Arc Table Lamp', trigger: 'Tap', to: 'S05 Product — Arc Table Lamp', action: 'Navigate · Smart animate 0.25s' },
  { from: 'S04 Category', element: 'Product card · Pour-Over Set', trigger: 'Tap', to: 'S05 Product — Arc Table Lamp', action: 'Navigate · Smart animate 0.25s' },
  { from: 'S04 Category', element: 'Back arrow', trigger: 'Tap', to: 'S01 Discover — Home', action: 'Navigate · Back (Slide out right)' },
  { from: 'S04 Category', element: 'Bottom nav · Saved', trigger: 'Tap', to: 'S10 Saved — Collections', action: 'Navigate · Dissolve 0.2s' },
  { from: 'S05 Product', element: 'View on partner site', trigger: 'Tap', to: 'S06 Affiliate Redirect', action: 'Navigate · Slide in from bottom 0.25s' },
  { from: 'S05 Product', element: 'Bookmark icon / Save button', trigger: 'Tap', to: 'S11 Save to Collection — Overlay', action: 'Open overlay · Move in from bottom' },
  { from: 'S05 Product', element: 'Flag icon / Report this listing', trigger: 'Tap', to: 'S12 Report Listing — Overlay', action: 'Open overlay · Move in from bottom' },
  { from: 'S05 Product', element: 'Partner row · Loom & Light', trigger: 'Tap', to: 'S09 Business Profile — Loom & Light', action: 'Navigate · Smart animate 0.25s' },
  { from: 'S05 Product', element: 'Back arrow', trigger: 'Tap', to: 'S04 Category — Home & Living', action: 'Navigate · Back' },
  { from: 'S06 Affiliate Redirect', element: 'Continue to partner', trigger: 'Tap', to: 'S07 Partner Handoff — End', action: 'Navigate · Dissolve 0.2s' },
  { from: 'S06 Affiliate Redirect', element: 'Stay on KURIVA', trigger: 'Tap', to: 'S05 Product — Arc Table Lamp', action: 'Navigate · Back' },
  { from: 'S06 Affiliate Redirect', element: 'Back arrow', trigger: 'Tap', to: 'S05 Product — Arc Table Lamp', action: 'Navigate · Back' },
  { from: 'S07 Partner Handoff', element: 'Back to KURIVA', trigger: 'Tap', to: 'S05 Product — Arc Table Lamp', action: 'Navigate · Dissolve 0.2s' },
  { from: 'S07 Partner Handoff', element: 'Return to Discover', trigger: 'Tap', to: 'S01 Discover — Home', action: 'Navigate · Dissolve 0.2s' },
  { from: 'S08 Creator Profile', element: 'Affiliate post product link', trigger: 'Tap', to: 'S05 Product — Arc Table Lamp', action: 'Navigate · Smart animate 0.25s' },
  { from: 'S08 Creator Profile', element: 'Back arrow', trigger: 'Tap', to: 'S01 Discover — Home', action: 'Navigate · Back' },
  { from: 'S09 Business Profile', element: 'Product card · Arc Table Lamp', trigger: 'Tap', to: 'S05 Product — Arc Table Lamp', action: 'Navigate · Smart animate 0.25s' },
  { from: 'S09 Business Profile', element: 'Back arrow', trigger: 'Tap', to: 'S05 Product — Arc Table Lamp', action: 'Navigate · Back' },
  { from: 'S10 Saved', element: 'Saved product card', trigger: 'Tap', to: 'S05 Product — Arc Table Lamp', action: 'Navigate · Smart animate 0.25s' },
  { from: 'S10 Saved', element: 'Bottom nav · Discover', trigger: 'Tap', to: 'S01 Discover — Home', action: 'Navigate · Dissolve 0.2s' },
  { from: 'S10 Saved', element: 'Bottom nav · Explore', trigger: 'Tap', to: 'S02 Explore — Categories', action: 'Navigate · Dissolve 0.2s' },
  { from: 'S11 Save sheet (overlay)', element: 'Done', trigger: 'Tap', to: 'S05 Product — Arc Table Lamp', action: 'Close overlay' },
  { from: 'S11 Save sheet (overlay)', element: 'Scrim / Close icon', trigger: 'Tap', to: 'S05 Product — Arc Table Lamp', action: 'Close overlay' },
  { from: 'S12 Report menu (overlay)', element: 'Submit report', trigger: 'Tap', to: 'S13 Report Received — Confirmation', action: 'Navigate · Dissolve 0.2s' },
  { from: 'S12 Report menu (overlay)', element: 'Cancel / Close icon / Scrim', trigger: 'Tap', to: 'S05 Product — Arc Table Lamp', action: 'Close overlay' },
  { from: 'S13 Report Received', element: 'Back to listing', trigger: 'Tap', to: 'S05 Product — Arc Table Lamp', action: 'Navigate · Dissolve 0.2s' },
  { from: 'S13 Report Received', element: 'Return to Discover', trigger: 'Tap', to: 'S01 Discover — Home', action: 'Navigate · Dissolve 0.2s' },
  { from: 'Dark screens D01–D08', element: 'Mirror the same flows', trigger: 'Tap', to: 'Equivalent dark or light destination', action: 'Navigate · same transitions' },
];
