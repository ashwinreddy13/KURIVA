import { useLocalSearchParams, useRouter } from 'expo-router';
import React from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';

import { EmptyState } from '@/components/common/StateView';
import { PostCard } from '@/components/feed/PostCard';
import { ProductBadge } from '@/components/product/ProductBadge';
import { CATEGORIES } from '@/constants/categories';
import { SPACING } from '@/constants/theme';
import { usePrototype } from '@/context/PrototypeContext';
import { useTheme } from '@/hooks/useTheme';

export default function CategoryScreen() {
  const { slug } = useLocalSearchParams<{ slug: string }>();
  const router = useRouter();
  const { colors } = useTheme();
  const { posts, products, getAuthor } = usePrototype();

  const categoryMeta = CATEGORIES.find((c) => c.slug === slug);
  const categoryPosts = posts.filter((p) => p.category === slug);
  const categoryProducts = products.filter((p) => p.category === slug);

  return (
    <ScrollView
      style={[styles.screen, { backgroundColor: colors.bgCanvas }]}
      contentContainerStyle={styles.content}
    >
      <View style={styles.header}>
        <Text style={[styles.title, { color: colors.textPrimary }]}>
          {categoryMeta?.label ?? slug ?? 'Category'}
        </Text>
        {categoryMeta ? (
          <Text style={[styles.desc, { color: colors.textSecondary }]}>
            {categoryMeta.description}
          </Text>
        ) : null}
      </View>

      {categoryProducts.length > 0 ? (
        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: colors.textPrimary }]}>Featured Picks</Text>
          {categoryProducts.map((product) => (
            <ProductBadge
              key={product.id}
              product={product}
              onPress={() => router.push(`/product/${product.id}`)}
            />
          ))}
        </View>
      ) : null}

      <View style={styles.section}>
        <Text style={[styles.sectionTitle, { color: colors.textPrimary }]}>Community Posts</Text>
        {categoryPosts.length === 0 ? (
          <EmptyState title="No posts yet in this category" />
        ) : (
          categoryPosts.map((post) => {
            const author = getAuthor(post.authorId);
            return (
              <PostCard
                key={post.id}
                post={post}
                onPressPost={() => router.push(`/post/${post.id}`)}
                onPressAuthor={
                  author ? () => router.push(`/profile/${author.username}`) : undefined
                }
                onPressProduct={
                  post.productId ? () => router.push(`/product/${post.productId}`) : undefined
                }
              />
            );
          })
        )}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1 },
  content: { padding: SPACING.md, gap: SPACING.lg, paddingBottom: SPACING.xxl },
  header: { gap: SPACING.xs },
  title: { fontSize: 24, fontWeight: '700' },
  desc: { fontSize: 14, lineHeight: 20 },
  section: { gap: SPACING.sm + 4 },
  sectionTitle: { fontSize: 16, fontWeight: '700' },
});
