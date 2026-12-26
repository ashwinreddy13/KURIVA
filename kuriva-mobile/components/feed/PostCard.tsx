import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { ProductBadge } from '@/components/product/ProductBadge';
import { RADII, SPACING } from '@/constants/theme';
import { usePrototype } from '@/context/PrototypeContext';
import { useTheme } from '@/hooks/useTheme';
import type { Post } from '@/types/domain';

interface PostCardProps {
  post: Post;
  onPressPost: () => void;
  onPressAuthor?: () => void;
  onPressProduct?: () => void;
  onPressSave?: () => void;
}

export function PostCard({
  post,
  onPressPost,
  onPressAuthor,
  onPressProduct,
  onPressSave,
}: PostCardProps) {
  const { colors } = useTheme();
  const { getAuthor, getProduct, likedPostIds, toggleLike, isItemSaved } = usePrototype();

  const author = getAuthor(post.authorId);
  const product = getProduct(post.productId);
  const isLiked = likedPostIds.includes(post.id);
  const isSaved = product ? isItemSaved(product.id) : false;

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
      <View style={styles.header}>
        <Pressable onPress={onPressAuthor} style={styles.authorRow}>
          <View
            style={[styles.avatar, { backgroundColor: author?.avatarBg ?? colors.brandIndigo }]}
          >
            <Text style={styles.avatarText}>{author?.avatarInitials ?? 'KV'}</Text>
          </View>
          <View>
            <Text style={[styles.author, { color: colors.textPrimary }]}>
              {author?.displayName ?? 'KURIVA Creator'}
              {author?.isVerifiedCreator ? ' ✓' : ''}
            </Text>
            <Text style={[styles.meta, { color: colors.textTertiary }]}>
              {author?.roleLabel ?? 'Community'} · {post.createdAtLabel}
              {post.locationLabel ? ` · ${post.locationLabel}` : ''}
            </Text>
          </View>
        </Pressable>

        <View style={[styles.categoryPill, { backgroundColor: colors.bgMuted }]}>
          <Text style={[styles.categoryText, { color: colors.textIndigo }]}>{post.category}</Text>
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

        {product && onPressSave ? (
          <Pressable onPress={onPressSave} style={styles.actionBtn}>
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
    flexShrink: 1,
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
  actions: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.lg,
    paddingTop: SPACING.sm,
    borderTopWidth: StyleSheet.hairlineWidth,
  },
  actionBtn: {
    paddingVertical: SPACING.xs,
  },
  actionText: {
    fontSize: 13,
    fontWeight: '600',
  },
});
