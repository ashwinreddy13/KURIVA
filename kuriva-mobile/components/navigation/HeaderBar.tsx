import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { KurivaLogo } from '@/components/common/KurivaLogo';
import { RADII, SPACING } from '@/constants/theme';
import { useTheme } from '@/hooks/useTheme';

interface HeaderBarProps {
  title?: string;
  subtitle?: string;
  showLogo?: boolean;
  showThemeToggle?: boolean;
}

export function HeaderBar({
  title,
  subtitle,
  showLogo = false,
  showThemeToggle = true,
}: HeaderBarProps) {
  const { colors, isDark, toggleTheme } = useTheme();

  return (
    <View
      style={[
        styles.container,
        {
          backgroundColor: colors.bgSurface,
          borderBottomColor: colors.borderSubtle,
        },
      ]}
    >
      <View style={styles.left}>
        {showLogo ? <KurivaLogo variant="full" size="sm" /> : null}
        {title ? (
          <View>
            <Text style={[styles.title, { color: colors.textPrimary }]}>{title}</Text>
            {subtitle ? (
              <Text style={[styles.subtitle, { color: colors.textSecondary }]}>{subtitle}</Text>
            ) : null}
          </View>
        ) : subtitle ? (
          <Text style={[styles.subtitle, { color: colors.textSecondary }]}>{subtitle}</Text>
        ) : null}
      </View>

      {showThemeToggle ? (
        <Pressable
          onPress={toggleTheme}
          accessibilityRole="button"
          accessibilityLabel="Toggle light and dark theme"
          style={[
            styles.themeBtn,
            {
              backgroundColor: colors.bgMuted,
              borderColor: colors.borderSubtle,
            },
          ]}
        >
          <Text style={[styles.themeBtnText, { color: colors.textPrimary }]}>
            {isDark ? '☀ Light' : '☾ Dark'}
          </Text>
        </Pressable>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.sm + 4,
    borderBottomWidth: StyleSheet.hairlineWidth,
  },
  left: {
    flexShrink: 1,
    gap: 2,
  },
  title: {
    fontSize: 20,
    fontWeight: '700',
  },
  subtitle: {
    fontSize: 12,
    fontWeight: '500',
  },
  themeBtn: {
    paddingHorizontal: SPACING.sm + 4,
    paddingVertical: SPACING.xs + 2,
    borderRadius: RADII.pill,
    borderWidth: 1,
  },
  themeBtnText: {
    fontSize: 12,
    fontWeight: '600',
  },
});
