import { type Href, useRouter } from 'expo-router';
import React, { useMemo, useState } from 'react';
import { Image, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';

import { EmptyState } from '@/components/common/StateView';
import { PostCard } from '@/components/feed/PostCard';
import { HeaderBar } from '@/components/navigation/HeaderBar';
import { EditProfileModal } from '@/components/profile/EditProfileModal';
import { RADII, SPACING } from '@/constants/theme';
import { usePrototype } from '@/context/PrototypeContext';
import { useTheme } from '@/hooks/useTheme';
import { getUniqueSavedItemIds } from '@/lib/saved';

type ProfileTab = 'posts' | 'reels';

export default function ProfileScreen() {
  const router = useRouter();
  const { colors } = useTheme();
  const { currentProfile, posts, reels, collections } = usePrototype();
  const [activeTab, setActiveTab] = useState<ProfileTab>('posts');
  const [editOpen, setEditOpen] = useState(false);

  const myPosts = useMemo(
    () => posts.filter((post) => post.authorId === currentProfile.id),
    [posts, currentProfile.id],
  );
  const myReels = useMemo(
    () => reels.filter((reel) => reel.authorId === currentProfile.id),
    [reels, currentProfile.id],
  );
  const savedItemCount = useMemo(
    () => getUniqueSavedItemIds(collections).length,
    [collections],
  );

  return (
    <View style={[styles.screen, { backgroundColor: colors.bgCanvas }]}>
      <HeaderBar title="Profile" subtitle="Demo account" />

      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <View
          style={[
            styles.profileCard,
            { backgroundColor: colors.bgSurface, borderColor: colors.borderSubtle },
          ]}
        >
          <View style={[styles.cover, { backgroundColor: colors.brandNavy }]}>
            <View style={[styles.coverOrbLarge, { backgroundColor: colors.brandIndigo }]} />
            <View style={[styles.coverOrbSmall, { backgroundColor: colors.brandCoral }]} />
          </View>

          <View style={styles.heroBody}>
            <View style={styles.avatarRow}>
              <View style={[styles.avatarRing, { backgroundColor: colors.bgSurface }]}>
                <Image
                  source={require('../../assets/avatar-maya.png')}
                  accessibilityLabel="Demo profile image"
                  style={styles.avatarImage}
                />
              </View>
              <Pressable
                onPress={() => setEditOpen(true)}
                accessibilityRole="button"
                accessibilityLabel="Edit profile"
                style={[styles.editBtn, { backgroundColor: colors.bgIndigoSoft }]}
              >
                <Text style={[styles.editBtnText, { color: colors.textIndigo }]}>
                  ✎ Edit Profile
                </Text>
              </Pressable>
            </View>

            <View style={styles.nameBlock}>
              <View style={styles.nameLine}>
                <Text style={[styles.name, { color: colors.textPrimary }]}>
                  {currentProfile.displayName}
                </Text>
              </View>
              <View style={styles.metaLine}>
                <Text style={[styles.handle, { color: colors.textTertiary }]}>
                  @{currentProfile.username}
                </Text>
                <View style={[styles.accountPill, { backgroundColor: colors.bgIndigoSoft }]}>
                  <Text style={[styles.accountPillText, { color: colors.textIndigo }]}>
                    {currentProfile.accountType}
                  </Text>
                </View>
              </View>
              <Text style={[styles.roleLabel, { color: colors.textSecondary }]}>
                {currentProfile.roleLabel} · Demo profile
              </Text>
              <Text style={[styles.bio, { color: colors.textSecondary }]}>
                {currentProfile.bio || 'Add a short bio so people know what you share.'}
              </Text>
            </View>

            <View style={[styles.statsRow, { borderTopColor: colors.borderSubtle }]}>
              <View style={styles.stat}>
                <Text style={[styles.statNum, { color: colors.textPrimary }]}>
                  {myPosts.length}
                </Text>
                <Text style={[styles.statLabel, { color: colors.textSecondary }]}>Posts</Text>
              </View>
              <View style={[styles.statDivider, { backgroundColor: colors.borderSubtle }]} />
              <View style={styles.stat}>
                <Text style={[styles.statNum, { color: colors.textPrimary }]}>
                  {myReels.length}
                </Text>
                <Text style={[styles.statLabel, { color: colors.textSecondary }]}>Reels</Text>
              </View>
              <View style={[styles.statDivider, { backgroundColor: colors.borderSubtle }]} />
              <View style={styles.stat}>
                <Text style={[styles.statNum, { color: colors.textPrimary }]}>
                  {currentProfile.followersCount.toLocaleString('en-IN')}
                </Text>
                <Text style={[styles.statLabel, { color: colors.textSecondary }]}>Followers</Text>
              </View>
            </View>
          </View>
        </View>

        <View style={styles.shortcutGrid}>
          <Pressable
            onPress={() => router.push('/(tabs)/saved')}
            accessibilityRole="button"
            accessibilityLabel="Open saved content"
            style={[
              styles.shortcutCard,
              { backgroundColor: colors.bgSurface, borderColor: colors.borderSubtle },
            ]}
          >
            <View style={[styles.shortcutIcon, { backgroundColor: colors.bgIndigoSoft }]}>
              <Text style={[styles.shortcutGlyph, { color: colors.textIndigo }]}>★</Text>
            </View>
            <View style={styles.shortcutCopy}>
              <Text style={[styles.shortcutTitle, { color: colors.textPrimary }]}>
                Saved content
              </Text>
              <Text style={[styles.shortcutMeta, { color: colors.textSecondary }]}>
                {savedItemCount} {savedItemCount === 1 ? 'item' : 'items'} · {collections.length}{' '}
                {collections.length === 1 ? 'collection' : 'collections'}
              </Text>
            </View>
            <Text style={[styles.shortcutArrow, { color: colors.textIndigo }]}>→</Text>
          </Pressable>

          <Pressable
            onPress={() => router.push('/settings')}
            accessibilityRole="button"
            accessibilityLabel="Open settings"
            style={[
              styles.shortcutCard,
              { backgroundColor: colors.bgSurface, borderColor: colors.borderSubtle },
            ]}
          >
            <View style={[styles.shortcutIcon, { backgroundColor: colors.bgMuted }]}>
              <Text style={[styles.shortcutGlyph, { color: colors.textPrimary }]}>⚙</Text>
            </View>
            <View style={styles.shortcutCopy}>
              <Text style={[styles.shortcutTitle, { color: colors.textPrimary }]}>Settings</Text>
              <Text style={[styles.shortcutMeta, { color: colors.textSecondary }]}>
                Theme, account & prototype info
              </Text>
            </View>
            <Text style={[styles.shortcutArrow, { color: colors.textIndigo }]}>→</Text>
          </Pressable>
        </View>

        <View
          style={[
            styles.tabRow,
            { backgroundColor: colors.bgMuted, borderColor: colors.borderSubtle },
          ]}
        >
          {(['posts', 'reels'] as ProfileTab[]).map((tab) => {
            const active = activeTab === tab;
            const count = tab === 'posts' ? myPosts.length : myReels.length;
            return (
              <Pressable
                key={tab}
                onPress={() => setActiveTab(tab)}
                accessibilityRole="tab"
                accessibilityState={{ selected: active }}
                style={[
                  styles.tabBtn,
                  active ? { backgroundColor: colors.bgSurface } : null,
                ]}
              >
                <Text
                  style={[
                    styles.tabText,
                    { color: active ? colors.textIndigo : colors.textSecondary },
                  ]}
                >
                  {tab === 'posts' ? 'Posts' : 'Reels'} ({count})
                </Text>
              </Pressable>
            );
          })}
        </View>

        {activeTab === 'posts' ? (
          myPosts.length === 0 ? (
            <EmptyState
              title="No posts yet"
              description="Share your first discovery to start your posts grid."
              actionLabel="Create a discovery"
              onAction={() => router.push('/create')}
            />
          ) : (
            myPosts.map((post) => (
              <PostCard
                key={post.id}
                post={post}
                onPressPost={() => router.push(`/post/${post.id}`)}
                onPressProduct={
                  post.productId
                    ? () => router.push(`/product/${post.productId}`)
                    : undefined
                }
              />
            ))
          )
        ) : myReels.length === 0 ? (
          <EmptyState
            title="No reels yet"
            description="Reels you publish will show up here."
          />
        ) : (
          myReels.map((reel) => (
            <Pressable
              key={reel.id}
              onPress={() =>
                router.push(
                  `/(tabs)/reels?reelId=${encodeURIComponent(reel.id)}` as Href,
                )
              }
              accessibilityRole="button"
              accessibilityLabel={`Open reel ${reel.title}`}
              style={[styles.reelCard, { backgroundColor: reel.backdropHex }]}
            >
              <View style={styles.reelTopRow}>
                <Text style={styles.reelEmoji}>{reel.heroEmoji}</Text>
                <View style={styles.reelDurationPill}>
                  <Text style={styles.reelDurationText}>{reel.durationLabel}</Text>
                </View>
              </View>
              <Text style={styles.reelTitle}>{reel.title}</Text>
              <Text style={styles.reelMeta} numberOfLines={2}>
                {reel.category} · {reel.likesCount.toLocaleString('en-IN')} likes · Open in Reels →
              </Text>
            </Pressable>
          ))
        )}
      </ScrollView>

      {editOpen ? (
        <EditProfileModal profile={currentProfile} onClose={() => setEditOpen(false)} />
      ) : null}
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
  profileCard: {
    borderRadius: RADII.lg,
    borderWidth: 1,
    overflow: 'hidden',
  },
  cover: {
    height: 88,
    position: 'relative',
    overflow: 'hidden',
  },
  coverOrbLarge: {
    position: 'absolute',
    width: 180,
    height: 180,
    borderRadius: RADII.pill,
    right: -40,
    top: -70,
    opacity: 0.85,
  },
  coverOrbSmall: {
    position: 'absolute',
    width: 74,
    height: 74,
    borderRadius: RADII.pill,
    left: 26,
    top: 34,
    opacity: 0.9,
  },
  heroBody: {
    paddingHorizontal: SPACING.md,
    paddingBottom: SPACING.md,
    gap: SPACING.sm,
  },
  avatarRow: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    justifyContent: 'space-between',
    marginTop: -34,
    gap: SPACING.sm,
  },
  avatarRing: {
    width: 84,
    height: 84,
    borderRadius: RADII.pill,
    padding: 3,
  },
  avatarImage: {
    width: '100%',
    height: '100%',
    borderRadius: RADII.pill,
  },
  editBtn: {
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.sm,
    borderRadius: RADII.pill,
  },
  editBtnText: { fontSize: 13, fontWeight: '700' },
  nameBlock: { gap: 4 },
  nameLine: { flexDirection: 'row', alignItems: 'center', gap: SPACING.sm },
  name: { fontSize: 21, fontWeight: '700' },
  metaLine: { flexDirection: 'row', alignItems: 'center', flexWrap: 'wrap', gap: SPACING.sm },
  handle: { fontSize: 13, fontWeight: '600' },
  accountPill: {
    paddingHorizontal: SPACING.sm + 2,
    paddingVertical: 3,
    borderRadius: RADII.pill,
  },
  accountPillText: { fontSize: 11, fontWeight: '700' },
  roleLabel: { fontSize: 12, fontWeight: '600' },
  bio: { fontSize: 14, lineHeight: 20, marginTop: 2 },
  statsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-around',
    borderTopWidth: StyleSheet.hairlineWidth,
    paddingTop: SPACING.md,
    marginTop: SPACING.xs,
  },
  stat: { alignItems: 'center', gap: 2, flex: 1 },
  statNum: { fontSize: 18, fontWeight: '700' },
  statLabel: { fontSize: 12 },
  statDivider: { width: StyleSheet.hairlineWidth, height: 26 },
  shortcutGrid: { gap: SPACING.sm },
  shortcutCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.sm + 2,
    borderRadius: RADII.lg,
    borderWidth: 1,
    padding: SPACING.sm + 4,
  },
  shortcutIcon: {
    width: 38,
    height: 38,
    borderRadius: RADII.md,
    alignItems: 'center',
    justifyContent: 'center',
  },
  shortcutGlyph: { fontSize: 17, fontWeight: '700' },
  shortcutCopy: { flex: 1, gap: 1 },
  shortcutTitle: { fontSize: 14, fontWeight: '700' },
  shortcutMeta: { fontSize: 11 },
  shortcutArrow: { fontSize: 17, fontWeight: '700' },
  tabRow: {
    flexDirection: 'row',
    borderRadius: RADII.md,
    borderWidth: 1,
    padding: 4,
    gap: 4,
  },
  tabBtn: {
    flex: 1,
    alignItems: 'center',
    paddingVertical: SPACING.sm,
    borderRadius: RADII.sm,
  },
  tabText: { fontSize: 13, fontWeight: '700' },
  reelCard: {
    borderRadius: RADII.lg,
    padding: SPACING.md,
    gap: SPACING.sm,
    minHeight: 150,
    justifyContent: 'space-between',
  },
  reelTopRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  reelEmoji: { fontSize: 34 },
  reelDurationPill: {
    backgroundColor: 'rgba(0,0,0,0.35)',
    borderRadius: RADII.pill,
    paddingHorizontal: SPACING.sm,
    paddingVertical: 3,
  },
  reelDurationText: { color: '#FFFFFF', fontSize: 11, fontWeight: '700' },
  reelTitle: { color: '#FFFFFF', fontSize: 16, fontWeight: '700', lineHeight: 21 },
  reelMeta: { color: 'rgba(255,255,255,0.8)', fontSize: 12, fontWeight: '600' },
});
