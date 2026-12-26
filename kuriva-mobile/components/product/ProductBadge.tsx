import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { RADII, SPACING } from '@/constants/theme';
import { useTheme } from '@/hooks/useTheme';
import type { Product } from '@/types/domain';

interface ProductBadgeProps {
  product: Product;
  onPress?: () => void;
}

export function ProductBadge({ product, onPress }: ProductBadgeProps) {
  const { colors } = useTheme();
  const kindLabel =
    product.kind === 'place'
      ? 'Stay / Place'
      : product.kind === 'service'
        ? 'Experience'
        : 'Product';

  const content = (
    <View
      style={[
        styles.badge,
        {
          backgroundColor: colors.bgIndigoSoft,
          borderColor: colors.borderSubtle,
        },
      ]}
    >
      <View style={styles.topRow}>
        <Text style={[styles.kind, { color: colors.textIndigo }]}>{kindLabel} · Demo partner</Text>
        <Text style={[styles.price, { color: colors.textPrimary }]}>{product.priceLabel}</Text>
      </View>
      <Text style={[styles.title, { color: colors.textPrimary }]} numberOfLines={1}>
        {product.title}
      </Text>
      <Text style={[styles.meta, { color: colors.textSecondary }]}>
        {product.partnerName} · View details &amp; disclosure →
      </Text>
    </View>
  );

  if (onPress) {
    return <Pressable onPress={onPress}>{content}</Pressable>;
  }
  return content;
}

const styles = StyleSheet.create({
  badge: {
    borderRadius: RADII.md,
    borderWidth: 1,
    paddingHorizontal: SPACING.sm + 4,
    paddingVertical: SPACING.sm + 2,
    gap: 3,
  },
  topRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  kind: {
    fontSize: 11,
    fontWeight: '700',
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  price: {
    fontSize: 13,
    fontWeight: '700',
  },
  title: {
    fontSize: 14,
    fontWeight: '700',
  },
  meta: {
    fontSize: 12,
    fontWeight: '500',
  },
});
