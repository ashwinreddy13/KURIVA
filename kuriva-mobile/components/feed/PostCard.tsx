import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { ProductBadge } from '@/components/product/ProductBadge';
import { RADII, SPACING } from '@/constants/theme';
import { usePrototype } from '@/context/PrototypeContext';
import { useTheme } from '@/hooks/useTheme';
import type { Post } from '@/types/domain';

interface PostCardProps {
  post: Post;
  isShared?: boolean;
  onPressPost: () => void;
  onPressAuthor?: () => void;
  onPressProduct?: () => void;
  onPressSave?: () => void;
  onPressShare?: () => void;
  onPressOptions?: () => void;
}

export function PostCard({
  post,
  isShared = false,
  onPressPost,
  onPressAuthor,
  onPressProduct,
  onPressSave,
  onPressShare,
  onPressOptions,
}: PostCardProps) {
  const { colors } = useTheme();
  const { getAuthor, getProduct, likedPostIds, toggleLike, isItemSaved } = usePrototype();

  const author = getAuthor(post.authorId);
  const product = getProduct(post.productId);
  const isLiked = likedPostIds.includes(post.id);
  const isSaved = isItemSaved(post.id);

  const sourceLabel =
    post.feedSource === 'suggested'
      ? 'Suggested for you'
      : post.feedSource === 'trending'
        ? 'Trending discovery'
        : null;

  return (
    <View
      style={[
        styles.card,
        {
          backgroundColor: colors.bgSurface,
          borderColor: colors.borderSubtle,
        },
      ]}
    >
      {sourceLabel ? (
        <View style={styles.sourceRow}>
          <Text style={[styles.sourceText, { color: colors.textIndigo }]}>{sourceLabel}</Text>
          <View style={[styles.categoryPill, { backgroundColor: colors.bgMuted }]}>
            <Text style={[styles.categoryText, { color: colors.textIndigo }]}>{post.category}</Text>
          </View>
        </View>
      ) : null}

      <View style={styles.header}>
        <Pressable onPress={onPressAuthor} style={styles.authorRow}>
          <View
            style={[styles.avatar, { backgroundColor: author?.avatarBg ?? colors.brandIndigo }]}
          >
            <Text style={styles.avatarText}>{author?.avatarInitials ?? 'KV'}</Text>
          </View>
          <View style={styles.authorTextWrap}>
            <Text style={[styles.author, { color: colors.textPrimary }]} numberOfLines={1}>
              {author?.displayName ?? 'KURIVA Creator'}
              {author?.isVerifiedCreator ? ' ✓' : ''}
            </Text>
            <Text style={[styles.meta, { color: colors.textTertiary }]} numberOfLines={1}>
              {author?.roleLabel ?? 'Community'} · {post.createdAtLabel}
              {post.locationLabel ? ` · ${post.locationLabel}` : ''}
            </Text>
          </View>
        </Pressable>

        <View style={styles.headerRight}>
          {!sourceLabel ? (
            <View style={[styles.categoryPill, { backgroundColor: colors.bgMuted }]}>
              <Text style={[styles.categoryText, { color: colors.textIndigo }]}>
                {post.category}
              </Text>
            </View>
          ) : null}
          {onPressOptions ? (
            <Pressable
              onPress={onPressOptions}
              accessibilityRole="button"
              accessibilityLabel="Post options"
              style={styles.moreBtn}
            >
              <Text style={[styles.moreText, { color: colors.textSecondary }]}>•••</Text>
            </Pressable>
          ) : null}
        </View>
      </View>

      <Pressable onPress={onPressPost} style={styles.bodyPress}>
        <View style={[styles.heroBox, { backgroundColor: colors.bgMuted }]}>
          <Text style={styles.heroEmoji}>{post.heroEmoji}</Text>
          <Text style={[styles.heroKind, { color: colors.textSecondary }]}>
            {post.kind === 'editorial'
              ? 'Community Editorial'
              : post.kind === 'place'
                ? 'Curated Place / Stay'
                : post.kind === 'service'
                  ? 'Local Experience'
                  : 'Curated Product'}
          </Text>
        </View>

        <Text style={[styles.title, { color: colors.textPrimary }]}>{post.title}</Text>
        <Text style={[styles.caption, { color: colors.textSecondary }]} numberOfLines={3}>
          {post.caption}
        </Text>
        {post.partnerName || post.partnerDetail || post.partnerLink ? (
          <View
            style={[
              styles.partnerBox,
              { backgroundColor: colors.bgMuted, borderColor: colors.borderSubtle },
            ]}
          >
            {post.partnerName ? (
              <Text style={[styles.partnerTitle, { color: colors.textPrimary }]}>
                {post.partnerName}
              </Text>
            ) : null}
            {post.partnerDetail ? (
              <Text style={[styles.partnerMeta, { color: colors.textSecondary }]}>
                {post.partnerDetail}
              </Text>
            ) : null}
            {post.partnerLink ? (
              <Text style={[styles.partnerLink, { color: colors.textIndigo }]} numberOfLines={1}>
                ↗ Demo partner link: {post.partnerLink}
              </Text>
            ) : null}
          </View>
        ) : null}
      </Pressable>

      {product ? <ProductBadge product={product} onPress={onPressProduct} /> : null}

      <View style={[styles.actions, { borderTopColor: colors.borderSubtle }]}>
        <Pressable onPress={() => toggleLike(post.id)} style={styles.actionBtn}>
          <Text
            style={[
              styles.actionText,
              { color: isLiked ? colors.brandCoral : colors.textSecondary },
            ]}
          >
            {isLiked ? '♥' : '♡'} {post.likesCount}
          </Text>
        </Pressable>

        <Pressable onPress={onPressPost} style={styles.actionBtn}>
          <Text style={[styles.actionText, { color: colors.textSecondary }]}>
            💬 {post.comments.length}
          </Text>
        </Pressable>

        {onPressShare ? (
          <Pressable onPress={onPressShare} style={styles.actionBtn}>
            <Text
              style={[
                styles.actionText,
                { color: isShared ? colors.textSuccess : colors.textSecondary },
              ]}
            >
              {isShared ? '✓ Copied' : '↗ Share'}
            </Text>
          </Pressable>
        ) : null}

        {onPressSave ? (
          <Pressable
            onPress={onPressSave}
            accessibilityRole="button"
            accessibilityLabel={isSaved ? `Manage collections for ${post.title}` : `Save ${post.title}`}
            style={[styles.actionBtn, styles.saveBtn]}
          >
            <Text
              style={[
                styles.actionText,
                { color: isSaved ? colors.textIndigo : colors.textSecondary },
              ]}
            >
              {isSaved ? '★ Saved' : '☆ Save'}
            </Text>
          </Pressable>
        ) : null}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    borderRadius: RADII.lg,
    borderWidth: 1,
    padding: SPACING.md,
    gap: SPACING.sm + 2,
  },
  sourceRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  sourceText: {
    fontSize: 11,
    fontWeight: '700',
    letterSpacing: 0.3,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: SPACING.sm,
  },
  authorRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.sm,
    flex: 1,
  },
  authorTextWrap: {
    flex: 1,
  },
  headerRight: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.xs,
  },
  avatar: {
    width: 36,
    height: 36,
    borderRadius: RADII.pill,
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarText: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: '700',
  },
  author: {
    fontSize: 14,
    fontWeight: '700',
  },
  meta: {
    fontSize: 11,
  },
  categoryPill: {
    paddingHorizontal: SPACING.sm + 2,
    paddingVertical: SPACING.xs,
    borderRadius: RADII.pill,
  },
  categoryText: {
    fontSize: 11,
    fontWeight: '700',
    textTransform: 'capitalize',
  },
  moreBtn: {
    paddingHorizontal: SPACING.xs + 2,
    paddingVertical: SPACING.xs,
  },
  moreText: {
    fontSize: 12,
    fontWeight: '700',
    letterSpacing: 1,
  },
  bodyPress: {
    gap: SPACING.xs + 2,
  },
  heroBox: {
    borderRadius: RADII.md,
    paddingVertical: SPACING.lg,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 4,
  },
  heroEmoji: {
    fontSize: 32,
  },
  heroKind: {
    fontSize: 12,
    fontWeight: '600',
  },
  title: {
    fontSize: 17,
    fontWeight: '700',
    lineHeight: 22,
  },
  caption: {
    fontSize: 14,
    lineHeight: 20,
  },
  partnerBox: {
    borderWidth: 1,
    borderRadius: RADII.md,
    padding: SPACING.sm + 2,
    gap: 2,
    marginTop: SPACING.xs,
  },
  partnerTitle: { fontSize: 13, fontWeight: '700' },
  partnerMeta: { fontSize: 12 },
  partnerLink: { fontSize: 11, fontWeight: '700' },
  actions: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.md + 4,
    paddingTop: SPACING.sm,
    borderTopWidth: StyleSheet.hairlineWidth,
  },
  actionBtn: {
    paddingVertical: SPACING.xs,
  },
  saveBtn: {
    marginLeft: 'auto',
  },
  actionText: {
    fontSize: 13,
    fontWeight: '600',
  },
});
