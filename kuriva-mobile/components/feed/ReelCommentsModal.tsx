import React, { useState } from 'react';
import { Modal, Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';

import { Button } from '@/components/common/Button';
import { RADII, SPACING } from '@/constants/theme';
import { useTheme } from '@/hooks/useTheme';
import type { CommentItem } from '@/types/domain';

interface ReelCommentsModalProps {
  visible: boolean;
  reelTitle: string;
  comments: CommentItem[];
  onClose: () => void;
  onAddComment: (text: string) => void;
}

export function ReelCommentsModal({
  visible,
  reelTitle,
  comments,
  onClose,
  onAddComment,
}: ReelCommentsModalProps) {
  const { colors } = useTheme();
  const [draft, setDraft] = useState('');

  const handlePost = () => {
    if (!draft.trim()) return;
    onAddComment(draft);
    setDraft('');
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
          <View style={styles.header}>
            <Text style={[styles.title, { color: colors.textPrimary }]}>
              Community notes ({comments.length})
            </Text>
            <Pressable onPress={onClose}>
              <Text style={[styles.close, { color: colors.textSecondary }]}>Done</Text>
            </Pressable>
          </View>

          <Text style={[styles.subtitle, { color: colors.textTertiary }]} numberOfLines={1}>
            {reelTitle}
          </Text>

          <ScrollView style={styles.list}>
            {comments.length === 0 ? (
              <Text style={[styles.empty, { color: colors.textSecondary }]}>
                Be the first to share a note on this discovery.
              </Text>
            ) : (
              comments.map((c) => (
                <View
                  key={c.id}
                  style={[
                    styles.commentCard,
                    { backgroundColor: colors.bgCanvas, borderColor: colors.borderSubtle },
                  ]}
                >
                  <Text style={[styles.commentAuthor, { color: colors.textPrimary }]}>
                    {c.authorName} · {c.timeAgo}
                  </Text>
                  <Text style={[styles.commentText, { color: colors.textSecondary }]}>
                    {c.text}
                  </Text>
                </View>
              ))
            )}
          </ScrollView>

          <View style={styles.composer}>
            <TextInput
              value={draft}
              onChangeText={setDraft}
              placeholder="Add a community note..."
              placeholderTextColor={colors.textTertiary}
              style={[
                styles.input,
                {
                  backgroundColor: colors.bgMuted,
                  borderColor: colors.borderSubtle,
                  color: colors.textPrimary,
                },
              ]}
            />
            <Button label="Post" onPress={handlePost} variant="primary" />
          </View>
        </Pressable>
      </Pressable>
    </Modal>
  );
}

const styles = StyleSheet.create({
  scrim: {
    flex: 1,
    backgroundColor: 'rgba(13, 11, 29, 0.58)',
    justifyContent: 'flex-end',
  },
  sheet: {
    borderTopLeftRadius: RADII.lg,
    borderTopRightRadius: RADII.lg,
    borderTopWidth: 1,
    padding: SPACING.md,
    gap: SPACING.sm,
    maxHeight: '72%',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  title: { fontSize: 17, fontWeight: '700' },
  close: { fontSize: 14, fontWeight: '700' },
  subtitle: { fontSize: 12 },
  list: { maxHeight: 240 },
  empty: { fontSize: 13, paddingVertical: SPACING.md, textAlign: 'center' },
  commentCard: {
    borderRadius: RADII.md,
    borderWidth: 1,
    padding: SPACING.sm + 4,
    gap: 3,
    marginBottom: SPACING.sm,
  },
  commentAuthor: { fontSize: 12, fontWeight: '700' },
  commentText: { fontSize: 13, lineHeight: 19 },
  composer: {
    flexDirection: 'row',
    gap: SPACING.sm,
    alignItems: 'center',
    paddingTop: SPACING.xs,
  },
  input: {
    flex: 1,
    borderWidth: 1,
    borderRadius: RADII.md,
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.sm + 2,
    fontSize: 14,
  },
});
