import React, { useEffect } from 'react';
import { ScrollView, StyleSheet } from 'react-native';

import { EmptyState, ErrorState, LoadingState } from '@/components/common/StateView';
import { HeaderBar } from '@/components/navigation/HeaderBar';
import { BRAND, SPACING } from '@/constants/theme';
import { useAsyncState } from '@/hooks/useAsyncState';
import { useTheme } from '@/hooks/useTheme';
import { feedService } from '@/services/feed.service';
import type { Post } from '@/types/domain';

export default function FeedScreen() {
  const { colors } = useTheme();
  const { state, run } = useAsyncState<Post[]>([]);

  useEffect(() => {
    void run(() => feedService.fetchFeedPosts());
  }, [run]);

  return (
    <ScrollView
      style={[styles.screen, { backgroundColor: colors.bgCanvas }]}
      contentContainerStyle={styles.content}
    >
      <HeaderBar title={BRAND.name} subtitle={BRAND.tagline} />
      {state.status === 'loading' ? <LoadingState message="Loading discovery feed..." /> : null}
      {state.status === 'error' ? (
        <ErrorState
          title="Unable to load feed"
          description={state.error ?? undefined}
          actionLabel="Retry"
          onAction={() => void run(() => feedService.fetchFeedPosts())}
        />
      ) : null}
      {state.status === 'empty' || state.status === 'idle' ? (
        <EmptyState
          title="Your discovery feed is ready"
          description="Connect Supabase tables to populate creator picks and verified affiliate products."
        />
      ) : null}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
  },
  content: {
    flexGrow: 1,
    paddingBottom: SPACING.xl,
  },
});
