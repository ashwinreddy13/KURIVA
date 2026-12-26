import React from 'react';
import { Image, StyleSheet, Text, View } from 'react-native';

import { BRAND, SPACING } from '@/constants/theme';
import { useTheme } from '@/hooks/useTheme';

interface KurivaLogoProps {
  variant?: 'full' | 'mark';
  size?: 'sm' | 'md' | 'lg';
}

export function KurivaLogo({ variant = 'full', size = 'md' }: KurivaLogoProps) {
  const { colors, isDark } = useTheme();
  const iconSize = size === 'sm' ? 24 : size === 'lg' ? 40 : 28;

  if (variant === 'mark') {
    return (
      <Image
        source={require('@/assets/kuriva-symbol.png')}
        style={{ width: iconSize, height: iconSize }}
        resizeMode="contain"
      />
    );
  }

  return (
    <View style={styles.row}>
      <Image
        source={
          isDark
            ? require('@/assets/kuriva-logo-white.png')
            : require('@/assets/kuriva-logo-full.png')
        }
        style={{
          width: size === 'lg' ? 148 : size === 'sm' ? 96 : 118,
          height: size === 'lg' ? 40 : size === 'sm' ? 26 : 32,
        }}
        resizeMode="contain"
      />
      {size === 'lg' ? (
        <Text style={[styles.tagline, { color: colors.textSecondary }]}>{BRAND.tagline}</Text>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    alignItems: 'center',
    gap: SPACING.xs,
  },
  tagline: {
    fontSize: 13,
    fontWeight: '600',
    letterSpacing: 0.6,
  },
});
