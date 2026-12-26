import { useLocalSearchParams } from 'expo-router';
import React from 'react';
import { StyleSheet, View } from 'react-native';

import { EmptyState } from '@/components/common/StateView';
import { useTheme } from '@/hooks/useTheme';

export default function ProductDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { colors } = useTheme();

  return (
    <View style={[styles.screen, { backgroundColor: colors.bgCanvas }]}>
      <EmptyState
        title={`Product #${id ?? 'unknown'}`}
        description="Product details, verified partner info, and transparent affiliate disclosure."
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
