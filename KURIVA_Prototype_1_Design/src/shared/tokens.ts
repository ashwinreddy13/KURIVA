// KURIVA — Prototype 1 — Design tokens
// Official palette (from brief): Primary Indigo #3A2FD0 · Accent Coral #FF6B4A · Dark Navy #14122B · Cool White #F8F8FC

export const PALETTE = {
  indigo: '#3A2FD0',
  coral: '#FF6B4A',
  navy: '#14122B',
  coolWhite: '#F8F8FC',
  white: '#FFFFFF',
  // Derived tints / shades (for states, borders and placeholder art only)
  indigo50: '#EEECFF',
  indigo100: '#E2DFFF',
  indigo200: '#C9C4FF',
  indigo300: '#A9A1FF',
  indigo400: '#847BFF',
  indigo500: '#5B52F0',
  indigo600: '#3A2FD0',
  indigo700: '#2E25AB',
  indigo800: '#241D85',
  indigo900: '#19145C',
  coral50: '#FFF0EB',
  coral100: '#FFE1D8',
  coral200: '#FFC7B7',
  coral300: '#FFA58D',
  coral400: '#FF8768',
  coral500: '#FF6B4A',
  coral600: '#E85333',
  coral700: '#C23F24',
  coral800: '#93301C',
  neutral0: '#FFFFFF',
  neutral50: '#F8F8FC',
  neutral100: '#F2F1F8',
  neutral200: '#E9E8F2',
  neutral300: '#D9D8E6',
  neutral400: '#B4B2C8',
  neutral500: '#8B89A3',
  neutral600: '#66647F',
  neutral700: '#494762',
  neutral800: '#2B2945',
  neutral900: '#14122B',
  darkCanvas: '#0B0A18',
  darkSurface: '#14122B',
  darkMuted: '#201D42',
  darkBorder: '#2A264D',
  darkBorderStrong: '#3B3666',
  darkTextSecondary: '#BAB7D6',
  darkTextTertiary: '#8A87AA',
  success50: '#E8F6F0',
  success100: '#CDEBDD',
  success300: '#63C39A',
  success500: '#16855E',
  success600: '#0F6B4D',
  successDark: '#3ED29E',
  successDarkLabel: '#8CEBC8',
  successDarkSoft: '#103327',
  warning50: '#FFF6E0',
  warning300: '#F5B942',
  warning500: '#9A6700',
  warningDarkSoft: '#3A2D12',
  warningDarkLabel: '#FFD98A',
  danger50: '#FDECEC',
  danger300: '#EA7A7A',
  danger500: '#C93A3A',
  dangerDark: '#FF8A8A',
  dangerDarkSoft: '#3D1C1C',
} as const;

export type ThemeName = 'light' | 'dark';

