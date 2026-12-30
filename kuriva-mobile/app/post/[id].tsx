import { useLocalSearchParams, useRouter } from 'expo-router';
import React, { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';

import { SaveCollectionModal } from '@/components/common/SaveCollectionModal';
import { EmptyState } from '@/components/common/StateView';
import { AffiliateDisclosureBanner } from '@/components/product/AffiliateDisclosureBanner';
import { ProductBadge } from '@/components/product/ProductBadge';
import { RADII, SPACING } from '@/constants/theme';
import { usePrototype } from '@/context/PrototypeContext';
import { useTheme } from '@/hooks/useTheme';

export default function PostDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const { colors } = useTheme();
  const { posts, getAuthor, getProduct, likedPostIds, toggleLike, isItemSaved } =
    usePrototype();
  const [saveTarget, setSaveTarget] = useState<{ id: string; title: string } | null>(null);

  const post = posts.find((p) => p.id === id);
  if (!post) {
    return (
      <View style={[styles.screen, { backgroundColor: colors.bgCanvas }]}>
        <EmptyState title="Discovery not found" description="It may have been removed." />
      </View>
    );
  }

  const author = getAuthor(post.authorId);
  const product = getProduct(post.productId);
  const isLiked = likedPostIds.includes(post.id);
  const isPostSaved = isItemSaved(post.id);

  return (
    <View style={[styles.screen, { backgroundColor: colors.bgCanvas }]}>
      <ScrollView contentContainerStyle={styles.content}>
        <Pressable
          onPress={() => author && router.push(`/profile/${author.username}`)}
          style={styles.authorRow}
        >
          <View
            style={[styles.avatar, { backgroundColor: author?.avatarBg ?? colors.brandIndigo }]}
          >
            <Text style={styles.avatarText}>{author?.avatarInitials ?? 'KV'}</Text>
          </View>
          <View>
            <Text style={[styles.authorName, { color: colors.textPrimary }]}>
              {author?.displayName ?? 'Creator'}
            </Text>
            <Text style={[styles.authorMeta, { color: colors.textSecondary }]}>
              @{author?.username ?? 'creator'} · {post.createdAtLabel}
            </Text>
          </View>
        </Pressable>

        <View style={[styles.hero, { backgroundColor: colors.bgMuted }]}>
          <Text style={styles.emoji}>{post.heroEmoji}</Text>
          <Text style={[styles.heroLabel, { color: colors.textSecondary }]}>
            {post.category.toUpperCase()}
            {post.locationLabel ? ` · ${post.locationLabel}` : ''}
          </Text>
        </View>

        <Text style={[styles.title, { color: colors.textPrimary }]}>{post.title}</Text>
        <Text style={[styles.caption, { color: colors.textSecondary }]}>{post.caption}</Text>

        {post.partnerName || post.partnerDetail || post.partnerLink ? (
          <View
            style={[
              styles.partnerBox,
              { backgroundColor: colors.bgSurface, borderColor: colors.borderSubtle },
            ]}
          >
            <Text style={[styles.partnerKicker, { color: colors.textIndigo }]}>
              PRODUCT / PLACE INFO · DEMO
            </Text>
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
              <Text style={[styles.partnerLink, { color: colors.textIndigo }]}>
                ↗ External partner link (demo): {post.partnerLink}
              </Text>
            ) : null}
          </View>
        ) : null}

        <View style={styles.actionsRow}>
          <Pressable
            onPress={() => toggleLike(post.id)}
            style={[
              styles.actionChip,
              { backgroundColor: colors.bgSurface, borderColor: colors.borderSubtle },
            ]}
          >
            <Text
              style={[
                styles.actionText,
                { color: isLiked ? colors.brandCoral : colors.textPrimary },
              ]}
            >
              {isLiked ? '♥ Liked' : '♡ Like'} ({post.likesCount})
            </Text>
          </Pressable>

          <Pressable
            onPress={() => setSaveTarget({ id: post.id, title: post.title })}
            style={[
              styles.actionChip,
              { backgroundColor: colors.bgSurface, borderColor: colors.borderSubtle },
            ]}
          >
            <Text style={[styles.actionText, { color: colors.textIndigo }]}>
              {isPostSaved ? '★ Saved in Collections' : '☆ Save to Collections'}
            </Text>
          </Pressable>
        </View>

        {product ? (
          <View style={styles.productBlock}>
            <AffiliateDisclosureBanner text={product.disclosureText} compact />
            <ProductBadge
              product={product}
              saved={isItemSaved(product.id)}
              onPressSave={() => setSaveTarget({ id: product.id, title: product.title })}
              onPress={() => router.push(`/product/${product.id}`)}
            />
          </View>
        ) : null}

        <View style={styles.commentsSection}>
          <Text style={[styles.sectionTitle, { color: colors.textPrimary }]}>
            Community notes ({post.comments.length})
          </Text>
          {post.comments.length === 0 ? (
            <Text style={[styles.emptyComments, { color: colors.textTertiary }]}>
              No comments yet in this prototype preview.
            </Text>
          ) : (
            post.comments.map((c) => (
              <View
                key={c.id}
                style={[
                  styles.commentCard,
                  { backgroundColor: colors.bgSurface, borderColor: colors.borderSubtle },
                ]}
              >
                <Text style={[styles.commentAuthor, { color: colors.textPrimary }]}>
                  {c.authorName} · {c.timeAgo}
                </Text>
                <Text style={[styles.commentBody, { color: colors.textSecondary }]}>{c.text}</Text>
              </View>
            ))
          )}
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
  screen: { flex: 1 },
  content: { padding: SPACING.md, gap: SPACING.md, paddingBottom: SPACING.xxl },
  authorRow: { flexDirection: 'row', alignItems: 'center', gap: SPACING.sm + 2 },
  avatar: {
    width: 40,
    height: 40,
    borderRadius: RADII.pill,
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarText: { color: '#FFFFFF', fontWeight: '700', fontSize: 13 },
  authorName: { fontSize: 15, fontWeight: '700' },
  authorMeta: { fontSize: 12 },
  hero: {
    borderRadius: RADII.lg,
    paddingVertical: SPACING.xl,
    alignItems: 'center',
    gap: SPACING.xs,
  },
  emoji: { fontSize: 44 },
  heroLabel: { fontSize: 11, fontWeight: '700', letterSpacing: 0.7 },
  title: { fontSize: 22, fontWeight: '700', lineHeight: 28 },
  caption: { fontSize: 15, lineHeight: 22 },
  partnerBox: {
    borderWidth: 1,
    borderRadius: RADII.md,
    padding: SPACING.sm + 4,
    gap: 3,
  },
  partnerKicker: { fontSize: 10, fontWeight: '700', letterSpacing: 0.6 },
  partnerTitle: { fontSize: 15, fontWeight: '700' },
  partnerMeta: { fontSize: 13 },
  partnerLink: { fontSize: 12, fontWeight: '600' },
  actionsRow: { flexDirection: 'row', gap: SPACING.sm },
  actionChip: {
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.sm,
    borderRadius: RADII.pill,
    borderWidth: 1,
  },
  actionText: { fontSize: 13, fontWeight: '600' },
  productBlock: { gap: SPACING.sm },
  commentsSection: { gap: SPACING.sm, marginTop: SPACING.xs },
  sectionTitle: { fontSize: 16, fontWeight: '700' },
  emptyComments: { fontSize: 13 },
  commentCard: {
    padding: SPACING.sm + 4,
    borderRadius: RADII.md,
    borderWidth: 1,
    gap: 4,
  },
  commentAuthor: { fontSize: 13, fontWeight: '700' },
  commentBody: { fontSize: 13, lineHeight: 19 },
});
