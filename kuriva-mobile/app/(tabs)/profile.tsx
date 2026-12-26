import { useRouter } from 'expo-router';
import React from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';

import { Button } from '@/components/common/Button';
import { PostCard } from '@/components/feed/PostCard';
import { HeaderBar } from '@/components/navigation/HeaderBar';
import { ProfileSummary } from '@/components/profile/ProfileSummary';
import { RADII, SPACING } from '@/constants/theme';
import { usePrototype } from '@/context/PrototypeContext';
import { useTheme } from '@/hooks/useTheme';

export default function ProfileScreen() {
  const router = useRouter();
  const { colors, isDark, toggleTheme } = useTheme();
  const { profiles, posts, collections, resetOnboarding } = usePrototype();

  const currentProfile = profiles[0];
  const myPosts = posts.filter((p) => p.authorId === currentProfile?.id);

  if (!currentProfile) return null;

  return (
    <View style={[styles.screen, { backgroundColor: colors.bgCanvas }]}>
      <HeaderBar title="Profile" subtitle="Local Prototype 1 Account" />

      <ScrollView contentContainerStyle={styles.content}>
        <View
          style={[
            styles.card,
            { backgroundColor: colors.bgSurface, borderColor: colors.borderSubtle },
          ]}
        >
          <ProfileSummary profile={currentProfile} />
          <View style={styles.statsRow}>
            <View style={styles.stat}>
              <Text style={[styles.statNum, { color: colors.textPrimary }]}>{myPosts.length}</Text>
              <Text style={[styles.statLabel, { color: colors.textSecondary }]}>Discoveries</Text>
            </View>
            <View style={styles.stat}>
              <Text style={[styles.statNum, { color: colors.textPrimary }]}>
                {collections.length}
              </Text>
              <Text style={[styles.statLabel, { color: colors.textSecondary }]}>Collections</Text>
            </View>
            <View style={styles.stat}>
              <Text style={[styles.statNum, { color: colors.textPrimary }]}>18.4k</Text>
              <Text style={[styles.statLabel, { color: colors.textSecondary }]}>Followers</Text>
            </View>
          </View>
        </View>

        <View style={styles.actions}>
          <Button
            label={isDark ? 'Switch to Light Theme' : 'Switch to Dark Theme'}
            onPress={toggleTheme}
            variant="secondary"
          />
          <Button
            label="Replay Onboarding Flow"
            onPress={() => {
              resetOnboarding();
              router.replace('/onboarding');
            }}
            variant="outline"
          />
        </View>

        <Text style={[styles.sectionTitle, { color: colors.textPrimary }]}>My Discoveries</Text>
        {myPosts.map((post) => (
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
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
  },
  content: {
    padding: SPACING.md,
    gap: SPACING.md,
    paddingBottom: SPACING.xxl,
  },
  card: {
    borderRadius: RADII.lg,
    borderWidth: 1,
    paddingBottom: SPACING.md,
  },
  statsRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    paddingTop: SPACING.sm,
  },
  stat: {
    alignItems: 'center',
  },
  statNum: {
    fontSize: 18,
    fontWeight: '700',
  },
  statLabel: {
    fontSize: 12,
  },
  actions: {
    gap: SPACING.sm,
  },
  sectionTitle: {
    fontSize: 17,
    fontWeight: '700',
  },
});
