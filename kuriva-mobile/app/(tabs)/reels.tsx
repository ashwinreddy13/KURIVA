import { useLocalSearchParams, useRouter } from 'expo-router';
import React, { useEffect, useRef, useState } from 'react';
import { FlatList, Pressable, StyleSheet, Text, View, type LayoutChangeEvent } from 'react-native';

import { SaveCollectionModal } from '@/components/common/SaveCollectionModal';
import { ReelCommentsModal } from '@/components/feed/ReelCommentsModal';
import { ProductBadge } from '@/components/product/ProductBadge';
import { RADII, SPACING } from '@/constants/theme';
import { usePrototype } from '@/context/PrototypeContext';
import { useTheme } from '@/hooks/useTheme';
import type { ReelItem } from '@/types/domain';

export default function ReelsScreen() {
  const router = useRouter();
  const { reelId } = useLocalSearchParams<{ reelId?: string }>();
  const { colors } = useTheme();
  const {
    reels,
    likedReelIds,
    toggleReelLike,
    addCommentToReel,
    getAuthor,
    getProduct,
    isItemSaved,
  } = usePrototype();

  const listRef = useRef<FlatList<ReelItem>>(null);
  const [viewportHeight, setViewportHeight] = useState(640);
  const [saveTarget, setSaveTarget] = useState<{ id: string; title: string } | null>(null);
  const [commentReelId, setCommentReelId] = useState<string | null>(null);
  const [sharedReelId, setSharedReelId] = useState<string | null>(null);

  const handleLayout = (event: LayoutChangeEvent) => {
    const { height } = event.nativeEvent.layout;
    if (height > 0 && Math.abs(height - viewportHeight) > 2) {
      setViewportHeight(height);
    }
  };

  const activeCommentReel = reels.find((r) => r.id === commentReelId) ?? null;

  useEffect(() => {
    if (!reelId) return;
    const index = reels.findIndex((reel) => reel.id === reelId);
    if (index < 0) return;
    const timer = setTimeout(() => {
      listRef.current?.scrollToIndex({ index, animated: false });
    }, 80);
    return () => clearTimeout(timer);
  }, [reelId, reels, viewportHeight]);

  const renderReel = ({ item: reel }: { item: ReelItem }) => {
    const author = getAuthor(reel.authorId);
    const product = getProduct(reel.productId);
    const liked = likedReelIds.includes(reel.id);
    const saved = isItemSaved(reel.id);

    return (
      <View
        style={[styles.reelPage, { height: viewportHeight, backgroundColor: reel.backdropHex }]}
      >
        {/* Top bar: clear route back to Home + Suggested + Category */}
        <View style={styles.topBar}>
          <Pressable
            onPress={() => router.navigate('/(tabs)')}
            accessibilityRole="button"
            accessibilityLabel="Back to Home"
            style={styles.homeBackBtn}
          >
            <Text style={styles.homeBackText}>← Home</Text>
          </Pressable>

          <View style={styles.topBadges}>
            {reel.isSuggested ? (
              <View style={[styles.suggestedBadge, { backgroundColor: colors.brandCoral }]}>
                <Text style={styles.suggestedText}>Suggested for you</Text>
              </View>
            ) : null}
            <View style={styles.catBadge}>
              <Text style={styles.catText}>{reel.category}</Text>
            </View>
          </View>
        </View>

        {/* Center vertical discovery visual */}
        <View style={styles.centerVisual}>
          <Text style={styles.reelEmoji}>{reel.heroEmoji}</Text>
          <Text style={styles.durationPill}>▶ {reel.durationLabel} · Demo Discovery Reel</Text>
          {reel.locationLabel ? (
            <Text style={styles.locationLabel}>{reel.locationLabel}</Text>
          ) : null}
        </View>

        {/* Bottom info + right action rail + linked product/place */}
        <View style={styles.bottomArea}>
          <View style={styles.bottomRow}>
            <View style={styles.metaCol}>
              <Pressable
                onPress={() => author && router.push(`/profile/${author.username}`)}
                style={styles.authorRow}
              >
                <View
                  style={[
                    styles.avatar,
                    { backgroundColor: author?.avatarBg ?? colors.brandIndigo },
                  ]}
                >
                  <Text style={styles.avatarText}>{author?.avatarInitials ?? 'KV'}</Text>
                </View>
                <View>
                  <Text style={styles.authorName}>
                    {author?.displayName ?? 'Creator'}
                    {author?.isVerifiedCreator ? ' ✓' : ''}
                  </Text>
                  <Text style={styles.authorRole}>
                    @{author?.username ?? 'creator'} · {author?.roleLabel ?? 'Discovery'}
                  </Text>
                </View>
              </Pressable>

              <Text style={styles.reelTitle}>{reel.title}</Text>
              <Text style={styles.reelCaption}>{reel.caption}</Text>
            </View>

            <View style={styles.rail}>
              <Pressable onPress={() => toggleReelLike(reel.id)} style={styles.railBtn}>
                <Text style={[styles.railIcon, liked ? { color: '#FF6B4A' } : null]}>
                  {liked ? '♥' : '♡'}
                </Text>
                <Text style={styles.railCount}>{reel.likesCount}</Text>
              </Pressable>

              <Pressable onPress={() => setCommentReelId(reel.id)} style={styles.railBtn}>
                <Text style={styles.railIcon}>💬</Text>
                <Text style={styles.railCount}>{reel.comments.length}</Text>
              </Pressable>

              <Pressable
                onPress={() => setSaveTarget({ id: reel.id, title: reel.title })}
                style={styles.railBtn}
                accessibilityRole="button"
                accessibilityLabel={saved ? `Manage collections for ${reel.title}` : `Save ${reel.title}`}
              >
                <Text style={[styles.railIcon, saved ? { color: '#A69FFF' } : null]}>
                  {saved ? '★' : '☆'}
                </Text>
                <Text style={styles.railCount}>{saved ? 'Saved' : 'Save'}</Text>
              </Pressable>

              <Pressable
                onPress={() => {
                  setSharedReelId(reel.id);
                  setTimeout(() => setSharedReelId(null), 1600);
                }}
                style={styles.railBtn}
              >
                <Text style={styles.railIcon}>↗</Text>
                <Text style={styles.railCount}>
                  {sharedReelId === reel.id ? 'Copied' : 'Share'}
                </Text>
              </Pressable>
            </View>
          </View>

          {product ? (
            <ProductBadge product={product} onPress={() => router.push(`/product/${product.id}`)} />
          ) : null}
        </View>
      </View>
    );
  };

  return (
    <View style={styles.screen} onLayout={handleLayout}>
      <FlatList
        ref={listRef}
        data={reels}
        keyExtractor={(item) => item.id}
        renderItem={renderReel}
        pagingEnabled
        snapToAlignment="start"
        decelerationRate="fast"
        showsVerticalScrollIndicator={false}
        getItemLayout={(_data, index) => ({
          length: viewportHeight,
          offset: viewportHeight * index,
          index,
        })}
      />

      <SaveCollectionModal
        visible={saveTarget !== null}
        itemId={saveTarget?.id ?? null}
        itemTitle={saveTarget?.title}
        onClose={() => setSaveTarget(null)}
      />

      <ReelCommentsModal
        visible={activeCommentReel !== null}
        reelTitle={activeCommentReel?.title ?? ''}
        comments={activeCommentReel?.comments ?? []}
        onClose={() => setCommentReelId(null)}
        onAddComment={(text) => {
          if (activeCommentReel) {
            addCommentToReel(activeCommentReel.id, text);
          }
        }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: '#14122B',
  },
  reelPage: {
    paddingTop: SPACING.xl + 12,
    paddingHorizontal: SPACING.md,
    paddingBottom: SPACING.md,
    justifyContent: 'space-between',
  },
  topBar: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: SPACING.sm,
  },
  homeBackBtn: {
    backgroundColor: 'rgba(20, 18, 43, 0.55)',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.22)',
    paddingHorizontal: SPACING.sm + 4,
    paddingVertical: SPACING.xs + 2,
    borderRadius: RADII.pill,
  },
  homeBackText: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: '700',
  },
  topBadges: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  suggestedBadge: {
    paddingHorizontal: SPACING.sm + 2,
    paddingVertical: SPACING.xs,
    borderRadius: RADII.pill,
  },
  suggestedText: {
    color: '#FFFFFF',
    fontSize: 11,
    fontWeight: '700',
  },
  catBadge: {
    backgroundColor: 'rgba(255,255,255,0.18)',
    paddingHorizontal: SPACING.sm + 4,
    paddingVertical: SPACING.xs,
    borderRadius: RADII.pill,
  },
  catText: {
    color: '#FFFFFF',
    fontSize: 11,
    fontWeight: '700',
    textTransform: 'capitalize',
  },
  centerVisual: {
    alignItems: 'center',
    justifyContent: 'center',
    gap: SPACING.xs + 2,
  },
  reelEmoji: {
    fontSize: 72,
  },
  durationPill: {
    color: '#FFFFFF',
    backgroundColor: 'rgba(0,0,0,0.35)',
    paddingHorizontal: SPACING.sm + 4,
    paddingVertical: SPACING.xs,
    borderRadius: RADII.pill,
    fontSize: 12,
    fontWeight: '600',
    overflow: 'hidden',
  },
  locationLabel: {
    color: 'rgba(248,248,252,0.85)',
    fontSize: 12,
    fontWeight: '600',
  },
  bottomArea: {
    gap: SPACING.sm + 2,
  },
  bottomRow: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    gap: SPACING.sm,
  },
  metaCol: {
    flex: 1,
    gap: 6,
  },
  authorRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.sm,
  },
  avatar: {
    width: 34,
    height: 34,
    borderRadius: RADII.pill,
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarText: { color: '#FFFFFF', fontSize: 12, fontWeight: '700' },
  authorName: { color: '#FFFFFF', fontSize: 14, fontWeight: '700' },
  authorRole: { color: 'rgba(248,248,252,0.75)', fontSize: 11 },
  reelTitle: { color: '#FFFFFF', fontSize: 18, fontWeight: '700', lineHeight: 23 },
  reelCaption: { color: 'rgba(248,248,252,0.88)', fontSize: 13, lineHeight: 19 },
  rail: {
    alignItems: 'center',
    gap: SPACING.sm + 4,
  },
  railBtn: {
    alignItems: 'center',
    gap: 2,
  },
  railIcon: {
    color: '#FFFFFF',
    fontSize: 22,
    fontWeight: '700',
  },
  railCount: {
    color: '#FFFFFF',
    fontSize: 11,
    fontWeight: '600',
  },
});
