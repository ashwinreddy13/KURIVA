import { useRouter } from 'expo-router';
import React, { useMemo, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';

import { EmptyState } from '@/components/common/StateView';
import { HeaderBar } from '@/components/navigation/HeaderBar';
import { ProductBadge } from '@/components/product/ProductBadge';
import { CATEGORIES } from '@/constants/categories';
import { RADII, SPACING } from '@/constants/theme';
import { usePrototype } from '@/context/PrototypeContext';
import { useTheme } from '@/hooks/useTheme';

const TRENDING_TAGS = ['Heritage stays', 'Pour-over', 'Repairable audio', 'Linen', 'Stoneware'];

export default function ExploreScreen() {
  const router = useRouter();
  const { colors } = useTheme();
  const { products, posts } = usePrototype();
  const [query, setQuery] = useState('');

  const filteredProducts = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return products;
    return products.filter(
      (p) =>
        p.title.toLowerCase().includes(q) ||
        p.partnerName.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.subtitle.toLowerCase().includes(q),
    );
  }, [products, query]);

  return (
    <View style={[styles.screen, { backgroundColor: colors.bgCanvas }]}>
      <HeaderBar title="Explore" subtitle="Products, places, services & experiences" />

      <ScrollView contentContainerStyle={styles.content}>
        <TextInput
          value={query}
          onChangeText={setQuery}
          placeholder="Search stays, coffee labs, tech, fashion..."
          placeholderTextColor={colors.textTertiary}
          style={[
            styles.searchInput,
            {
              backgroundColor: colors.bgSurface,
              borderColor: colors.borderStrong,
              color: colors.textPrimary,
            },
          ]}
        />

        <View style={styles.tagsRow}>
          {TRENDING_TAGS.map((tag) => (
            <Pressable
              key={tag}
              onPress={() => setQuery(tag)}
              style={[styles.tagChip, { backgroundColor: colors.bgIndigoSoft }]}
            >
              <Text style={[styles.tagText, { color: colors.textIndigo }]}>{tag}</Text>
            </Pressable>
          ))}
        </View>

        <Text style={[styles.sectionTitle, { color: colors.textPrimary }]}>Categories</Text>
        <View style={styles.catGrid}>
          {CATEGORIES.map((category) => {
            const count = posts.filter((p) => p.category === category.slug).length;
            return (
              <Pressable
                key={category.slug}
                onPress={() => router.push(`/category/${category.slug}`)}
                style={[
                  styles.catCard,
                  {
                    backgroundColor: colors.bgSurface,
                    borderColor: colors.borderSubtle,
                  },
                ]}
              >
                <Text style={[styles.catTitle, { color: colors.textPrimary }]}>
                  {category.label}
                </Text>
                <Text style={[styles.catDesc, { color: colors.textSecondary }]} numberOfLines={2}>
                  {category.description}
                </Text>
                <Text style={[styles.catCount, { color: colors.textIndigo }]}>
                  {count} {count === 1 ? 'discovery' : 'discoveries'} →
                </Text>
              </Pressable>
            );
          })}
        </View>

        <Text style={[styles.sectionTitle, { color: colors.textPrimary }]}>
          {query.trim() ? `Results for "${query.trim()}"` : 'Trending Partner Picks'}
        </Text>

        {filteredProducts.length === 0 ? (
          <EmptyState
            title="No matching discoveries"
            description="Try another keyword or clear your search."
            actionLabel="Clear search"
            onAction={() => setQuery('')}
          />
        ) : (
          <View style={styles.resultsList}>
            {filteredProducts.map((product) => (
              <ProductBadge
                key={product.id}
                product={product}
                onPress={() => router.push(`/product/${product.id}`)}
              />
            ))}
          </View>
        )}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
  },
  content: {
    padding: SPACING.md,
    gap: SPACING.md,
    paddingBottom: SPACING.xxl,
  },
  searchInput: {
    borderWidth: 1,
    borderRadius: RADII.md,
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.sm + 4,
    fontSize: 15,
  },
  tagsRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: SPACING.sm,
  },
  tagChip: {
    paddingHorizontal: SPACING.sm + 4,
    paddingVertical: SPACING.xs + 2,
    borderRadius: RADII.pill,
  },
  tagText: {
    fontSize: 12,
    fontWeight: '600',
  },
  sectionTitle: {
    fontSize: 17,
    fontWeight: '700',
    marginTop: SPACING.xs,
  },
  catGrid: {
    gap: SPACING.sm,
  },
  catCard: {
    borderRadius: RADII.lg,
    borderWidth: 1,
    padding: SPACING.md,
    gap: 4,
  },
  catTitle: {
    fontSize: 16,
    fontWeight: '700',
  },
  catDesc: {
    fontSize: 13,
    lineHeight: 18,
  },
  catCount: {
    fontSize: 12,
    fontWeight: '700',
    marginTop: 4,
  },
  resultsList: {
    gap: SPACING.sm,
  },
});
