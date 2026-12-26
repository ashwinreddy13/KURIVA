import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

import { SPACING } from '@/constants/theme';
import { useTheme } from '@/hooks/useTheme';
import type { Profile } from '@/types/domain';

interface ProfileSummaryProps {
  profile: Pick<Profile, 'displayName' | 'username' | 'bio'>;
}

export function ProfileSummary({ profile }: ProfileSummaryProps) {
  const { colors } = useTheme();

  return (
    <View style={styles.container}>
      <Text style={[styles.name, { color: colors.textPrimary }]}>{profile.displayName}</Text>
      <Text style={[styles.handle, { color: colors.textTertiary }]}>@{profile.username}</Text>
      {profile.bio ? (
        <Text style={[styles.bio, { color: colors.textSecondary }]}>{profile.bio}</Text>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: SPACING.md,
    gap: SPACING.xs,
  },
  name: {
    fontSize: 20,
    fontWeight: '700',
  },
  handle: {
    fontSize: 14,
  },
  bio: {
    fontSize: 14,
    lineHeight: 20,
    marginTop: SPACING.xs,
  },
});
