import React from 'react';
import { StyleSheet, View } from 'react-native';

import { EmptyState } from '@/components/common/StateView';
import { useTheme } from '@/hooks/useTheme';

export default function SavedScreen() {
  const { colors } = useTheme();

  return (
    <View style={[styles.screen, { backgroundColor: colors.bgCanvas }]}>
      <EmptyState
        title="Saved Collections"
        description="Bookmark posts and organize products into collections backed by PostgreSQL."
      />
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    justifyContent: 'center',
  },
});
