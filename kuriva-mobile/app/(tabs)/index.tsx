import { useRouter } from 'expo-router';
import React, { useMemo, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';

import { SaveCollectionModal } from '@/components/common/SaveCollectionModal';
import { EmptyState } from '@/components/common/StateView';
import { PostCard } from '@/components/feed/PostCard';
import { HeaderBar } from '@/components/navigation/HeaderBar';
import { CATEGORIES, type CategorySlug } from '@/constants/categories';
import { BRAND, RADII, SPACING } from '@/constants/theme';
import { usePrototype } from '@/context/PrototypeContext';
import { useTheme } from '@/hooks/useTheme';

export default function FeedScreen() {
  const router = useRouter();
  const { colors } = useTheme();
  const { posts, getAuthor, getProduct, unreadMessagesCount } = usePrototype();
  const [activeCategory, setActiveCategory] = useState<'all' | CategorySlug>('all');
  const [saveTarget, setSaveTarget] = useState<{ id: string; title: string } | null>(null);

  const visiblePosts = useMemo(() => {
    if (activeCategory === 'all') return posts;
    return posts.filter((p) => p.category === activeCategory);
  }, [posts, activeCategory]);

  return (
    <View style={[styles.screen, { backgroundColor: colors.bgCanvas }]}>
      <HeaderBar
        showLogo
        subtitle={BRAND.tagline}
        rightActions={
          <View style={styles.headerActions}>
            <Pressable
              onPress={() => router.push('/create')}
              accessibilityRole="button"
              accessibilityLabel="Create discovery"
              style={[styles.iconAction, { backgroundColor: colors.brandIndigo }]}
            >
              <Text style={styles.createPlus}>＋</Text>
            </Pressable>
            <Pressable
              onPress={() => router.push('/messages')}
              accessibilityRole="button"
              accessibilityLabel="Open messages"
              style={[
                styles.iconAction,
                {
                  backgroundColor: colors.bgMuted,
                  borderColor: colors.borderSubtle,
                  borderWidth: 1,
                },
              ]}
            >
              <Text style={[styles.msgIcon, { color: colors.textPrimary }]}>✉</Text>
              {unreadMessagesCount > 0 ? (
                <View style={[styles.badgeDot, { backgroundColor: colors.brandCoral }]} />
              ) : null}
            </Pressable>
          </View>
        }
      />

      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        style={[
          styles.filterBar,
          { backgroundColor: colors.bgSurface, borderBottomColor: colors.borderSubtle },
        ]}
        contentContainerStyle={styles.filterContent}
      >
        <Pressable
          onPress={() => setActiveCategory('all')}
          style={[
            styles.pill,
            {
              backgroundColor: activeCategory === 'all' ? colors.brandIndigo : colors.bgMuted,
            },
          ]}
        >
          <Text
            style={[
              styles.pillText,
              { color: activeCategory === 'all' ? colors.textOnPrimary : colors.textSecondary },
            ]}
          >
            All
          </Text>
        </Pressable>
        {CATEGORIES.map((cat) => {
          const active = activeCategory === cat.slug;
          return (
            <Pressable
              key={cat.slug}
              onPress={() => setActiveCategory(cat.slug)}
              style={[
                styles.pill,
                { backgroundColor: active ? colors.brandIndigo : colors.bgMuted },
              ]}
            >
              <Text
                style={[
                  styles.pillText,
                  { color: active ? colors.textOnPrimary : colors.textSecondary },
                ]}
              >
                {cat.label}
              </Text>
            </Pressable>
          );
        })}
      </ScrollView>

      <ScrollView contentContainerStyle={styles.feedContent}>
        {visiblePosts.length === 0 ? (
          <EmptyState
            title="No posts in this category yet"
            description="Switch back to All or create a new discovery."
            actionLabel="Show All"
            onAction={() => setActiveCategory('all')}
          />
        ) : (
          visiblePosts.map((post) => {
            const author = getAuthor(post.authorId);
            const product = getProduct(post.productId);
            return (
              <PostCard
                key={post.id}
                post={post}
                onPressPost={() => router.push(`/post/${post.id}`)}
                onPressAuthor={
                  author ? () => router.push(`/profile/${author.username}`) : undefined
                }
                onPressProduct={product ? () => router.push(`/product/${product.id}`) : undefined}
                onPressSave={
                  product
                    ? () => setSaveTarget({ id: product.id, title: product.title })
                    : undefined
                }
              />
            );
          })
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
  headerActions: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.sm,
  },
  iconAction: {
    width: 34,
    height: 34,
    borderRadius: RADII.pill,
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
  },
  createPlus: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: '700',
    lineHeight: 20,
  },
  msgIcon: {
    fontSize: 15,
    fontWeight: '700',
  },
  badgeDot: {
    position: 'absolute',
    top: 4,
    right: 4,
    width: 8,
    height: 8,
    borderRadius: RADII.pill,
  },
  filterBar: {
    maxHeight: 52,
    borderBottomWidth: StyleSheet.hairlineWidth,
  },
  filterContent: {
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.sm,
    gap: SPACING.sm,
    alignItems: 'center',
  },
  pill: {
    paddingHorizontal: SPACING.sm + 6,
    paddingVertical: SPACING.xs + 2,
    borderRadius: RADII.pill,
  },
  pillText: {
    fontSize: 13,
    fontWeight: '600',
  },
  feedContent: {
    padding: SPACING.md,
    gap: SPACING.md,
    paddingBottom: SPACING.xxl,
  },
});
