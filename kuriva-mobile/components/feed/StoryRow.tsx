import React from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';

import { RADII, SPACING } from '@/constants/theme';
import { usePrototype } from '@/context/PrototypeContext';
import { useTheme } from '@/hooks/useTheme';
import type { StoryAccount } from '@/types/domain';

interface StoryRowProps {
  onSelectStory: (accountIndex: number) => void;
}

export function StoryRow({ onSelectStory }: StoryRowProps) {
  const { colors } = useTheme();
  const { stories, seenStoryIds } = usePrototype();

  return (
    <View
      style={[
        styles.wrapper,
        { backgroundColor: colors.bgSurface, borderBottomColor: colors.borderSubtle },
      ]}
    >
      <View style={styles.topMeta}>
        <Text style={[styles.rowTitle, { color: colors.textSecondary }]}>
          Stories · Demo creators &amp; partners
        </Text>
      </View>

      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {stories.map((story: StoryAccount, idx: number) => {
          const seen = seenStoryIds.includes(story.id);
          return (
            <Pressable
              key={story.id}
              onPress={() => onSelectStory(idx)}
              accessibilityRole="button"
              accessibilityLabel={`Open demo story from ${story.name}`}
              style={styles.item}
            >
              <View
                style={[
                  styles.ring,
                  {
                    borderColor: seen ? colors.borderStrong : colors.brandCoral,
                  },
                ]}
              >
                <View style={[styles.avatar, { backgroundColor: story.avatarBg }]}>
                  <Text style={styles.initials}>{story.initials}</Text>
                </View>
              </View>
              <Text style={[styles.name, { color: colors.textPrimary }]} numberOfLines={1}>
                {story.name}
              </Text>
              <Text style={[styles.typeBadge, { color: colors.textIndigo }]}>
                {story.accountType}
              </Text>
            </Pressable>
          );
        })}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    borderBottomWidth: StyleSheet.hairlineWidth,
    paddingTop: SPACING.sm,
    paddingBottom: SPACING.sm + 2,
  },
  topMeta: {
    paddingHorizontal: SPACING.md,
    marginBottom: SPACING.xs + 2,
  },
  rowTitle: {
    fontSize: 11,
    fontWeight: '600',
    letterSpacing: 0.3,
  },
  scrollContent: {
    paddingHorizontal: SPACING.md,
    gap: SPACING.md,
  },
  item: {
    width: 68,
    alignItems: 'center',
    gap: 3,
  },
  ring: {
    width: 60,
    height: 60,
    borderRadius: RADII.pill,
    borderWidth: 2.5,
    padding: 3,
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatar: {
    width: '100%',
    height: '100%',
    borderRadius: RADII.pill,
    alignItems: 'center',
    justifyContent: 'center',
  },
  initials: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: '700',
  },
  name: {
    fontSize: 11,
    fontWeight: '600',
    textAlign: 'center',
  },
  typeBadge: {
    fontSize: 10,
    fontWeight: '700',
  },
});
