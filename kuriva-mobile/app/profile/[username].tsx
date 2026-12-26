import { useLocalSearchParams, useRouter } from 'expo-router';
import React from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';

import { EmptyState } from '@/components/common/StateView';
import { PostCard } from '@/components/feed/PostCard';
import { ProfileSummary } from '@/components/profile/ProfileSummary';
import { RADII, SPACING } from '@/constants/theme';
import { usePrototype } from '@/context/PrototypeContext';
import { useTheme } from '@/hooks/useTheme';

export default function PublicProfileScreen() {
  const { username } = useLocalSearchParams<{ username: string }>();
  const router = useRouter();
  const { colors } = useTheme();
  const { profiles, posts } = usePrototype();

  const profile = profiles.find((p) => p.username === username);

  if (!profile) {
    return (
      <View style={[styles.screen, { backgroundColor: colors.bgCanvas }]}>
        <EmptyState title="Creator not found" />
      </View>
    );
  }

  const creatorPosts = posts.filter((p) => p.authorId === profile.id);

  return (
    <ScrollView
      style={[styles.screen, { backgroundColor: colors.bgCanvas }]}
      contentContainerStyle={styles.content}
    >
      <View
        style={[
          styles.card,
          { backgroundColor: colors.bgSurface, borderColor: colors.borderSubtle },
        ]}
      >
        <ProfileSummary profile={profile} />
      </View>

      <Text style={[styles.sectionTitle, { color: colors.textPrimary }]}>
        Discoveries by {profile.displayName} ({creatorPosts.length})
      </Text>

      {creatorPosts.map((post) => (
        <PostCard
          key={post.id}
          post={post}
          onPressPost={() => router.push(`/post/${post.id}`)}
          onPressProduct={
            post.productId ? () => router.push(`/product/${post.productId}`) : undefined
          }
        />
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1 },
  content: { padding: SPACING.md, gap: SPACING.md, paddingBottom: SPACING.xxl },
  card: { borderRadius: RADII.lg, borderWidth: 1 },
  sectionTitle: { fontSize: 16, fontWeight: '700' },
});
