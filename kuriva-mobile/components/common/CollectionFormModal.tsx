import React, { useState } from 'react';
import {
  KeyboardAvoidingView,
  Modal,
  Platform,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';

import { Button } from '@/components/common/Button';
import { RADII, SPACING } from '@/constants/theme';
import { useTheme } from '@/hooks/useTheme';

interface CollectionFormModalProps {
  visible: boolean;
  mode: 'create' | 'rename';
  initialName?: string;
  onClose: () => void;
  onSubmit: (name: string) => void;
}

export function CollectionFormModal({
  visible,
  mode,
  initialName = '',
  onClose,
  onSubmit,
}: CollectionFormModalProps) {
  const { colors } = useTheme();
  const [name, setName] = useState(initialName);

  const handleSubmit = () => {
    const trimmed = name.trim();
    if (!trimmed) return;
    onSubmit(trimmed);
  };

  return (
    <Modal visible={visible} transparent animationType="slide" onRequestClose={onClose}>
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        style={styles.keyboardWrap}
      >
        <Pressable style={styles.scrim} onPress={onClose}>
          <Pressable
            style={[
              styles.sheet,
              { backgroundColor: colors.bgSurface, borderColor: colors.borderSubtle },
            ]}
            onPress={(event) => event.stopPropagation()}
          >
            <View style={styles.header}>
              <Text style={[styles.title, { color: colors.textPrimary }]}>
                {mode === 'create' ? 'New collection' : 'Rename collection'}
              </Text>
              <Pressable onPress={onClose} accessibilityRole="button" accessibilityLabel="Close">
                <Text style={[styles.cancel, { color: colors.textSecondary }]}>Cancel</Text>
              </Pressable>
            </View>

            <Text style={[styles.helper, { color: colors.textSecondary }]}>
              {mode === 'create'
                ? 'Give this collection a short name. You can add saved items right after.'
                : 'Pick a name that makes these saved items easy to find.'}
            </Text>

            <TextInput
              value={name}
              onChangeText={setName}
              placeholder="Collection name..."
              placeholderTextColor={colors.textTertiary}
              autoFocus
              returnKeyType="done"
              onSubmitEditing={handleSubmit}
              accessibilityLabel="Collection name"
              style={[
                styles.input,
                {
                  backgroundColor: colors.bgMuted,
                  borderColor: colors.borderStrong,
                  color: colors.textPrimary,
                },
              ]}
            />

            <Button
              label={mode === 'create' ? 'Create collection' : 'Save name'}
              onPress={handleSubmit}
            />
          </Pressable>
        </Pressable>
      </KeyboardAvoidingView>
    </Modal>
  );
}

const styles = StyleSheet.create({
  keyboardWrap: {
    flex: 1,
  },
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
    paddingBottom: SPACING.lg,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  title: {
    fontSize: 18,
    fontWeight: '700',
  },
  cancel: {
    fontSize: 13,
    fontWeight: '700',
  },
  helper: {
    fontSize: 13,
    lineHeight: 18,
  },
  input: {
    borderRadius: RADII.md,
    borderWidth: 1,
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.sm + 4,
    fontSize: 15,
  },
});
