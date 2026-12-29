import { useLocalSearchParams, useRouter } from 'expo-router';
import React, { useMemo, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';

import { SaveCollectionModal } from '@/components/common/SaveCollectionModal';
import { EmptyState } from '@/components/common/StateView';
import { BrandCard, CreatorCard, SectionHeading } from '@/components/explore/ExploreCards';
import { PostCard } from '@/components/feed/PostCard';
import { ProductBadge } from '@/components/product/ProductBadge';
import { CATEGORIES } from '@/constants/categories';
import { RADII, SPACING } from '@/constants/theme';
import { usePrototype } from '@/context/PrototypeContext';
import { useTheme } from '@/hooks/useTheme';

export default function CategoryScreen() {
  const { slug } = useLocalSearchParams<{ slug: string }>();
  const router = useRouter();
  const { colors } = useTheme();
  const { posts, products, profiles, partners, getAuthor, getProduct, isItemSaved } =
    usePrototype();
  const [saveTarget, setSaveTarget] = useState<{ id: string; title: string } | null>(null);
  const [sharedPostId, setSharedPostId] = useState<string | null>(null);

  const categoryMeta = CATEGORIES.find((category) => category.slug === slug);

  const categoryPosts = useMemo(
    () => posts.filter((post) => post.category === categoryMeta?.slug),
    [posts, categoryMeta?.slug],
  );
  const categoryProducts = useMemo(
    () => products.filter((product) => product.category === categoryMeta?.slug),
    [products, categoryMeta?.slug],
  );
  const categoryPartners = useMemo(
    () =>
      partners.filter((partner) => partner.category === categoryMeta?.slug),
    [partners, categoryMeta?.slug],
  );
  const categoryCreators = useMemo(() => {
    const creatorIds = new Set(categoryPosts.map((post) => post.authorId));
    return profiles.filter((profile) => creatorIds.has(profile.id));
  }, [categoryPosts, profiles]);

  if (!categoryMeta) {
    return (
      <View style={[styles.screen, { backgroundColor: colors.bgCanvas }]}>
        <EmptyState
          title="Category not found"
          description="Choose one of KURIVA's five main categories from Explore."
          actionLabel="Back to Explore"
          onAction={() => router.replace('/explore')}
        />
      </View>
    );
  }

  return (
    <View style={[styles.screen, { backgroundColor: colors.bgCanvas }]}>
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <Pressable
          onPress={() => router.back()}
          accessibilityRole="button"
          accessibilityLabel="Back to Explore"
          style={[
            styles.backPill,
            { backgroundColor: colors.bgSurface, borderColor: colors.borderSubtle },
          ]}
        >
          <Text style={[styles.backPillText, { color: colors.textIndigo }]}>
            ← Explore
          </Text>
        </Pressable>

        <View
          style={[
            styles.heroCard,
            { backgroundColor: colors.bgSurface, borderColor: colors.borderSubtle },
          ]}
        >
          <View style={styles.heroTop}>
            <View style={[styles.heroEmojiWrap, { backgroundColor: colors.bgIndigoSoft }]}>
              <Text style={styles.heroEmoji}>{categoryMeta.emoji}</Text>
            </View>
            <View style={styles.heroTitleWrap}>
              <Text style={[styles.kicker, { color: colors.textIndigo }]}>
                CATEGORY DISCOVERY
              </Text>
              <Text style={[styles.title, { color: colors.textPrimary }]}>
                {categoryMeta.label}
              </Text>
            </View>
          </View>

          <Text style={[styles.desc, { color: colors.textSecondary }]}>
            {categoryMeta.description}
          </Text>

          <Text style={[styles.heroMeta, { color: colors.textIndigo }]}>
            {categoryProducts.length} {categoryProducts.length === 1 ? 'pick' : 'picks'} ·{' '}
            {categoryPosts.length} {categoryPosts.length === 1 ? 'discovery' : 'discoveries'}
          </Text>

          <View style={styles.subtopicSection}>
            <Text style={[styles.subtopicLabel, { color: colors.textTertiary }]}>
              EXPLORE WITHIN
            </Text>
            <View style={styles.subtopicWrap}>
              {categoryMeta.subtopics.map((subtopic) => (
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
          </View>
        </View>

        <View style={styles.section}>
          <SectionHeading
            title="Recommended creators & brands"
            helper={`People and businesses sharing ${categoryMeta.label.toLowerCase()} discoveries.`}
          />

          {categoryCreators.length === 0 && categoryPartners.length === 0 ? (
            <Text style={[styles.emptyNote, { color: colors.textSecondary }]}>
              No creator or brand recommendations yet.
            </Text>
          ) : null}

          {categoryCreators.length > 0 ? (
            <View style={styles.subSection}>
              <Text style={[styles.subSectionTitle, { color: colors.textSecondary }]}>
                Creators
              </Text>
              <ScrollView
                horizontal
                showsHorizontalScrollIndicator={false}
                style={styles.rail}
                contentContainerStyle={styles.railContent}
              >
                {categoryCreators.map((profile) => (
                  <CreatorCard
                    key={profile.id}
                    profile={profile}
                    onPress={() => router.push(`/profile/${profile.username}`)}
                    style={styles.railCard}
                  />
                ))}
              </ScrollView>
            </View>
          ) : null}

          {categoryPartners.length > 0 ? (
            <View style={styles.subSection}>
              <Text style={[styles.subSectionTitle, { color: colors.textSecondary }]}>
                Brands & businesses
              </Text>
              <ScrollView
                horizontal
                showsHorizontalScrollIndicator={false}
                style={styles.rail}
                contentContainerStyle={styles.railContent}
              >
                {categoryPartners.map((partner) => (
                  <BrandCard
                    key={partner.id}
                    partner={partner}
                    onPress={() => router.push(`/partner/${partner.id}`)}
                    style={styles.railCard}
                  />
                ))}
              </ScrollView>
            </View>
          ) : null}
        </View>

        <View style={styles.section}>
          <SectionHeading
            title="Product & place picks"
            helper={`Featured products, stays and experiences in ${categoryMeta.label}.`}
          />
          {categoryProducts.length === 0 ? (
            <EmptyState title="No picks yet in this category" />
          ) : (
            <View style={styles.stack}>
              {categoryProducts.map((product) => (
                <ProductBadge
                  key={product.id}
                  product={product}
                  saved={isItemSaved(product.id)}
                  onPressSave={() => setSaveTarget({ id: product.id, title: product.title })}
                  onPress={() => router.push(`/product/${product.id}`)}
                />
              ))}
            </View>
          )}
        </View>

        <View style={styles.section}>
          <SectionHeading
            title={`Discoveries in ${categoryMeta.label}`}
            helper="Community posts, guides and reviews from this category."
          />
          {categoryPosts.length === 0 ? (
            <EmptyState title="No discoveries yet in this category" />
          ) : (
            <View style={styles.stack}>
              {categoryPosts.map((post) => {
                const author = getAuthor(post.authorId);
                const product = getProduct(post.productId);
                return (
                  <PostCard
                    key={post.id}
                    post={post}
                    isShared={sharedPostId === post.id}
                    onPressPost={() => router.push(`/post/${post.id}`)}
                    onPressAuthor={
                      author ? () => router.push(`/profile/${author.username}`) : undefined
                    }
                    onPressProduct={
                      product ? () => router.push(`/product/${product.id}`) : undefined
                    }
                    onPressSave={() => setSaveTarget({ id: post.id, title: post.title })}
                    onPressShare={() => {
                      setSharedPostId(post.id);
                      setTimeout(() => setSharedPostId(null), 1600);
                    }}
                  />
                );
              })}
            </View>
          )}
        </View>

        <View style={styles.section}>
          <SectionHeading
            title="Browse another category"
            helper="All five main KURIVA categories."
          />
          <View style={styles.otherCategoryWrap}>
            {CATEGORIES.filter((category) => category.slug !== categoryMeta.slug).map(
              (category) => (
                <Pressable
                  key={category.slug}
                  onPress={() => router.push(`/category/${category.slug}`)}
                  accessibilityRole="button"
                  accessibilityLabel={`Explore ${category.label}`}
                  style={({ pressed }) => [
                    styles.otherCategoryChip,
                    {
                      backgroundColor: colors.bgSurface,
                      borderColor: colors.borderSubtle,
                      opacity: pressed ? 0.86 : 1,
                    },
                  ]}
                >
                  <Text style={[styles.otherCategoryText, { color: colors.textPrimary }]}>
                    {category.emoji} {category.label}
                  </Text>
                </Pressable>
              ),
            )}
          </View>
        </View>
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
  backPill: {
    alignSelf: 'flex-start',
    borderWidth: 1,
    borderRadius: RADII.pill,
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.xs + 3,
  },
  backPillText: {
    fontSize: 12,
    fontWeight: '700',
  },
  heroCard: {
    borderRadius: RADII.lg,
    borderWidth: 1,
    padding: SPACING.md,
    gap: SPACING.sm + 2,
  },
  heroTop: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.sm + 4,
  },
  heroEmojiWrap: {
    width: 52,
    height: 52,
    borderRadius: RADII.lg,
    alignItems: 'center',
    justifyContent: 'center',
  },
  heroEmoji: {
    fontSize: 26,
  },
  heroTitleWrap: {
    flex: 1,
    gap: 2,
  },
  kicker: {
    fontSize: 10,
    fontWeight: '700',
    letterSpacing: 0.7,
  },
  title: {
    fontSize: 24,
    fontWeight: '700',
  },
  desc: {
    fontSize: 14,
    lineHeight: 20,
  },
  heroMeta: {
    fontSize: 12,
    fontWeight: '700',
  },
  subtopicSection: {
    gap: 6,
  },
  subtopicLabel: {
    fontSize: 10,
    fontWeight: '700',
    letterSpacing: 0.6,
  },
  subtopicWrap: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 6,
  },
  subtopicChip: {
    paddingHorizontal: SPACING.sm + 2,
    paddingVertical: 5,
    borderRadius: RADII.pill,
  },
  subtopicText: {
    fontSize: 11,
    fontWeight: '600',
  },
  section: {
    gap: SPACING.sm + 2,
  },
  subSection: {
    gap: SPACING.xs + 2,
  },
  subSectionTitle: {
    fontSize: 12,
    fontWeight: '700',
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
  stack: {
    gap: SPACING.sm + 2,
  },
  emptyNote: {
    fontSize: 13,
  },
  otherCategoryWrap: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: SPACING.sm,
  },
  otherCategoryChip: {
    borderWidth: 1,
    borderRadius: RADII.pill,
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.sm,
  },
  otherCategoryText: {
    fontSize: 12,
    fontWeight: '600',
  },
});
