import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { RADII, SPACING } from '@/constants/theme';
import { useTheme } from '@/hooks/useTheme';
import type { SavedItem } from '@/lib/saved';

export interface SavedItemAction {
  label: string;
  onPress: () => void;
  tone?: 'default' | 'primary' | 'danger';
}

interface SavedItemCardProps {
  item: SavedItem;
  note?: string;
  onPress: () => void;
  actions?: SavedItemAction[];
}

export function SavedItemCard({ item, note, onPress, actions = [] }: SavedItemCardProps) {
  const { colors } = useTheme();

  return (
    <View
      style={[
        styles.card,
        { backgroundColor: colors.bgSurface, borderColor: colors.borderSubtle },
      ]}
    >
      <Pressable
        onPress={onPress}
        accessibilityRole="button"
        accessibilityLabel={`Open ${item.typeLabel}: ${item.title}`}
        style={({ pressed }) => [styles.main, { opacity: pressed ? 0.84 : 1 }]}
      >
        <View style={[styles.emojiWrap, { backgroundColor: colors.bgMuted }]}>
          <Text style={styles.emoji}>{item.emoji}</Text>
        </View>
        <View style={styles.body}>
          <View style={styles.topRow}>
            <View style={[styles.typePill, { backgroundColor: colors.bgIndigoSoft }]}>
              <Text style={[styles.typeText, { color: colors.textIndigo }]}>{item.typeLabel}</Text>
            </View>
            <Text style={[styles.category, { color: colors.textTertiary }]}>
              {item.categoryLabel}
            </Text>
          </View>
          <Text style={[styles.title, { color: colors.textPrimary }]} numberOfLines={2}>
            {item.title}
          </Text>
          <Text style={[styles.meta, { color: colors.textSecondary }]} numberOfLines={1}>
            {item.subtitle} · {item.meta}
          </Text>
          {note ? (
            <Text style={[styles.note, { color: colors.textIndigo }]} numberOfLines={1}>
              {note}
            </Text>
          ) : null}
        </View>
        <Text style={[styles.arrow, { color: colors.textIndigo }]}>→</Text>
      </Pressable>

      {actions.length > 0 ? (
        <View style={[styles.actions, { borderTopColor: colors.borderSubtle }]}>
          {actions.map((action) => {
            const color =
              action.tone === 'danger'
                ? colors.textCoral
                : action.tone === 'primary'
                  ? colors.textIndigo
                  : colors.textSecondary;
            return (
              <Pressable
                key={action.label}
                onPress={action.onPress}
                accessibilityRole="button"
                accessibilityLabel={action.label}
                style={[
                  styles.actionBtn,
                  {
                    backgroundColor:
                      action.tone === 'danger'
                        ? colors.bgCoralSoft
                        : action.tone === 'primary'
                          ? colors.bgIndigoSoft
                          : colors.bgMuted,
                  },
                ]}
              >
                <Text style={[styles.actionText, { color }]}>{action.label}</Text>
              </Pressable>
            );
          })}
        </View>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    borderRadius: RADII.lg,
    borderWidth: 1,
    overflow: 'hidden',
  },
  main: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: SPACING.sm + 2,
    padding: SPACING.sm + 4,
  },
  emojiWrap: {
    width: 42,
    height: 42,
    borderRadius: RADII.md,
    alignItems: 'center',
    justifyContent: 'center',
  },
  emoji: {
    fontSize: 20,
  },
  body: {
    flex: 1,
    gap: 3,
  },
  topRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  typePill: {
    paddingHorizontal: 7,
    paddingVertical: 2,
    borderRadius: RADII.pill,
  },
  typeText: {
    fontSize: 10,
    fontWeight: '700',
    letterSpacing: 0.3,
    textTransform: 'uppercase',
  },
  category: {
    fontSize: 10,
    fontWeight: '600',
    textTransform: 'capitalize',
  },
  title: {
    fontSize: 14,
    fontWeight: '700',
    lineHeight: 19,
  },
  meta: {
    fontSize: 11,
  },
  note: {
    fontSize: 11,
    fontWeight: '700',
  },
  arrow: {
    fontSize: 16,
    fontWeight: '700',
    marginTop: 2,
  },
  actions: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: SPACING.sm,
    paddingHorizontal: SPACING.sm + 4,
    paddingVertical: SPACING.sm,
    borderTopWidth: StyleSheet.hairlineWidth,
  },
  actionBtn: {
    paddingHorizontal: SPACING.sm + 2,
    paddingVertical: 6,
    borderRadius: RADII.pill,
  },
  actionText: {
    fontSize: 12,
    fontWeight: '700',
  },
});
