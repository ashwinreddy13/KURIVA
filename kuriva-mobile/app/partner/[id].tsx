import { useLocalSearchParams, useRouter } from 'expo-router';
import React from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';

import { Button } from '@/components/common/Button';
import { EmptyState } from '@/components/common/StateView';
import { RADII, SPACING } from '@/constants/theme';
import { usePrototype } from '@/context/PrototypeContext';
import { useTheme } from '@/hooks/useTheme';

export default function MockPartnerScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const { colors } = useTheme();
  const { getPartner } = usePrototype();

  const partner = id ? getPartner(id) : undefined;

  if (!partner) {
    return (
      <View style={[styles.screen, { backgroundColor: colors.bgCanvas }]}>
        <EmptyState title="Partner page not found" />
      </View>
    );
  }

  return (
    <View style={[styles.screen, { backgroundColor: colors.bgCanvas }]}>
      <View style={[styles.banner, { backgroundColor: colors.brandNavy }]}>
        <Text style={styles.bannerText}>
          MOCK PARTNER SITE · {partner.domain} · PROTOTYPE 1 DEMO
        </Text>
      </View>

      <ScrollView contentContainerStyle={styles.content}>
        <Text style={[styles.partnerName, { color: colors.textPrimary }]}>{partner.name}</Text>
        <Text style={[styles.tagline, { color: colors.textSecondary }]}>{partner.tagline}</Text>
        <Text style={[styles.location, { color: colors.textIndigo }]}>
          {partner.locationOrOrigin}
        </Text>

        <View
          style={[
            styles.card,
            { backgroundColor: colors.bgSurface, borderColor: colors.borderSubtle },
          ]}
        >
          <Text style={[styles.cardTitle, { color: colors.textPrimary }]}>Partner Highlights</Text>
          {partner.highlights.map((h) => (
            <Text key={h} style={[styles.bullet, { color: colors.textSecondary }]}>
              ✓ {h}
            </Text>
          ))}
        </View>

        <Button label={partner.ctaLabel} onPress={() => {}} disabled />
        <Text style={[styles.demoNote, { color: colors.textTertiary }]}>
          Checkout &amp; live partner actions are intentionally disabled in Prototype 1.
        </Text>

        <Button label="← Return to KURIVA" onPress={() => router.back()} variant="secondary" />
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1 },
  banner: {
    paddingVertical: SPACING.sm,
    paddingHorizontal: SPACING.md,
    alignItems: 'center',
  },
  bannerText: {
    color: '#FFFFFF',
    fontSize: 11,
    fontWeight: '700',
    letterSpacing: 0.7,
  },
  content: { padding: SPACING.lg, gap: SPACING.md },
  partnerName: { fontSize: 26, fontWeight: '700' },
  tagline: { fontSize: 15, lineHeight: 22 },
  location: { fontSize: 13, fontWeight: '600' },
  card: {
    borderRadius: RADII.lg,
    borderWidth: 1,
    padding: SPACING.md,
    gap: SPACING.sm,
  },
  cardTitle: { fontSize: 15, fontWeight: '700' },
  bullet: { fontSize: 14 },
  demoNote: { fontSize: 12, textAlign: 'center' },
});