/** Semantic colour tokens, resolved per theme. Name → { light, dark } hex or rgba. */
export const COLOR_TOKENS: Record<string, { light: string; dark: string }> = {
  // Brand primitives (mode-invariant)
  'brand/indigo': { light: PALETTE.indigo, dark: PALETTE.indigo },
  'brand/coral': { light: PALETTE.coral, dark: PALETTE.coral },
  'brand/navy': { light: PALETTE.navy, dark: PALETTE.navy },
  'brand/coolWhite': { light: PALETTE.coolWhite, dark: PALETTE.coolWhite },

  // Canvas & surfaces
  'bg/canvas': { light: PALETTE.coolWhite, dark: PALETTE.darkCanvas },
  'bg/surface': { light: PALETTE.white, dark: PALETTE.darkSurface },
  'bg/elevated': { light: PALETTE.white, dark: '#191634' },
  'bg/muted': { light: PALETTE.neutral100, dark: PALETTE.darkMuted },
  'bg/inset': { light: '#F4F3FA', dark: '#1B1838' },
  'bg/overlay': { light: 'rgba(20,18,43,0.56)', dark: 'rgba(0,0,0,0.68)' },
  'bg/scrimSoft': { light: 'rgba(248,248,252,0.86)', dark: 'rgba(11,10,24,0.82)' },

  // Borders
  'border/subtle': { light: PALETTE.neutral200, dark: PALETTE.darkBorder },
  'border/strong': { light: PALETTE.neutral300, dark: PALETTE.darkBorderStrong },
  'border/focus': { light: PALETTE.indigo, dark: '#8C85FF' },

  // Text
  'text/primary': { light: PALETTE.navy, dark: PALETTE.coolWhite },
  'text/secondary': { light: '#55536E', dark: PALETTE.darkTextSecondary },
  'text/tertiary': { light: '#7D7B96', dark: PALETTE.darkTextTertiary },
  'text/disabled': { light: '#A8A6BA', dark: '#65628A' },
  'text/onPrimary': { light: PALETTE.white, dark: PALETTE.white },
  'text/onNavy': { light: PALETTE.coolWhite, dark: PALETTE.coolWhite },
  'text/inverse': { light: PALETTE.coolWhite, dark: PALETTE.navy },

  // Primary (Indigo)
  'primary/default': { light: PALETTE.indigo, dark: '#5B52F0' },
  'primary/pressed': { light: PALETTE.indigo700, dark: '#4A41D6' },
  'primary/disabled': { light: '#B7B2EA', dark: '#322C6B' },
  'primary/soft': { light: PALETTE.indigo50, dark: '#24205C' },
  'primary/softPressed': { light: PALETTE.indigo100, dark: '#2E2975' },
  'primary/label': { light: PALETTE.indigo700, dark: '#C9C4FF' },
  'primary/foreground': { light: PALETTE.indigo, dark: '#A9A1FF' },

  // Accent (Coral)
  'accent/default': { light: PALETTE.coral, dark: '#FF7E61' },
  'accent/pressed': { light: PALETTE.coral600, dark: '#EA6042' },
  'accent/soft': { light: PALETTE.coral50, dark: '#3B211C' },
  'accent/label': { light: PALETTE.coral700, dark: '#FFB7A5' },
  'accent/foreground': { light: PALETTE.coral, dark: '#FF8D72' },

  // Success (verification / positive)
  'success/default': { light: PALETTE.success500, dark: PALETTE.successDark },
  'success/soft': { light: PALETTE.success50, dark: PALETTE.successDarkSoft },
  'success/label': { light: PALETTE.success600, dark: PALETTE.successDarkLabel },

  // Warning
  'warning/default': { light: PALETTE.warning500, dark: PALETTE.warning300 },
  'warning/soft': { light: PALETTE.warning50, dark: PALETTE.warningDarkSoft },
  'warning/label': { light: '#7A5200', dark: PALETTE.warningDarkLabel },

  // Danger / report
  'danger/default': { light: PALETTE.danger500, dark: PALETTE.dangerDark },
  'danger/soft': { light: PALETTE.danger50, dark: PALETTE.dangerDarkSoft },
  'danger/label': { light: '#A32A2A', dark: '#FFB0B0' },

  // Component specifics
  'button/secondaryBg': { light: PALETTE.white, dark: PALETTE.darkSurface },
  'button/secondaryPressedBg': { light: PALETTE.neutral100, dark: PALETTE.darkMuted },
  'button/disabledBg': { light: PALETTE.neutral100, dark: '#1E1B3A' },
  'button/disabledBorder': { light: PALETTE.neutral200, dark: PALETTE.darkBorder },
  'nav/surface': { light: PALETTE.white, dark: PALETTE.darkSurface },
  'nav/inactive': { light: '#7D7B96', dark: PALETTE.darkTextTertiary },
  'nav/active': { light: PALETTE.indigo, dark: '#A9A1FF' },
  'nav/activePill': { light: PALETTE.indigo50, dark: '#24205C' },
  'input/placeholder': { light: '#8A88A0', dark: '#8A87AA' },
  'badge/glassBg': { light: 'rgba(255,255,255,0.88)', dark: 'rgba(20,18,43,0.78)' },
  'badge/glassIcon': { light: PALETTE.navy, dark: PALETTE.coolWhite },
  'media/overlay': { light: 'rgba(20,18,43,0.28)', dark: 'rgba(0,0,0,0.32)' },
  'focus/ring': { light: 'rgba(58,47,208,0.24)', dark: 'rgba(140,133,255,0.34)' },
};

