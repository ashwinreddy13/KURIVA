import { useLocalSearchParams, useRouter } from 'expo-router';
import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

import { Button } from '@/components/common/Button';
import { EmptyState } from '@/components/common/StateView';
import { RADII, SPACING } from '@/constants/theme';
import { usePrototype } from '@/context/PrototypeContext';
import { useTheme } from '@/hooks/useTheme';

export default function LeavingKurivaScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const { colors } = useTheme();
  const { getProduct } = usePrototype();

  const product = getProduct(id ?? null);

  if (!product) {
    return (
      <View style={[styles.screen, { backgroundColor: colors.bgCanvas }]}>
        <EmptyState title="Partner link unavailable" />
      </View>
    );
  }

  return (
    <View style={[styles.screen, { backgroundColor: colors.bgCanvas }]}>
      <View
        style={[
          styles.card,
          { backgroundColor: colors.bgSurface, borderColor: colors.borderSubtle },
        ]}
      >
        <Text style={[styles.kicker, { color: colors.textCoral }]}>EXTERNAL HANDOFF</Text>
        <Text style={[styles.title, { color: colors.textPrimary }]}>You are leaving KURIVA</Text>
        <Text style={[styles.body, { color: colors.textSecondary }]}>
          You are opening a simulated partner page for{' '}
          <Text style={{ fontWeight: '700', color: colors.textPrimary }}>
            {product.partnerName}
          </Text>
          .{` `}No real payment or live affiliate tracking occurs in Prototype 1.
        </Text>

        <View style={[styles.urlBox, { backgroundColor: colors.bgMuted }]}>
          <Text style={[styles.urlLabel, { color: colors.textTertiary }]}>Destination URL</Text>
          <Text style={[styles.urlValue, { color: colors.textIndigo }]}>
            {product.affiliateUrl}
          </Text>
        </View>

        <Button
          label={`Continue to ${product.partnerDomain} →`}
          onPress={() => router.replace(`/partner/${product.partnerId}`)}
        />
        <Button label="Cancel & stay in KURIVA" onPress={() => router.back()} variant="outline" />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    justifyContent: 'center',
    padding: SPACING.md,
  },
  card: {
    borderRadius: RADII.lg,
    borderWidth: 1,
    padding: SPACING.lg,
    gap: SPACING.md,
  },
  kicker: { fontSize: 11, fontWeight: '700', letterSpacing: 0.8 },
  title: { fontSize: 22, fontWeight: '700' },
  body: { fontSize: 14, lineHeight: 21 },
  urlBox: {
    borderRadius: RADII.md,
    padding: SPACING.sm + 4,
    gap: 2,
  },
  urlLabel: { fontSize: 11, fontWeight: '600' },
  urlValue: { fontSize: 13, fontWeight: '600' },
});
