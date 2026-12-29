import React, { useState } from 'react';
import { Modal, Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';

import { Button } from '@/components/common/Button';
import { RADII, SPACING } from '@/constants/theme';
import { usePrototype } from '@/context/PrototypeContext';
import { useTheme } from '@/hooks/useTheme';

interface SaveCollectionModalProps {
  visible: boolean;
  itemId: string | null;
  itemTitle?: string;
  onClose: () => void;
}

export function SaveCollectionModal({
  visible,
  itemId,
  itemTitle,
  onClose,
}: SaveCollectionModalProps) {
  const { colors } = useTheme();
  const { collections, toggleSaveItem, createCollection } = usePrototype();
  const [newName, setNewName] = useState('');

  const handleCreate = () => {
    if (!newName.trim()) return;
    const created = createCollection(newName);
    if (itemId) {
      toggleSaveItem(itemId, created.id);
    }
    setNewName('');
  };

  return (
    <Modal visible={visible} transparent animationType="slide" onRequestClose={onClose}>
      <Pressable style={styles.scrim} onPress={onClose}>
        <Pressable
          style={[
            styles.sheet,
            { backgroundColor: colors.bgSurface, borderColor: colors.borderSubtle },
          ]}
          onPress={(e) => e.stopPropagation()}
        >
          <View style={styles.sheetHeader}>
            <Text style={[styles.title, { color: colors.textPrimary }]}>Save to collections</Text>
            <Pressable onPress={onClose} accessibilityRole="button" accessibilityLabel="Done">
              <Text style={[styles.close, { color: colors.textSecondary }]}>Done</Text>
            </Pressable>
          </View>

          {itemTitle ? (
            <Text style={[styles.itemTitle, { color: colors.textSecondary }]} numberOfLines={2}>
              {itemTitle}
            </Text>
          ) : null}

          <Text style={[styles.helper, { color: colors.textTertiary }]}>
            Add this item to one or more collections. Tap a saved collection to remove it.
          </Text>

          <View style={styles.createRow}>
            <TextInput
              value={newName}
              onChangeText={setNewName}
              placeholder="New collection name..."
              placeholderTextColor={colors.textTertiary}
              style={[
                styles.input,
                {
                  color: colors.textPrimary,
                  backgroundColor: colors.bgMuted,
                  borderColor: colors.borderSubtle,
                },
              ]}
            />
            <Button label="Add" onPress={handleCreate} variant="secondary" />
          </View>

          <ScrollView style={styles.list} keyboardShouldPersistTaps="handled">
            {collections.length === 0 ? (
              <Text style={[styles.helper, { color: colors.textSecondary }]}>
                No collections yet — create one above to save this item.
              </Text>
            ) : null}
            {collections.map((col) => {
              const checked = itemId ? col.itemIds.includes(itemId) : false;
              return (
                <Pressable
                  key={col.id}
                  onPress={() => itemId && toggleSaveItem(itemId, col.id)}
                  style={[
                    styles.row,
                    {
                      backgroundColor: checked ? colors.bgIndigoSoft : colors.bgCanvas,
                      borderColor: checked ? colors.brandIndigo : colors.borderSubtle,
                    },
                  ]}
                >
                  <View style={styles.rowText}>
                    <Text style={[styles.colName, { color: colors.textPrimary }]}>{col.name}</Text>
                    <Text style={[styles.colMeta, { color: colors.textSecondary }]}>
                      {col.itemIds.length} saved
                    </Text>
                  </View>
                  <Text style={[styles.check, { color: colors.textIndigo }]}>
                    {checked ? '✓ Saved' : '+ Save'}
                  </Text>
                </Pressable>
              );
            })}
          </ScrollView>
        </Pressable>
      </Pressable>
    </Modal>
  );
}

const styles = StyleSheet.create({
  scrim: {
    flex: 1,
    backgroundColor: 'rgba(13, 11, 29, 0.55)',
    justifyContent: 'flex-end',
  },
  sheet: {
    borderTopLeftRadius: RADII.lg,
    borderTopRightRadius: RADII.lg,
    borderTopWidth: 1,
    padding: SPACING.md,
    gap: SPACING.sm + 4,
    maxHeight: '72%',
  },
  sheetHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  title: {
    fontSize: 18,
    fontWeight: '700',
  },
  close: {
    fontSize: 14,
    fontWeight: '700',
  },
  itemTitle: {
    fontSize: 13,
    fontWeight: '600',
  },
  helper: {
    fontSize: 11,
    lineHeight: 16,
  },
  createRow: {
    flexDirection: 'row',
    gap: SPACING.sm,
    alignItems: 'center',
  },
  input: {
    flex: 1,
    borderRadius: RADII.md,
    borderWidth: 1,
    paddingHorizontal: SPACING.sm + 4,
    paddingVertical: SPACING.sm + 2,
    fontSize: 14,
  },
  list: {
    maxHeight: 260,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: SPACING.sm + 4,
    borderRadius: RADII.md,
    borderWidth: 1,
    marginBottom: SPACING.sm,
  },
  rowText: {
    gap: 2,
  },
  colName: {
    fontSize: 15,
    fontWeight: '600',
  },
  colMeta: {
    fontSize: 12,
  },
  check: {
    fontSize: 13,
    fontWeight: '700',
  },
});
