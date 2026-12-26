import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { ProductBadge } from '@/components/product/ProductBadge';
import { RADII, SPACING } from '@/constants/theme';
import { useTheme } from '@/hooks/useTheme';
import type { Post } from '@/types/domain';

interface PostCardProps {
  post: Post;
  onPress?: () => void;
}

export function PostCard({ post, onPress }: PostCardProps) {
  const { colors } = useTheme();

  return (
    <Pressable
      onPress={onPress}
      style={[
        styles.card,
        {
          backgroundColor: colors.bgSurface,
          borderColor: colors.borderSubtle,
        },
      ]}
    >
      <View style={styles.header}>
        <Text style={[styles.author, { color: colors.textPrimary }]}>
          {post.author?.displayName ?? 'Creator'}
        </Text>
        <Text style={[styles.category, { color: colors.textIndigo }]}>{post.category}</Text>
      </View>
      <Text style={[styles.caption, { color: colors.textSecondary }]} numberOfLines={3}>
        {post.caption}
      </Text>
      {post.product ? <ProductBadge product={post.product} /> : null}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    borderRadius: RADII.lg,
    borderWidth: 1,
    padding: SPACING.md,
    gap: SPACING.sm,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  author: {
    fontSize: 15,
    fontWeight: '600',
  },
  category: {
    fontSize: 12,
    fontWeight: '600',
    textTransform: 'capitalize',
  },
  caption: {
    fontSize: 14,
    lineHeight: 20,
  },
});
