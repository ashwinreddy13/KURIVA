import React from 'react';
import { View, StyleSheet } from 'react-native';

import { EmptyState } from '@/components/common/StateView';
import { useTheme } from '@/hooks/useTheme';

export default function CreateScreen() {
  const { colors } = useTheme();

  return (
    <View style={[styles.screen, { backgroundColor: colors.bgCanvas }]}>
      <EmptyState
        title="Create Discovery"
        description="Post creation with Supabase Storage media upload and affiliate link tagging will live here."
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
