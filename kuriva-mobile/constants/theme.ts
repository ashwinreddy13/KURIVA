export const BRAND = {
  name: 'KURIVA',
  tagline: 'Discover · Explore · Connect',
} as const;

export const OFFICIAL_COLORS = {
  indigo: '#3A2FD0',
  coral: '#FF6B4A',
  navy: '#14122B',
  coolWhite: '#F8F8FC',
} as const;

export interface ThemeColors {
  bgCanvas: string;
  bgSurface: string;
  bgMuted: string;
  bgIndigoSoft: string;
  bgCoralSoft: string;
  bgSuccessSoft: string;
  textPrimary: string;
  textSecondary: string;
  textTertiary: string;
  textOnPrimary: string;
  textIndigo: string;
  textCoral: string;
  textSuccess: string;
  borderSubtle: string;
  borderStrong: string;
  brandIndigo: string;
  brandCoral: string;
  brandNavy: string;
}

export const LIGHT_COLORS: ThemeColors = {
  bgCanvas: '#F8F8FC',
  bgSurface: '#FFFFFF',
  bgMuted: '#EFEFF7',
  bgIndigoSoft: '#ECEAFF',
  bgCoralSoft: '#FFF0EC',
  bgSuccessSoft: '#E7F6EF',
  textPrimary: '#14122B',
  textSecondary: '#52506E',
  textTertiary: '#7E7B99',
  textOnPrimary: '#FFFFFF',
  textIndigo: '#3A2FD0',
  textCoral: '#D84727',
  textSuccess: '#137A55',
  borderSubtle: '#E4E3F0',
  borderStrong: '#CECCE0',
  brandIndigo: OFFICIAL_COLORS.indigo,
  brandCoral: OFFICIAL_COLORS.coral,
  brandNavy: OFFICIAL_COLORS.navy,
};

export const DARK_COLORS: ThemeColors = {
  bgCanvas: '#0D0B1D',
  bgSurface: '#14122B',
  bgMuted: '#1E1B3D',
  bgIndigoSoft: '#241E66',
  bgCoralSoft: '#3D201B',
  bgSuccessSoft: '#113428',
  textPrimary: '#F8F8FC',
  textSecondary: '#BCB9D8',
  textTertiary: '#8A87AA',
  textOnPrimary: '#FFFFFF',
  textIndigo: '#A69FFF',
  textCoral: '#FF9880',
  textSuccess: '#5EE0AF',
  borderSubtle: '#2B274F',
  borderStrong: '#3E396E',
  brandIndigo: OFFICIAL_COLORS.indigo,
  brandCoral: OFFICIAL_COLORS.coral,
  brandNavy: OFFICIAL_COLORS.navy,
};

export const SPACING = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
  xxl: 48,
} as const;

export const RADII = {
  sm: 8,
  md: 12,
  lg: 16,
  pill: 999,
} as const;
