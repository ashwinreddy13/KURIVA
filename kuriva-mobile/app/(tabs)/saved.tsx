import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import { ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';

import { Button } from '@/components/common/Button';
import { EmptyState } from '@/components/common/StateView';
import { HeaderBar } from '@/components/navigation/HeaderBar';
import { ProductBadge } from '@/components/product/ProductBadge';
import { RADII, SPACING } from '@/constants/theme';
import { usePrototype } from '@/context/PrototypeContext';
import { useTheme } from '@/hooks/useTheme';

export default function SavedScreen() {
  const router = useRouter();
  const { colors } = useTheme();
  const { collections, createCollection, getProduct } = usePrototype();
  const [newName, setNewName] = useState('');

  const handleCreate = () => {
    if (!newName.trim()) return;
    createCollection(newName);
    setNewName('');
  };

  return (
    <View style={[styles.screen, { backgroundColor: colors.bgCanvas }]}>
      <HeaderBar title="Saved Collections" subtitle="Organize discoveries & partner picks" />

      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.createRow}>
          <TextInput
            value={newName}
            onChangeText={setNewName}
            placeholder="Create a new collection..."
            placeholderTextColor={colors.textTertiary}
            style={[
              styles.input,
              {
                backgroundColor: colors.bgSurface,
                borderColor: colors.borderStrong,
                color: colors.textPrimary,
              },
            ]}
          />
          <Button label="Create" onPress={handleCreate} variant="secondary" />
        </View>

        {collections.length === 0 ? (
          <EmptyState title="No collections yet" description="Create one above to start saving." />
        ) : (
          collections.map((col) => (
            <View
              key={col.id}
              style={[
                styles.colCard,
                { backgroundColor: colors.bgSurface, borderColor: colors.borderSubtle },
              ]}
            >
              <View style={styles.colHeader}>
                <Text style={[styles.colTitle, { color: colors.textPrimary }]}>{col.name}</Text>
                <Text style={[styles.colCount, { color: colors.textIndigo }]}>
                  {col.itemIds.length} items
                </Text>
              </View>
              <Text style={[styles.colDesc, { color: colors.textSecondary }]}>
                {col.description}
              </Text>
              <View style={styles.itemsWrap}>
                {col.itemIds.map((id) => {
                  const product = getProduct(id);
                  if (!product) return null;
                  return (
                    <ProductBadge
                      key={id}
                      product={product}
                      onPress={() => router.push(`/product/${product.id}`)}
                    />
                  );
                })}
              </View>
            </View>
          ))
        )}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
  },
  content: {
    padding: SPACING.md,
    gap: SPACING.md,
    paddingBottom: SPACING.xxl,
  },
  createRow: {
    flexDirection: 'row',
    gap: SPACING.sm,
    alignItems: 'center',
  },
  input: {
    flex: 1,
    borderWidth: 1,
    borderRadius: RADII.md,
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.sm + 2,
    fontSize: 14,
  },
  colCard: {
    borderRadius: RADII.lg,
    borderWidth: 1,
    padding: SPACING.md,
    gap: SPACING.sm,
  },
  colHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  colTitle: {
    fontSize: 17,
    fontWeight: '700',
  },
  colCount: {
    fontSize: 12,
    fontWeight: '700',
  },
  colDesc: {
    fontSize: 13,
  },
  itemsWrap: {
    gap: SPACING.sm,
    marginTop: SPACING.xs,
  },
});
