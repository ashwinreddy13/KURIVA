import { useRouter } from 'expo-router';
import React from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';

import { Button } from '@/components/common/Button';
import { KurivaLogo } from '@/components/common/KurivaLogo';
import { CATEGORIES } from '@/constants/categories';
import { BRAND, RADII, SPACING } from '@/constants/theme';
import { usePrototype } from '@/context/PrototypeContext';
import { useTheme } from '@/hooks/useTheme';

export default function OnboardingScreen() {
  const router = useRouter();
  const { colors, isDark, toggleTheme } = useTheme();
  const { selectedInterests, toggleInterest, completeOnboarding } = usePrototype();

  const handleContinue = () => {
    completeOnboarding();
    router.replace('/(tabs)');
  };

  return (
    <ScrollView
      style={[styles.screen, { backgroundColor: colors.bgCanvas }]}
      contentContainerStyle={styles.content}
    >
      <View style={styles.topRow}>
        <Text
          style={[
            styles.protoBadge,
            { color: colors.textIndigo, backgroundColor: colors.bgIndigoSoft },
          ]}
        >
          PROTOTYPE 1
        </Text>
        <Pressable
          onPress={toggleTheme}
          style={[
            styles.themeChip,
            { backgroundColor: colors.bgMuted, borderColor: colors.borderSubtle },
          ]}
        >
          <Text style={[styles.themeText, { color: colors.textPrimary }]}>
            {isDark ? '☀ Light' : '☾ Dark'}
          </Text>
        </Pressable>
      </View>

      <View style={styles.hero}>
        <KurivaLogo variant="full" size="lg" />
        <Text style={[styles.heading, { color: colors.textPrimary }]}>
          Discover products, places &amp; experiences through people you trust.
        </Text>
        <Text style={[styles.lede, { color: colors.textSecondary }]}>
          {BRAND.name} connects community discoveries with transparent partner links—no clutter, no
          hidden sponsorships.
        </Text>
      </View>

      <View style={styles.interestsSection}>
        <Text style={[styles.sectionLabel, { color: colors.textPrimary }]}>
          Pick your interests ({selectedInterests.length} selected)
        </Text>
        <View style={styles.chipsWrap}>
          {CATEGORIES.map((cat) => {
            const selected = selectedInterests.includes(cat.slug);
            return (
              <Pressable
                key={cat.slug}
                onPress={() => toggleInterest(cat.slug)}
                style={[
                  styles.chip,
                  {
                    backgroundColor: selected ? colors.brandIndigo : colors.bgSurface,
                    borderColor: selected ? colors.brandIndigo : colors.borderStrong,
                  },
                ]}
              >
                <Text
                  style={[
                    styles.chipText,
                    { color: selected ? colors.textOnPrimary : colors.textPrimary },
                  ]}
                >
                  {selected ? `✓ ${cat.label}` : cat.label}
                </Text>
              </Pressable>
            );
          })}
        </View>
      </View>

      <View style={styles.footer}>
        <Button label="Continue to Discovery Feed →" onPress={handleContinue} />
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
  },
  content: {
    flexGrow: 1,
    padding: SPACING.lg,
    paddingTop: SPACING.xxl,
    justifyContent: 'space-between',
    gap: SPACING.lg,
  },
  topRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  protoBadge: {
    fontSize: 11,
    fontWeight: '700',
    letterSpacing: 0.8,
    paddingHorizontal: SPACING.sm + 2,
    paddingVertical: SPACING.xs,
    borderRadius: RADII.pill,
    overflow: 'hidden',
  },
  themeChip: {
    paddingHorizontal: SPACING.sm + 4,
    paddingVertical: SPACING.xs + 2,
    borderRadius: RADII.pill,
    borderWidth: 1,
  },
  themeText: {
    fontSize: 12,
    fontWeight: '600',
  },
  hero: {
    alignItems: 'center',
    gap: SPACING.md,
  },
  heading: {
    fontSize: 24,
    fontWeight: '700',
    textAlign: 'center',
    lineHeight: 30,
  },
  lede: {
    fontSize: 15,
    textAlign: 'center',
    lineHeight: 22,
  },
  interestsSection: {
    gap: SPACING.sm + 4,
  },
  sectionLabel: {
    fontSize: 14,
    fontWeight: '700',
  },
  chipsWrap: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: SPACING.sm,
  },
  chip: {
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.sm + 2,
    borderRadius: RADII.pill,
    borderWidth: 1,
  },
  chipText: {
    fontSize: 14,
    fontWeight: '600',
  },
  footer: {
    paddingBottom: SPACING.md,
  },
});