export const TYPOGRAPHY = {
  family: 'Inter',
  weights: { regular: 'Regular', medium: 'Medium', semiBold: 'SemiBold', bold: 'Bold' },
  styles: {
    display: { fontSize: 32, lineHeight: 40, fontWeight: 700, letterSpacing: -0.6 },
    h1: { fontSize: 28, lineHeight: 36, fontWeight: 700, letterSpacing: -0.4 },
    h2: { fontSize: 22, lineHeight: 28, fontWeight: 700, letterSpacing: -0.2 },
    h3: { fontSize: 18, lineHeight: 24, fontWeight: 600, letterSpacing: -0.1 },
    bodyL: { fontSize: 16, lineHeight: 24, fontWeight: 400, letterSpacing: 0 },
    bodyM: { fontSize: 14, lineHeight: 20, fontWeight: 400, letterSpacing: 0 },
    bodySemi: { fontSize: 14, lineHeight: 20, fontWeight: 600, letterSpacing: 0 },
    label: { fontSize: 13, lineHeight: 18, fontWeight: 600, letterSpacing: 0 },
    caption: { fontSize: 12, lineHeight: 16, fontWeight: 500, letterSpacing: 0.1 },
    overline: { fontSize: 11, lineHeight: 16, fontWeight: 600, letterSpacing: 0.8 },
    micro: { fontSize: 10, lineHeight: 14, fontWeight: 600, letterSpacing: 0.2 },
  },
} as const;

export const SPACING = {
  base: 8,
  steps: { '0.5': 4, '1': 8, '2': 16, '3': 24, '4': 32, '5': 40, '6': 48, '8': 64, '10': 80, '12': 96 },
} as const;

export const RADII = { xs: 6, sm: 8, md: 12, lg: 16, xl: 20, '2xl': 24, sheet: 28, full: 999 } as const;

export const SIZES = {
  mobileW: 390,
  mobileH: 844,
  margin: 24,
  contentW: 342,
  gutter: 12,
  statusBar: 40,
  bottomNav: 84,
  touchTarget: 44,
  buttonH: 56,
  inputH: 48,
} as const;

export const SHADOWS = {
  card: { x: 0, y: 2, blur: 8, spread: 0, color: { light: 'rgba(20,18,43,0.06)', dark: 'rgba(0,0,0,0.24)' } },
  sheet: { x: 0, y: -8, blur: 32, spread: 0, color: { light: 'rgba(20,18,43,0.16)', dark: 'rgba(0,0,0,0.5)' } },
  overlayCard: { x: 0, y: 12, blur: 32, spread: 0, color: { light: 'rgba(20,18,43,0.18)', dark: 'rgba(0,0,0,0.5)' } },
} as const;

export function parseColor(c: string): { r: number; g: number; b: number; a: number } {
  if (c.startsWith('#')) {
    const h = c.slice(1);
    const n = h.length === 3 ? h.split('').map((x) => x + x).join('') : h;
    return {
      r: parseInt(n.slice(0, 2), 16) / 255,
      g: parseInt(n.slice(2, 4), 16) / 255,
      b: parseInt(n.slice(4, 6), 16) / 255,
      a: n.length === 8 ? parseInt(n.slice(6, 8), 16) / 255 : 1,
    };
  }
  const m = c.match(/rgba?\(([^)]+)\)/);
  if (m) {
    const [r, g, b, a = '1'] = m[1].split(',').map((s) => parseFloat(s.trim()));
    return { r: r / 255, g: g / 255, b: b / 255, a };
  }
  return { r: 0, g: 0, b: 0, a: 1 };
}

export function tokenColor(name: string, theme: ThemeName): string {
  const t = COLOR_TOKENS[name];
  if (!t) throw new Error('Unknown colour token: ' + name);
  return t[theme];
}
