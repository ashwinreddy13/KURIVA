import React from 'react';
import { Pressable, StyleSheet, Text, View, type StyleProp, type ViewStyle } from 'react-native';

import { RADII, SPACING } from '@/constants/theme';
import { useTheme } from '@/hooks/useTheme';
import type { PartnerInfo, Post, Profile } from '@/types/domain';

function formatFollowers(count: number): string {
  if (count >= 1000) {
    const value = count / 1000;
    return `${Number.isInteger(value) ? value : value.toFixed(1)}k followers`;
  }
  return `${count} followers`;
}

function getPartnerInitials(name: string): string {
  const initials = name
    .split(/\s+/)
    .filter((word) => word !== '&' && word.toLowerCase() !== 'and')
    .slice(0, 2)
    .map((word) => word[0] ?? '')
    .join('')
    .toUpperCase();
  return initials || 'KV';
}

export function SectionHeading({ title, helper }: { title: string; helper?: string }) {
  const { colors } = useTheme();
  return (
    <View style={styles.sectionHead}>
      <Text style={[styles.sectionTitle, { color: colors.textPrimary }]}>{title}</Text>
      {helper ? (
        <Text style={[styles.sectionHelper, { color: colors.textSecondary }]}>{helper}</Text>
      ) : null}
    </View>
  );
}

export function CreatorCard({
  profile,
  onPress,
  style,
}: {
  profile: Profile;
  onPress: () => void;
  style?: StyleProp<ViewStyle>;
}) {
  const { colors } = useTheme();
  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={`Open ${profile.displayName} profile`}
      style={({ pressed }) => [
        styles.card,
        {
          backgroundColor: colors.bgSurface,
          borderColor: colors.borderSubtle,
          opacity: pressed ? 0.86 : 1,
        },
        style,
      ]}
    >
      <View style={styles.cardTop}>
        <View style={[styles.avatar, { backgroundColor: profile.avatarBg }]}>
          <Text style={styles.avatarText}>{profile.avatarInitials}</Text>
        </View>
        <View style={styles.cardTitleWrap}>
          <View style={styles.nameRow}>
            <Text style={[styles.name, { color: colors.textPrimary }]} numberOfLines={1}>
              {profile.displayName}
            </Text>
            {profile.isVerifiedCreator ? (
              <Text style={[styles.verified, { color: colors.textSuccess }]}>✓</Text>
            ) : null}
          </View>
          <Text style={[styles.role, { color: colors.textIndigo }]} numberOfLines={1}>
            {profile.roleLabel}
          </Text>
        </View>
      </View>

      <View style={[styles.tag, { backgroundColor: colors.bgIndigoSoft }]}>
        <Text style={[styles.tagText, { color: colors.textIndigo }]}>Creator</Text>
      </View>

      <Text style={[styles.copy, { color: colors.textSecondary }]} numberOfLines={2}>
        {profile.bio}
      </Text>

      <View style={styles.cardFooter}>
        <Text style={[styles.footerMeta, { color: colors.textTertiary }]} numberOfLines={1}>
          @{profile.username} · {formatFollowers(profile.followersCount)}
        </Text>
        <Text style={[styles.cta, { color: colors.textIndigo }]}>View →</Text>
      </View>
    </Pressable>
  );
}

export function BrandCard({
  partner,
  onPress,
  style,
}: {
  partner: PartnerInfo;
  onPress: () => void;
  style?: StyleProp<ViewStyle>;
}) {
  const { colors } = useTheme();
  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={`Open ${partner.name} business page`}
      style={({ pressed }) => [
        styles.card,
        {
          backgroundColor: colors.bgSurface,
          borderColor: colors.borderSubtle,
          opacity: pressed ? 0.86 : 1,
        },
        style,
      ]}
    >
      <View style={styles.cardTop}>
        <View
          style={[
            styles.avatar,
            { backgroundColor: colors.brandNavy, borderColor: colors.borderStrong, borderWidth: 1 },
          ]}
        >
          <Text style={styles.avatarText}>{getPartnerInitials(partner.name)}</Text>
        </View>
        <View style={styles.cardTitleWrap}>
          <Text style={[styles.name, { color: colors.textPrimary }]} numberOfLines={1}>
            {partner.name}
          </Text>
          <Text style={[styles.role, { color: colors.textSuccess }]} numberOfLines={1}>
            ✓ Demo business · {partner.category}
          </Text>
        </View>
      </View>

      <View style={[styles.tag, { backgroundColor: colors.bgSuccessSoft }]}>
        <Text style={[styles.tagText, { color: colors.textSuccess }]}>Brand / Business</Text>
      </View>

      <Text style={[styles.copy, { color: colors.textSecondary }]} numberOfLines={2}>
        {partner.tagline}
      </Text>

      <View style={styles.cardFooter}>
        <Text style={[styles.footerMeta, { color: colors.textTertiary }]} numberOfLines={1}>
          {partner.locationOrOrigin}
        </Text>
        <Text style={[styles.cta, { color: colors.textIndigo }]}>View →</Text>
      </View>
    </Pressable>
  );
}

