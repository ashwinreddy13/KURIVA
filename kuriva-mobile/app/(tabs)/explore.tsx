import { useRouter } from 'expo-router';
import React, { useMemo, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';

import { SaveCollectionModal } from '@/components/common/SaveCollectionModal';
import { EmptyState } from '@/components/common/StateView';
import { BrandCard, CreatorCard, DiscoveryRow, SectionHeading } from '@/components/explore/ExploreCards';
import { HeaderBar } from '@/components/navigation/HeaderBar';
import { ProductBadge } from '@/components/product/ProductBadge';
import { CATEGORIES } from '@/constants/categories';
import { RADII, SPACING } from '@/constants/theme';
import { usePrototype } from '@/context/PrototypeContext';
import { EXPLORE_SEARCH_SUGGESTIONS } from '@/data/mockPrototype';
import { useTheme } from '@/hooks/useTheme';
import { searchExplore } from '@/lib/explore';
import type { Product } from '@/types/domain';

function getRatingValue(product: Product): number {
  const parsed = Number.parseFloat(product.rating);
  return Number.isFinite(parsed) ? parsed : 0;
}

export default function ExploreScreen() {
  const router = useRouter();
  const { colors } = useTheme();
  const { products, posts, profiles, partners, getAuthor, isItemSaved } = usePrototype();
  const [query, setQuery] = useState('');
  const [saveTarget, setSaveTarget] = useState<{ id: string; title: string } | null>(null);

  const trimmedQuery = query.trim();
  const hasQuery = trimmedQuery.length > 0;

  const results = useMemo(
    () => searchExplore(trimmedQuery, { products, posts, profiles, partners }),
    [trimmedQuery, products, posts, profiles, partners],
  );

  const resultCount =
    results.categories.length +
    results.offers.length +
    results.creators.length +
    results.brands.length +
    results.discoveries.length;

  const trendingPosts = useMemo(
    () => [...posts].sort((a, b) => b.likesCount - a.likesCount).slice(0, 3),
    [posts],
  );

  const recentPosts = useMemo(() => posts.slice(0, 4), [posts]);

  const popularOffers = useMemo(
    () => [...products].sort((a, b) => getRatingValue(b) - getRatingValue(a)),
    [products],
  );

  return (
    <View style={[styles.screen, { backgroundColor: colors.bgCanvas }]}>
      <HeaderBar
        title="Explore"
        subtitle="Search products, places, creators & brands"
      />

      <ScrollView
        contentContainerStyle={styles.content}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.searchBlock}>
          <View
            style={[
              styles.searchBar,
              { backgroundColor: colors.bgSurface, borderColor: colors.borderStrong },
            ]}
          >
            <Text style={[styles.searchIcon, { color: colors.textTertiary }]}>⌕</Text>
            <TextInput
              value={query}
              onChangeText={setQuery}
              placeholder="Search products, stays, creators, brands..."
              placeholderTextColor={colors.textTertiary}
              returnKeyType="search"
              autoCorrect={false}
              accessibilityLabel="Search KURIVA Explore"
              style={[styles.searchInput, { color: colors.textPrimary }]}
            />
            {query.length > 0 ? (
              <Pressable
                onPress={() => setQuery('')}
                accessibilityRole="button"
                accessibilityLabel="Clear search"
                style={[styles.clearButton, { backgroundColor: colors.bgMuted }]}
              >
                <Text style={[styles.clearButtonText, { color: colors.textSecondary }]}>✕</Text>
              </Pressable>
            ) : null}
          </View>

          <View style={styles.suggestionBlock}>
            <Text style={[styles.suggestionLabel, { color: colors.textTertiary }]}>
              TRY A DEMO SEARCH
            </Text>
            <View style={styles.chipWrap}>
              {EXPLORE_SEARCH_SUGGESTIONS.map((term) => {
                const active = trimmedQuery.toLowerCase() === term.toLowerCase();
                return (
                  <Pressable
                    key={term}
                    onPress={() => setQuery(term)}
                    accessibilityRole="button"
                    accessibilityLabel={`Search for ${term}`}
                    style={[
                      styles.suggestionChip,
                      {
                        backgroundColor: active ? colors.brandIndigo : colors.bgIndigoSoft,
                        borderColor: active ? colors.brandIndigo : colors.borderSubtle,
                      },
                    ]}
                  >
                    <Text
                      style={[
                        styles.suggestionChipText,
                        { color: active ? colors.textOnPrimary : colors.textIndigo },
                      ]}
                    >
                      {term}
                    </Text>
                  </Pressable>
                );
              })}
            </View>
          </View>
        </View>

        {hasQuery ? (
          <View style={styles.section}>
            <SectionHeading
              title="Search results"
              helper={`${resultCount} ${resultCount === 1 ? 'match' : 'matches'} for “${trimmedQuery}” across products, places, categories, creators, brands and discoveries.`}
            />

            {resultCount === 0 ? (
              <View
                style={[
                  styles.emptyCard,
                  { backgroundColor: colors.bgSurface, borderColor: colors.borderSubtle },
                ]}
              >
                <EmptyState
                  title={`No matches for “${trimmedQuery}”`}
                  description="Try a product, place, category, creator or brand — or pick one of the demo searches below."
                  actionLabel="Clear search"
                  onAction={() => setQuery('')}
                />
                <View style={styles.emptySuggestions}>
                  <Text style={[styles.suggestionLabel, { color: colors.textTertiary }]}>
                    POPULAR DEMO SEARCHES
                  </Text>
                  <View style={styles.chipWrap}>
                    {EXPLORE_SEARCH_SUGGESTIONS.slice(0, 6).map((term) => (
                      <Pressable
                        key={term}
                        onPress={() => setQuery(term)}
                        accessibilityRole="button"
                        accessibilityLabel={`Search for ${term}`}
                        style={[
                          styles.suggestionChip,
                          { backgroundColor: colors.bgIndigoSoft, borderColor: colors.borderSubtle },
                        ]}
                      >
                        <Text style={[styles.suggestionChipText, { color: colors.textIndigo }]}>
                          {term}
                        </Text>
                      </Pressable>
                    ))}
                  </View>
                </View>
              </View>
            ) : (
              <View style={styles.resultsStack}>
                {results.categories.length > 0 ? (
                  <View style={styles.resultGroup}>
                    <Text style={[styles.groupTitle, { color: colors.textPrimary }]}>
                      Categories ({results.categories.length})
                    </Text>
                    <View style={styles.cardStack}>
                      {results.categories.map((category) => (
                        <Pressable
                          key={category.slug}
                          onPress={() => router.push(`/category/${category.slug}`)}
                          accessibilityRole="button"
                          accessibilityLabel={`Open ${category.label} category`}
                          style={({ pressed }) => [
                            styles.resultRow,
                            {
                              backgroundColor: colors.bgSurface,
                              borderColor: colors.borderSubtle,
                              opacity: pressed ? 0.86 : 1,
                            },
                          ]}
                        >
                          <View
                            style={[
                              styles.resultIcon,
                              { backgroundColor: colors.bgIndigoSoft },
                            ]}
                          >
                            <Text style={styles.resultEmoji}>{category.emoji}</Text>
                          </View>
                          <View style={styles.resultBody}>
                            <Text style={[styles.resultTitle, { color: colors.textPrimary }]}>
                              {category.label}
                            </Text>
                            <Text
                              style={[styles.resultMeta, { color: colors.textSecondary }]}
                              numberOfLines={1}
                            >
                              {category.subtopics.join(' · ')}
                            </Text>
                          </View>
                          <Text style={[styles.resultArrow, { color: colors.textIndigo }]}>→</Text>
                        </Pressable>
                      ))}
                    </View>
                  </View>
                ) : null}

                {results.offers.length > 0 ? (
                  <View style={styles.resultGroup}>
                    <Text style={[styles.groupTitle, { color: colors.textPrimary }]}>
                      Products, places & experiences ({results.offers.length})
                    </Text>
                    <View style={styles.cardStack}>
                      {results.offers.map((product) => (
                        <ProductBadge
                          key={product.id}
                          product={product}
                          saved={isItemSaved(product.id)}
                          onPressSave={() =>
                            setSaveTarget({ id: product.id, title: product.title })
                          }
                          onPress={() => router.push(`/product/${product.id}`)}
                        />
                      ))}
                    </View>
                  </View>
                ) : null}

                {results.creators.length > 0 ? (
                  <View style={styles.resultGroup}>
                    <Text style={[styles.groupTitle, { color: colors.textPrimary }]}>
                      Creators ({results.creators.length})
                    </Text>
                    <View style={styles.cardStack}>
                      {results.creators.map((profile) => (
                        <CreatorCard
                          key={profile.id}
                          profile={profile}
                          onPress={() => router.push(`/profile/${profile.username}`)}
                        />
                      ))}
                    </View>
                  </View>
                ) : null}

                {results.brands.length > 0 ? (
                  <View style={styles.resultGroup}>
                    <Text style={[styles.groupTitle, { color: colors.textPrimary }]}>
                      Brands & businesses ({results.brands.length})
                    </Text>
                    <View style={styles.cardStack}>
                      {results.brands.map((partner) => (
                        <BrandCard
                          key={partner.id}
                          partner={partner}
                          onPress={() => router.push(`/partner/${partner.id}`)}
                        />
                      ))}
                    </View>
                  </View>
                ) : null}

                {results.discoveries.length > 0 ? (
                  <View style={styles.resultGroup}>
                    <Text style={[styles.groupTitle, { color: colors.textPrimary }]}>
                      Discoveries ({results.discoveries.length})
                    </Text>
                    <View style={styles.cardStack}>
                      {results.discoveries.map((post) => (
                        <DiscoveryRow
                          key={post.id}
                          post={post}
                          authorName={getAuthor(post.authorId)?.displayName}
                          saved={isItemSaved(post.id)}
                          onPressSave={() => setSaveTarget({ id: post.id, title: post.title })}
                          onPress={() => router.push(`/post/${post.id}`)}
                        />
                      ))}
                    </View>
                  </View>
                ) : null}
              </View>
            )}
          </View>
        ) : (
          <>
            <View style={styles.section}>
              <SectionHeading
                title="Explore by category"
                helper="Five main categories — open one for related creators, products, places and discoveries."
              />
              <View style={styles.categoryList}>
                {CATEGORIES.map((category) => {
                  const categoryPostCount = posts.filter(
                    (post) => post.category === category.slug,
                  ).length;
                  const categoryOfferCount = products.filter(
                    (product) => product.category === category.slug,
                  ).length;
                  return (
                    <Pressable
                      key={category.slug}
                      onPress={() => router.push(`/category/${category.slug}`)}
                      accessibilityRole="button"
                      accessibilityLabel={`Explore ${category.label}`}
                      style={({ pressed }) => [
                        styles.categoryCard,
                        {
                          backgroundColor: colors.bgSurface,
                          borderColor: colors.borderSubtle,
                          opacity: pressed ? 0.86 : 1,
                        },
                      ]}
                    >
                      <View style={styles.categoryTop}>
                        <View
                          style={[styles.categoryIcon, { backgroundColor: colors.bgIndigoSoft }]}
                        >
                          <Text style={styles.categoryEmoji}>{category.emoji}</Text>
                        </View>
                        <View style={styles.categoryTitleWrap}>
                          <Text style={[styles.categoryTitle, { color: colors.textPrimary }]}>
                            {category.label}
                          </Text>
                          <Text style={[styles.categoryMeta, { color: colors.textIndigo }]}>
                            {categoryOfferCount} {categoryOfferCount === 1 ? 'pick' : 'picks'} ·{' '}
                            {categoryPostCount}{' '}
                            {categoryPostCount === 1 ? 'discovery' : 'discoveries'}
                          </Text>
                        </View>
                        <Text style={[styles.categoryArrow, { color: colors.textIndigo }]}>→</Text>
                      </View>
                      <Text style={[styles.categoryDesc, { color: colors.textSecondary }]}>
                        {category.description}
                      </Text>
                      <View style={styles.subtopicWrap}>
                        {category.subtopics.map((subtopic) => (
                          <View
                            key={subtopic}
                            style={[styles.subtopicChip, { backgroundColor: colors.bgMuted }]}
                          >
                            <Text style={[styles.subtopicText, { color: colors.textSecondary }]}>
                              {subtopic}
                            </Text>
                          </View>
                        ))}
                      </View>
                    </Pressable>
                  );
                })}
              </View>
            </View>

            <View style={styles.section}>
              <SectionHeading
                title="Trending discoveries"
                helper="Most-liked finds across KURIVA right now."
              />
              <View style={styles.cardStack}>
                {trendingPosts.map((post, index) => (
                  <DiscoveryRow
                    key={post.id}
                    post={post}
                    authorName={getAuthor(post.authorId)?.displayName}
                    highlightLabel={`Trending #${index + 1}`}
                    saved={isItemSaved(post.id)}
                    onPressSave={() => setSaveTarget({ id: post.id, title: post.title })}
                    onPress={() => router.push(`/post/${post.id}`)}
                  />
                ))}
              </View>
            </View>

            <View style={styles.section}>
              <SectionHeading
                title="Recommended creators & brands"
                helper="Independent voices and local businesses to follow and explore."
              />
              <ScrollView
                horizontal
                showsHorizontalScrollIndicator={false}
                style={styles.rail}
                contentContainerStyle={styles.railContent}
              >
                {profiles.map((profile) => (
                  <CreatorCard
                    key={profile.id}
                    profile={profile}
                    onPress={() => router.push(`/profile/${profile.username}`)}
                    style={styles.railCard}
                  />
                ))}
                {partners.map((partner) => (
                  <BrandCard
                    key={partner.id}
                    partner={partner}
                    onPress={() => router.push(`/partner/${partner.id}`)}
                    style={styles.railCard}
                  />
                ))}
              </ScrollView>
            </View>

            <View style={styles.section}>
              <SectionHeading
                title="Popular products & places"
                helper="Top-rated products, stays and experiences from demo partners."
              />
              <View style={styles.cardStack}>
                {popularOffers.map((product) => (
                  <ProductBadge
                    key={product.id}
                    product={product}
                    saved={isItemSaved(product.id)}
                    onPressSave={() => setSaveTarget({ id: product.id, title: product.title })}
                    onPress={() => router.push(`/product/${product.id}`)}
                  />
                ))}
              </View>
            </View>

            <View style={styles.section}>
              <SectionHeading
                title="Recently added discoveries"
                helper="Fresh community finds, newest first."
              />
              <View style={styles.cardStack}>
                {recentPosts.map((post) => (
                  <DiscoveryRow
                    key={post.id}
                    post={post}
                    authorName={getAuthor(post.authorId)?.displayName}
                    saved={isItemSaved(post.id)}
                    onPressSave={() => setSaveTarget({ id: post.id, title: post.title })}
                    onPress={() => router.push(`/post/${post.id}`)}
                  />
                ))}
              </View>
            </View>
          </>
        )}
      </ScrollView>

      <SaveCollectionModal
        visible={saveTarget !== null}
        itemId={saveTarget?.id ?? null}
        itemTitle={saveTarget?.title}
        onClose={() => setSaveTarget(null)}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
  },
  content: {
    padding: SPACING.md,
    gap: SPACING.lg,
    paddingBottom: SPACING.xxl,
  },
  searchBlock: {
    gap: SPACING.sm,
  },
  searchBar: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderRadius: RADII.md,
    paddingHorizontal: SPACING.sm + 4,
    gap: SPACING.sm,
  },
  searchIcon: {
    fontSize: 18,
    fontWeight: '700',
  },
  searchInput: {
    flex: 1,
    paddingVertical: SPACING.sm + 4,
    fontSize: 15,
  },
  clearButton: {
    width: 24,
    height: 24,
    borderRadius: RADII.pill,
    alignItems: 'center',
    justifyContent: 'center',
  },
  clearButtonText: {
    fontSize: 11,
    fontWeight: '700',
  },
  suggestionBlock: {
    gap: 6,
  },
  suggestionLabel: {
    fontSize: 10,
    fontWeight: '700',
    letterSpacing: 0.6,
  },
  chipWrap: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 6,
  },
  suggestionChip: {
    paddingHorizontal: SPACING.sm + 2,
    paddingVertical: 6,
    borderRadius: RADII.pill,
    borderWidth: 1,
  },
  suggestionChipText: {
    fontSize: 12,
    fontWeight: '600',
  },
  section: {
    gap: SPACING.sm + 2,
  },
  categoryList: {
    gap: SPACING.sm,
  },
  categoryCard: {
    borderRadius: RADII.lg,
    borderWidth: 1,
    padding: SPACING.md - 2,
    gap: SPACING.sm,
  },
  categoryTop: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.sm + 2,
  },
  categoryIcon: {
    width: 40,
    height: 40,
    borderRadius: RADII.md,
    alignItems: 'center',
    justifyContent: 'center',
  },
  categoryEmoji: {
    fontSize: 20,
  },
  categoryTitleWrap: {
    flex: 1,
    gap: 1,
  },
  categoryTitle: {
    fontSize: 16,
    fontWeight: '700',
  },
  categoryMeta: {
    fontSize: 11,
    fontWeight: '700',
  },
  categoryArrow: {
    fontSize: 18,
    fontWeight: '700',
  },
  categoryDesc: {
    fontSize: 13,
    lineHeight: 18,
  },
  subtopicWrap: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 5,
  },
  subtopicChip: {
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: RADII.pill,
  },
  subtopicText: {
    fontSize: 10,
    fontWeight: '600',
  },
  cardStack: {
    gap: SPACING.sm,
  },
  rail: {
    marginHorizontal: -SPACING.md,
  },
  railContent: {
    paddingHorizontal: SPACING.md,
    gap: SPACING.sm,
  },
  railCard: {
    width: 230,
  },
  resultsStack: {
    gap: SPACING.md,
  },
  resultGroup: {
    gap: SPACING.sm,
  },
  groupTitle: {
    fontSize: 12,
    fontWeight: '700',
    letterSpacing: 0.4,
    textTransform: 'uppercase',
  },
  resultRow: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderRadius: RADII.lg,
    padding: SPACING.sm + 4,
    gap: SPACING.sm + 2,
  },
  resultIcon: {
    width: 40,
    height: 40,
    borderRadius: RADII.md,
    alignItems: 'center',
    justifyContent: 'center',
  },
  resultEmoji: {
    fontSize: 20,
  },
  resultBody: {
    flex: 1,
    gap: 2,
  },
  resultTitle: {
    fontSize: 14,
    fontWeight: '700',
  },
  resultMeta: {
    fontSize: 11,
  },
  resultArrow: {
    fontSize: 18,
    fontWeight: '700',
  },
  emptyCard: {
    borderWidth: 1,
    borderRadius: RADII.lg,
    padding: SPACING.md,
    gap: SPACING.sm,
  },
  emptySuggestions: {
    gap: SPACING.sm,
    alignItems: 'center',
    paddingBottom: SPACING.xs,
  },
});
