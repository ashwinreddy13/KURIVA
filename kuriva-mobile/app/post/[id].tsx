import { useLocalSearchParams } from 'expo-router';
import React from 'react';
import { StyleSheet, View } from 'react-native';

import { EmptyState } from '@/components/common/StateView';
import { useTheme } from '@/hooks/useTheme';

export default function PostDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { colors } = useTheme();

  return (
    <View style={[styles.screen, { backgroundColor: colors.bgCanvas }]}>
      <EmptyState
        title={`Post #${id ?? 'unknown'}`}
        description="Post detail view with creator context, tagged product, and comments."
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