export function DiscoveryRow({
  post,
  authorName,
  highlightLabel,
  timeLabel,
  saved = false,
  onPress,
  onPressSave,
}: {
  post: Post;
  authorName?: string;
  highlightLabel?: string;
  timeLabel?: string;
  saved?: boolean;
  onPress: () => void;
  onPressSave?: () => void;
}) {
  const { colors } = useTheme();
  return (
    <View
      style={[
        styles.discovery,
        { backgroundColor: colors.bgSurface, borderColor: colors.borderSubtle },
      ]}
    >
      <Pressable
        onPress={onPress}
        accessibilityRole="button"
        accessibilityLabel={`Open discovery: ${post.title}`}
        style={({ pressed }) => [styles.discoveryMain, { opacity: pressed ? 0.86 : 1 }]}
      >
        <View style={[styles.discoveryEmojiWrap, { backgroundColor: colors.bgMuted }]}>
          <Text style={styles.discoveryEmoji}>{post.heroEmoji || '✦'}</Text>
        </View>
        <View style={styles.discoveryBody}>
          <View style={styles.discoveryTop}>
            <View style={styles.discoveryTags}>
              {highlightLabel ? (
                <Text style={[styles.highlight, { color: colors.textCoral }]}>
                  {highlightLabel}
                </Text>
              ) : null}
              <View style={[styles.categoryPill, { backgroundColor: colors.bgMuted }]}>
                <Text style={[styles.categoryText, { color: colors.textIndigo }]}>
                  {post.category}
                </Text>
              </View>
            </View>
            <Text style={[styles.timeText, { color: colors.textTertiary }]}>
              {timeLabel ?? post.createdAtLabel}
            </Text>
          </View>

          <Text style={[styles.discoveryTitle, { color: colors.textPrimary }]} numberOfLines={2}>
            {post.title}
          </Text>
          <Text style={[styles.discoveryMeta, { color: colors.textSecondary }]} numberOfLines={1}>
            {authorName ?? 'KURIVA community'} · ♥ {post.likesCount} · Open discovery →
          </Text>
        </View>
      </Pressable>

      {onPressSave ? (
        <Pressable
          onPress={onPressSave}
          accessibilityRole="button"
          accessibilityLabel={saved ? `Manage collections for ${post.title}` : `Save ${post.title}`}
          style={[
            styles.discoverySaveBtn,
            {
              backgroundColor: saved ? colors.bgIndigoSoft : colors.bgMuted,
              borderColor: saved ? colors.brandIndigo : colors.borderSubtle,
            },
          ]}
        >
          <Text style={[styles.discoverySaveText, { color: colors.textIndigo }]}>
            {saved ? '★' : '☆'}
          </Text>
        </Pressable>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  sectionHead: {
    gap: 3,
  },
  sectionTitle: {
    fontSize: 17,
    fontWeight: '700',
  },
  sectionHelper: {
    fontSize: 12,
    lineHeight: 17,
  },
  card: {
    borderRadius: RADII.lg,
    borderWidth: 1,
    padding: SPACING.sm + 4,
    gap: SPACING.sm,
  },
  cardTop: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.sm,
  },
  avatar: {
    width: 38,
    height: 38,
    borderRadius: RADII.pill,
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarText: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: '700',
  },
  cardTitleWrap: {
    flex: 1,
    gap: 1,
  },
  nameRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  name: {
    fontSize: 14,
    fontWeight: '700',
    flexShrink: 1,
  },
  verified: {
    fontSize: 11,
    fontWeight: '700',
  },
  role: {
    fontSize: 11,
    fontWeight: '600',
  },
  tag: {
    alignSelf: 'flex-start',
    paddingHorizontal: 7,
    paddingVertical: 3,
    borderRadius: RADII.pill,
  },
  tagText: {
    fontSize: 10,
    fontWeight: '700',
    letterSpacing: 0.4,
    textTransform: 'uppercase',
  },
  copy: {
    fontSize: 12,
    lineHeight: 17,
  },
  cardFooter: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.sm,
  },
  footerMeta: {
    flex: 1,
    fontSize: 11,
    fontWeight: '600',
  },
  cta: {
    fontSize: 11,
    fontWeight: '700',
  },
  discovery: {
    borderRadius: RADII.lg,
    borderWidth: 1,
    flexDirection: 'row',
    alignItems: 'center',
    overflow: 'hidden',
  },
  discoveryMain: {
    flex: 1,
    padding: SPACING.sm + 4,
    flexDirection: 'row',
    gap: SPACING.sm + 2,
    alignItems: 'flex-start',
  },
  discoverySaveBtn: {
    marginRight: SPACING.sm,
    width: 34,
    height: 34,
    borderRadius: RADII.pill,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  discoverySaveText: {
    fontSize: 16,
    fontWeight: '700',
  },
  discoveryEmojiWrap: {
    width: 42,
    height: 42,
    borderRadius: RADII.md,
    alignItems: 'center',
    justifyContent: 'center',
  },
  discoveryEmoji: {
    fontSize: 20,
  },
  discoveryBody: {
    flex: 1,
    gap: 3,
  },
  discoveryTop: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 6,
  },
  discoveryTags: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: 5,
  },
  highlight: {
    fontSize: 10,
    fontWeight: '700',
    letterSpacing: 0.4,
    textTransform: 'uppercase',
  },
  categoryPill: {
    paddingHorizontal: 7,
    paddingVertical: 2,
    borderRadius: RADII.pill,
  },
  categoryText: {
    fontSize: 10,
    fontWeight: '700',
    textTransform: 'capitalize',
  },
  timeText: {
    fontSize: 10,
    fontWeight: '600',
  },
  discoveryTitle: {
    fontSize: 14,
    fontWeight: '700',
    lineHeight: 19,
  },
  discoveryMeta: {
    fontSize: 11,
    fontWeight: '500',
  },
});
