import { Link } from 'expo-router';
import React from 'react';
import { Pressable, ScrollView, StyleSheet, Text } from 'react-native';

import { HeaderBar } from '@/components/navigation/HeaderBar';
import { CATEGORIES } from '@/constants/categories';
import { RADII, SPACING } from '@/constants/theme';
import { useTheme } from '@/hooks/useTheme';

export default function ExploreScreen() {
  const { colors } = useTheme();

  return (
    <ScrollView
      style={[styles.screen, { backgroundColor: colors.bgCanvas }]}
      contentContainerStyle={styles.content}
    >
      <HeaderBar title="Explore" subtitle="Browse KURIVA categories" />
      {CATEGORIES.map((category) => (
        <Link key={category.slug} href={`/category/${category.slug}`} asChild>
          <Pressable
            style={[
              styles.card,
              {
                backgroundColor: colors.bgSurface,
                borderColor: colors.borderSubtle,
              },
            ]}
          >
            <Text style={[styles.title, { color: colors.textPrimary }]}>{category.label}</Text>
            <Text style={[styles.description, { color: colors.textSecondary }]}>
              {category.description}
            </Text>
          </Pressable>
        </Link>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
  },
  content: {
    padding: SPACING.md,
    gap: SPACING.sm + 4,
  },
  card: {
    borderRadius: RADII.lg,
    borderWidth: 1,
    padding: SPACING.md,
    gap: SPACING.xs,
  },
  title: {
    fontSize: 16,
    fontWeight: '700',
  },
  description: {
    fontSize: 13,
    lineHeight: 18,
  },
});
