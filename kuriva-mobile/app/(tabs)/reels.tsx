import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';

import { SaveCollectionModal } from '@/components/common/SaveCollectionModal';
import { HeaderBar } from '@/components/navigation/HeaderBar';
import { ProductBadge } from '@/components/product/ProductBadge';
import { RADII, SPACING } from '@/constants/theme';
import { usePrototype } from '@/context/PrototypeContext';
import { useTheme } from '@/hooks/useTheme';

export default function ReelsScreen() {
  const router = useRouter();
  const { colors } = useTheme();
  const { reels, likedReelIds, toggleReelLike, getAuthor, getProduct, isItemSaved } =
    usePrototype();
  const [saveTarget, setSaveTarget] = useState<{ id: string; title: string } | null>(null);
  const [sharedReelId, setSharedReelId] = useState<string | null>(null);

  return (
    <View style={[styles.screen, { backgroundColor: colors.bgCanvas }]}>
      <HeaderBar title="Reels" subtitle="Short-form creator & place discoveries" />

      <ScrollView
        contentContainerStyle={styles.content}
        pagingEnabled={false}
        showsVerticalScrollIndicator={false}
      >
        {reels.map((reel) => {
          const author = getAuthor(reel.authorId);
          const product = getProduct(reel.productId);
          const liked = likedReelIds.includes(reel.id);
          const saved = product ? isItemSaved(product.id) : false;

          return (
            <View
              key={reel.id}
              style={[
                styles.reelCard,
                { backgroundColor: reel.backdropHex, borderColor: colors.borderSubtle },
              ]}
            >
              <View style={styles.reelTop}>
                <View style={styles.catBadge}>
                  <Text style={styles.catText}>{reel.category}</Text>
                </View>
                <View style={styles.durationBadge}>
                  <Text style={styles.durationText}>▶ {reel.durationLabel}</Text>
                </View>
              </View>

              <View style={styles.reelVisual}>
                <Text style={styles.reelEmoji}>{reel.heroEmoji}</Text>
                <Text style={styles.reelVisualHint}>
                  {reel.locationLabel ?? 'KURIVA Discovery Clip'}
                </Text>
              </View>

              <View style={styles.reelBottom}>
                <View style={styles.reelMetaCol}>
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
                    <Text style={styles.authorName}>
                      @{author?.username ?? 'creator'}
                      {author?.isVerifiedCreator ? ' ✓' : ''}
                    </Text>
                  </Pressable>

                  <Text style={styles.reelTitle}>{reel.title}</Text>
                  <Text style={styles.reelCaption} numberOfLines={2}>
                    {reel.caption}
                  </Text>
                </View>

                <View style={styles.rail}>
                  <Pressable onPress={() => toggleReelLike(reel.id)} style={styles.railBtn}>
                    <Text style={[styles.railIcon, liked ? { color: '#FF6B4A' } : null]}>
                      {liked ? '♥' : '♡'}
                    </Text>
                    <Text style={styles.railCount}>{reel.likesCount}</Text>
                  </Pressable>

                  {product ? (
                    <Pressable
                      onPress={() => setSaveTarget({ id: product.id, title: product.title })}
                      style={styles.railBtn}
                    >
                      <Text style={[styles.railIcon, saved ? { color: '#A69FFF' } : null]}>
                        {saved ? '★' : '☆'}
                      </Text>
                      <Text style={styles.railCount}>{saved ? 'Saved' : 'Save'}</Text>
                    </Pressable>
                  ) : null}

                  <Pressable
                    onPress={() => {
                      setSharedReelId(reel.id);
                      setTimeout(() => setSharedReelId(null), 1800);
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
                <ProductBadge
                  product={product}
                  onPress={() => router.push(`/product/${product.id}`)}
                />
              ) : null}
            </View>
          );
        })}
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
  screen: { flex: 1 },
  content: {
    padding: SPACING.md,
    gap: SPACING.md,
    paddingBottom: SPACING.xxl,
  },
  reelCard: {
    borderRadius: RADII.lg,
    borderWidth: 1,
    padding: SPACING.md,
    gap: SPACING.md,
    minHeight: 440,
    justifyContent: 'space-between',
  },
  reelTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  catBadge: {
    backgroundColor: 'rgba(255,255,255,0.16)',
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
  durationBadge: {
    backgroundColor: 'rgba(0,0,0,0.35)',
    paddingHorizontal: SPACING.sm + 2,
    paddingVertical: SPACING.xs,
    borderRadius: RADII.pill,
  },
  durationText: {
    color: '#FFFFFF',
    fontSize: 11,
    fontWeight: '700',
  },
  reelVisual: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: SPACING.xl,
    gap: SPACING.xs,
  },
  reelEmoji: { fontSize: 54 },
  reelVisualHint: {
    color: 'rgba(248,248,252,0.8)',
    fontSize: 12,
    fontWeight: '600',
  },
  reelBottom: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    gap: SPACING.sm,
  },
  reelMetaCol: {
    flex: 1,
    gap: 6,
  },
  authorRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.sm,
  },
  avatar: {
    width: 28,
    height: 28,
    borderRadius: RADII.pill,
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarText: { color: '#FFFFFF', fontSize: 11, fontWeight: '700' },
  authorName: { color: '#FFFFFF', fontSize: 13, fontWeight: '700' },
  reelTitle: { color: '#FFFFFF', fontSize: 17, fontWeight: '700', lineHeight: 22 },
  reelCaption: { color: 'rgba(248,248,252,0.85)', fontSize: 13, lineHeight: 18 },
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
