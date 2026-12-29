import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { RADII, SPACING } from '@/constants/theme';
import { useTheme } from '@/hooks/useTheme';
import type { Product } from '@/types/domain';

interface ProductBadgeProps {
  product: Product;
  onPress?: () => void;
  saved?: boolean;
  onPressSave?: () => void;
}

export function ProductBadge({ product, onPress, saved = false, onPressSave }: ProductBadgeProps) {
  const { colors } = useTheme();
  const kindLabel =
    product.kind === 'place'
      ? 'Stay / Place'
      : product.kind === 'service'
        ? 'Experience'
        : 'Product';

  return (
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

      <Pressable
        onPress={onPress}
        disabled={!onPress}
        accessibilityRole={onPress ? 'button' : undefined}
        accessibilityLabel={onPress ? `Open ${product.title} details` : undefined}
        style={({ pressed }) => [styles.details, { opacity: pressed ? 0.82 : 1 }]}
      >
        <Text style={[styles.title, { color: colors.textPrimary }]} numberOfLines={1}>
          {product.title}
        </Text>
        <Text style={[styles.meta, { color: colors.textSecondary }]}>
          {product.partnerName}
          {onPress ? ' · View details & disclosure →' : ''}
        </Text>
      </Pressable>

      {onPressSave ? (
        <Pressable
          onPress={onPressSave}
          accessibilityRole="button"
          accessibilityLabel={saved ? `Manage collections for ${product.title}` : `Save ${product.title}`}
          style={[
            styles.saveBtn,
            {
              backgroundColor: saved ? colors.brandIndigo : colors.bgSurface,
              borderColor: saved ? colors.brandIndigo : colors.borderStrong,
            },
          ]}
        >
          <Text
            style={[
              styles.saveText,
              { color: saved ? colors.textOnPrimary : colors.textIndigo },
            ]}
          >
            {saved ? '★ Saved' : '☆ Save'}
          </Text>
        </Pressable>
      ) : null}
    </View>
  );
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
    gap: SPACING.sm,
  },
  kind: {
    fontSize: 11,
    fontWeight: '700',
    textTransform: 'uppercase',
    letterSpacing: 0.5,
    flexShrink: 1,
  },
  price: {
    fontSize: 13,
    fontWeight: '700',
  },
  details: {
    gap: 3,
  },
  title: {
    fontSize: 14,
    fontWeight: '700',
  },
  meta: {
    fontSize: 12,
    fontWeight: '500',
  },
  saveBtn: {
    alignSelf: 'flex-start',
    marginTop: 2,
    borderWidth: 1,
    borderRadius: RADII.pill,
    paddingHorizontal: SPACING.sm + 2,
    paddingVertical: 4,
  },
  saveText: {
    fontSize: 11,
    fontWeight: '700',
  },
});
