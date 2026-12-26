import { DARK_COLORS, LIGHT_COLORS, type ThemeColors } from '@/constants/theme';
import { usePrototype } from '@/context/PrototypeContext';

export function useTheme(): {
  colors: ThemeColors;
  isDark: boolean;
  toggleTheme: () => void;
} {
  const { themeMode, toggleTheme } = usePrototype();
  const isDark = themeMode === 'dark';
  return {
    colors: isDark ? DARK_COLORS : LIGHT_COLORS,
    isDark,
    toggleTheme,
  };
}
