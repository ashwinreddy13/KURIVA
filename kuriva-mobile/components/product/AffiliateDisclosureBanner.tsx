import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

import { RADII, SPACING } from '@/constants/theme';
import { useTheme } from '@/hooks/useTheme';

interface AffiliateDisclosureBannerProps {
  text: string;
  compact?: boolean;
}

export function AffiliateDisclosureBanner({
  text,
  compact = false,
}: AffiliateDisclosureBannerProps) {
  const { colors } = useTheme();

  return (
    <View
      style={[
        styles.box,
        {
          backgroundColor: colors.bgCoralSoft,
          borderColor: colors.brandCoral,
        },
      ]}
    >
      <Text style={[styles.label, { color: colors.textCoral }]}>TRANSPARENT AFFILIATE LINK</Text>
      <Text
        style={[styles.body, { color: colors.textPrimary }]}
        numberOfLines={compact ? 2 : undefined}
      >
        {text}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  box: {
    borderRadius: RADII.md,
    borderWidth: 1,
    padding: SPACING.sm + 4,
    gap: 4,
  },
  label: {
    fontSize: 11,
    fontWeight: '700',
    letterSpacing: 0.6,
  },
  body: {
    fontSize: 12,
    lineHeight: 18,
  },
});
