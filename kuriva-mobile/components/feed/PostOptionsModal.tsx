import React from 'react';
import { Modal, Pressable, StyleSheet, Text, View } from 'react-native';

import { RADII, SPACING } from '@/constants/theme';
import { useTheme } from '@/hooks/useTheme';
import type { Post } from '@/types/domain';

interface PostOptionsModalProps {
  visible: boolean;
  post: Post | null;
  onClose: () => void;
  onSeeMoreLikeThis: (post: Post) => void;
  onNotInterested: (post: Post) => void;
  onHide: (post: Post) => void;
  onShare: (post: Post) => void;
}

export function PostOptionsModal({
  visible,
  post,
  onClose,
  onSeeMoreLikeThis,
  onNotInterested,
  onHide,
  onShare,
}: PostOptionsModalProps) {
  const { colors } = useTheme();

  if (!post) return null;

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
            <Text style={[styles.title, { color: colors.textPrimary }]}>Discovery options</Text>
            <Pressable onPress={onClose}>
              <Text style={[styles.close, { color: colors.textSecondary }]}>Close</Text>
            </Pressable>
          </View>

          <Pressable
            onPress={() => {
              onSeeMoreLikeThis(post);
              onClose();
            }}
            style={[styles.option, { backgroundColor: colors.bgIndigoSoft }]}
          >
            <Text style={[styles.optionTitle, { color: colors.textIndigo }]}>
              ✦ See more like this ({post.category})
            </Text>
            <Text style={[styles.optionSub, { color: colors.textSecondary }]}>
              Prioritize similar discoveries in your Home feed
            </Text>
          </Pressable>

          <Pressable
            onPress={() => {
              onShare(post);
              onClose();
            }}
            style={[
              styles.option,
              {
                backgroundColor: colors.bgCanvas,
                borderColor: colors.borderSubtle,
                borderWidth: 1,
              },
            ]}
          >
            <Text style={[styles.optionTitle, { color: colors.textPrimary }]}>
              ↗ Share discovery (demo link)
            </Text>
          </Pressable>

          <Pressable
            onPress={() => {
              onNotInterested(post);
              onClose();
            }}
            style={[
              styles.option,
              {
                backgroundColor: colors.bgCanvas,
                borderColor: colors.borderSubtle,
                borderWidth: 1,
              },
            ]}
          >
            <Text style={[styles.optionTitle, { color: colors.textPrimary }]}>
              ✕ Not interested
            </Text>
            <Text style={[styles.optionSub, { color: colors.textSecondary }]}>
              Show fewer recommendations like this
            </Text>
          </Pressable>

          <Pressable
            onPress={() => {
              onHide(post);
              onClose();
            }}
            style={[styles.option, { backgroundColor: colors.bgCoralSoft }]}
          >
            <Text style={[styles.optionTitle, { color: colors.textCoral }]}>Hide post</Text>
          </Pressable>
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
    gap: SPACING.sm,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: SPACING.xs,
  },
  title: { fontSize: 17, fontWeight: '700' },
  close: { fontSize: 14, fontWeight: '600' },
  option: {
    borderRadius: RADII.md,
    padding: SPACING.sm + 4,
    gap: 2,
  },
  optionTitle: { fontSize: 14, fontWeight: '700' },
  optionSub: { fontSize: 12 },
});
