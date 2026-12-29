import { useRouter } from 'expo-router';
import React, { useMemo, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';

import { SaveCollectionModal } from '@/components/common/SaveCollectionModal';
import { EmptyState } from '@/components/common/StateView';
import { PostCard } from '@/components/feed/PostCard';
import { PostOptionsModal } from '@/components/feed/PostOptionsModal';
import { StoryRow } from '@/components/feed/StoryRow';
import { StoryViewerModal } from '@/components/feed/StoryViewerModal';
import { HeaderBar } from '@/components/navigation/HeaderBar';
import { CATEGORIES, type CategorySlug } from '@/constants/categories';
import { BRAND, RADII, SPACING } from '@/constants/theme';
import { usePrototype } from '@/context/PrototypeContext';
import { useTheme } from '@/hooks/useTheme';
import type { Post } from '@/types/domain';

export default function HomeScreen() {
  const router = useRouter();
  const { colors } = useTheme();
  const {
    posts,
    hiddenPostIds,
    hidePost,
    notInterestedPost,
    boostedCategory,
    seeMoreLikeThis,
    getAuthor,
    getProduct,
    unreadMessagesCount,
  } = usePrototype();

  const [activeCategory, setActiveCategory] = useState<'all' | CategorySlug>('all');
  const [saveTarget, setSaveTarget] = useState<{ id: string; title: string } | null>(null);
  const [optionsPost, setOptionsPost] = useState<Post | null>(null);
  const [storyIndex, setStoryIndex] = useState<number | null>(null);
  const [sharedPostId, setSharedPostId] = useState<string | null>(null);
  const [feedback, setFeedback] = useState<string | null>(null);

  const visiblePosts = useMemo(() => {
    const filtered = posts.filter(
      (p) =>
        !hiddenPostIds.includes(p.id) &&
        (activeCategory === 'all' || p.category === activeCategory),
    );
    if (!boostedCategory) return filtered;
    return [...filtered].sort((a, b) => {
      if (a.category === boostedCategory && b.category !== boostedCategory) return -1;
      if (b.category === boostedCategory && a.category !== boostedCategory) return 1;
      return 0;
    });
  }, [posts, hiddenPostIds, activeCategory, boostedCategory]);

  const showToast = (msg: string) => {
    setFeedback(msg);
    setTimeout(() => setFeedback(null), 2400);
  };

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

      <ScrollView contentContainerStyle={styles.feedContent}>
        <StoryRow onSelectStory={(idx) => setStoryIndex(idx)} />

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

        {boostedCategory ? (
          <View style={[styles.boostBanner, { backgroundColor: colors.bgIndigoSoft }]}>
            <Text style={[styles.boostText, { color: colors.textIndigo }]}>
              Showing more {boostedCategory} discoveries first
            </Text>
            <Pressable onPress={() => seeMoreLikeThis(null)}>
              <Text style={[styles.boostClear, { color: colors.textIndigo }]}>Reset</Text>
            </Pressable>
          </View>
        ) : null}

        {feedback ? (
          <View style={[styles.toastBanner, { backgroundColor: colors.brandNavy }]}>
            <Text style={styles.toastText}>{feedback}</Text>
          </View>
        ) : null}

        <View style={styles.cardsWrap}>
          {visiblePosts.length === 0 ? (
            <EmptyState
              title="No discoveries to show"
              description="Reset category filters to browse all curated posts."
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
                  isShared={sharedPostId === post.id}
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
                  onPressShare={() => {
                    setSharedPostId(post.id);
                    showToast('Demo discovery link copied');
                    setTimeout(() => setSharedPostId(null), 1600);
                  }}
                  onPressOptions={() => setOptionsPost(post)}
                />
              );
            })
          )}
        </View>
      </ScrollView>

      <SaveCollectionModal
        visible={saveTarget !== null}
        itemId={saveTarget?.id ?? null}
        itemTitle={saveTarget?.title}
        onClose={() => setSaveTarget(null)}
      />

      <PostOptionsModal
        visible={optionsPost !== null}
        post={optionsPost}
        onClose={() => setOptionsPost(null)}
        onSeeMoreLikeThis={(post) => {
          seeMoreLikeThis(post.category);
          showToast(`Prioritizing ${post.category} discoveries`);
        }}
        onNotInterested={(post) => {
          notInterestedPost(post.id, post.category);
          showToast('Got it — showing fewer like this');
        }}
        onHide={(post) => {
          hidePost(post.id);
          showToast('Post hidden from your Home feed');
        }}
        onShare={(post) => {
          setSharedPostId(post.id);
          showToast('Demo discovery link copied');
          setTimeout(() => setSharedPostId(null), 1600);
        }}
      />

      <StoryViewerModal
        key={storyIndex ?? 'closed'}
        visible={storyIndex !== null}
        initialAccountIndex={storyIndex ?? 0}
        onClose={() => setStoryIndex(null)}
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
    paddingBottom: SPACING.xxl,
  },
  cardsWrap: {
    padding: SPACING.md,
    gap: SPACING.md,
  },
  boostBanner: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginHorizontal: SPACING.md,
    marginTop: SPACING.sm,
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.sm,
    borderRadius: RADII.md,
  },
  boostText: {
    fontSize: 12,
    fontWeight: '700',
    textTransform: 'capitalize',
  },
  boostClear: {
    fontSize: 12,
    fontWeight: '700',
    textDecorationLine: 'underline',
  },
  toastBanner: {
    marginHorizontal: SPACING.md,
    marginTop: SPACING.sm,
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.sm,
    borderRadius: RADII.md,
  },
  toastText: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: '600',
    textAlign: 'center',
  },
});
