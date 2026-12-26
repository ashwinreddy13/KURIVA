import { Link } from 'expo-router';
import React from 'react';
import { StyleSheet, View } from 'react-native';

import { Button } from '@/components/common/Button';
import { EmptyState, LoadingState } from '@/components/common/StateView';
import { ProfileSummary } from '@/components/profile/ProfileSummary';
import { SPACING } from '@/constants/theme';
import { useAuth } from '@/hooks/useAuth';
import { useTheme } from '@/hooks/useTheme';

export default function ProfileScreen() {
  const { colors } = useTheme();
  const { session, isLoading } = useAuth();

  if (isLoading) {
    return (
      <View style={[styles.screen, { backgroundColor: colors.bgCanvas }]}>
        <LoadingState message="Checking session..." />
      </View>
    );
  }

  if (!session) {
    return (
      <View style={[styles.screen, styles.centered, { backgroundColor: colors.bgCanvas }]}>
        <EmptyState
          title="Sign in to KURIVA"
          description="Access your saved collections, creator profile, and affiliate disclosures."
        />
        <Link href="/(auth)/sign-in" asChild>
          <Button label="Go to Sign In" onPress={() => {}} />
        </Link>
      </View>
    );
  }

  return (
    <View style={[styles.screen, { backgroundColor: colors.bgCanvas }]}>
      <ProfileSummary
        profile={{
          displayName: session.user.email ?? 'KURIVA Member',
          username: session.user.id.slice(0, 8),
          bio: 'Authenticated via Supabase Auth',
        }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
  },
  centered: {
    justifyContent: 'center',
    paddingHorizontal: SPACING.md,
  },
});
