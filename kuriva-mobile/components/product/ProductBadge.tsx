import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

import { RADII, SPACING } from '@/constants/theme';
import { useTheme } from '@/hooks/useTheme';
import type { Product } from '@/types/domain';

interface ProductBadgeProps {
  product: Product;
}

export function ProductBadge({ product }: ProductBadgeProps) {
  const { colors } = useTheme();
  const formattedPrice = `${product.currency} ${(product.priceCents / 100).toFixed(2)}`;

  return (
    <View style={[styles.badge, { backgroundColor: colors.bgIndigoSoft }]}>
      <Text style={[styles.title, { color: colors.textPrimary }]} numberOfLines={1}>
        {product.title}
      </Text>
      <Text style={[styles.meta, { color: colors.textIndigo }]}>
        {product.partnerName} · {formattedPrice}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  badge: {
    borderRadius: RADII.sm,
    paddingHorizontal: SPACING.sm + 4,
    paddingVertical: SPACING.sm,
    gap: 2,
  },
  title: {
    fontSize: 13,
    fontWeight: '600',
  },
  meta: {
    fontSize: 12,
    fontWeight: '500',
  },
});
