import { useLocalSearchParams, useRouter, type Href } from 'expo-router';
import React, { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';

import { CollectionFormModal } from '@/components/common/CollectionFormModal';
import { SaveCollectionModal } from '@/components/common/SaveCollectionModal';
import { EmptyState } from '@/components/common/StateView';
import { SectionHeading } from '@/components/explore/ExploreCards';
import { SavedItemCard } from '@/components/saved/SavedItemCard';
import { RADII, SPACING } from '@/constants/theme';
import { usePrototype } from '@/context/PrototypeContext';
import { useTheme } from '@/hooks/useTheme';
import {
  formatSavedCount,
  getCollectionEmoji,
  getUniqueSavedItemIds,
  resolveSavedItem,
  type SavedItem,
} from '@/lib/saved';

export default function CollectionScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const { colors } = useTheme();
  const { collections, products, posts, reels, getAuthor, renameCollection, toggleSaveItem } =
    usePrototype();

  const [renameOpen, setRenameOpen] = useState(false);
  const [saveTarget, setSaveTarget] = useState<{ id: string; title: string } | null>(null);
  const [feedback, setFeedback] = useState<string | null>(null);

  const collection = collections.find((item) => item.id === id);
  const resolveContext = { products, posts, reels, getAuthor };

  if (!collection) {
    return (
      <View style={[styles.screen, { backgroundColor: colors.bgCanvas }]}>
        <EmptyState
          title="Collection not found"
          description="It may have been renamed or removed from this prototype."
          actionLabel="Back to Saved"
          onAction={() => router.replace('/(tabs)/saved')}
        />
      </View>
    );
  }

  const showFeedback = (message: string) => {
    setFeedback(message);
    setTimeout(() => setFeedback(null), 2200);
  };

  const collectionItems = collection.itemIds
    .map((itemId) => resolveSavedItem(itemId, resolveContext))
    .filter((item): item is SavedItem => item !== null);
  const otherSavedIds = getUniqueSavedItemIds(collections).filter(
    (itemId) => !collection.itemIds.includes(itemId),
  );
  const otherSavedItems = otherSavedIds
    .map((itemId) => resolveSavedItem(itemId, resolveContext))
    .filter((item): item is SavedItem => item !== null);

  return (
    <View style={[styles.screen, { backgroundColor: colors.bgCanvas }]}>
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <Pressable
          onPress={() => router.back()}
          accessibilityRole="button"
          accessibilityLabel="Back to Saved"
          style={[
            styles.backPill,
            { backgroundColor: colors.bgSurface, borderColor: colors.borderSubtle },
          ]}
        >
          <Text style={[styles.backPillText, { color: colors.textIndigo }]}>← Saved</Text>
        </Pressable>

        {feedback ? (
          <View style={[styles.toast, { backgroundColor: colors.brandNavy }]}>
            <Text style={styles.toastText}>{feedback}</Text>
          </View>
        ) : null}

        <View
          style={[
            styles.heroCard,
            { backgroundColor: colors.bgSurface, borderColor: colors.borderSubtle },
          ]}
        >
          <View style={styles.heroTop}>
            <View style={[styles.heroEmojiWrap, { backgroundColor: colors.bgIndigoSoft }]}>
              <Text style={styles.heroEmoji}>{getCollectionEmoji(collection.name)}</Text>
            </View>
            <View style={styles.heroTitleWrap}>
              <Text style={[styles.kicker, { color: colors.textIndigo }]}>SAVED COLLECTION</Text>
              <Text style={[styles.title, { color: colors.textPrimary }]}>{collection.name}</Text>
            </View>
          </View>

          <Text style={[styles.desc, { color: colors.textSecondary }]}>
            {collection.description || 'Your curated KURIVA list'}
          </Text>

          <View style={styles.heroFooter}>
            <Text style={[styles.heroMeta, { color: colors.textIndigo }]}>
              {formatSavedCount(collectionItems.length)} · Products, places, reels & posts
            </Text>
            <Pressable
              onPress={() => setRenameOpen(true)}
              accessibilityRole="button"
              accessibilityLabel={`Rename ${collection.name}`}
              style={[styles.renameBtn, { backgroundColor: colors.bgMuted }]}
            >
              <Text style={[styles.renameText, { color: colors.textSecondary }]}>✎ Rename</Text>
            </Pressable>
          </View>
        </View>

        <View style={styles.section}>
          <SectionHeading
            title="Items in this collection"
            helper="Open an item, manage which collections it belongs to, or remove it from this collection."
          />
          {collectionItems.length === 0 ? (
            <View
              style={[
                styles.emptyCard,
                { backgroundColor: colors.bgSurface, borderColor: colors.borderSubtle },
              ]}
            >
              <EmptyState
                title="This collection is empty"
                description="Add a saved discovery below, or save something new from Home, Reels or Explore."
              />
            </View>
          ) : (
            <View style={styles.stack}>
              {collectionItems.map((item) => (
                <SavedItemCard
                  key={item.id}
                  item={item}
                  onPress={() => router.push(item.route as Href)}
                  actions={[
                    {
                      label: 'Collections',
                      tone: 'primary',
                      onPress: () => setSaveTarget({ id: item.id, title: item.title }),
                    },
                    {
                      label: 'Remove',
                      tone: 'danger',
                      onPress: () => {
                        toggleSaveItem(item.id, collection.id);
                        showFeedback(`Removed “${item.title}” from ${collection.name}`);
                      },
                    },
                  ]}
                />
              ))}
            </View>
          )}
        </View>

        <View style={styles.section}>
          <SectionHeading
            title="Add from your saved items"
            helper="Saved finds that are not in this collection yet."
          />
          {otherSavedItems.length === 0 ? (
            <Text style={[styles.emptyNote, { color: colors.textSecondary }]}>
              Every saved item is already in this collection.
            </Text>
          ) : (
            <View style={styles.stack}>
              {otherSavedItems.map((item) => (
                <SavedItemCard
                  key={item.id}
                  item={item}
                  note="Not in this collection yet"
                  onPress={() => router.push(item.route as Href)}
                  actions={[
                    {
                      label: '＋ Add to collection',
                      tone: 'primary',
                      onPress: () => {
                        toggleSaveItem(item.id, collection.id);
                        showFeedback(`Added “${item.title}” to ${collection.name}`);
                      },
                    },
                  ]}
                />
              ))}
            </View>
          )}
        </View>
      </ScrollView>

      {renameOpen ? (
        <CollectionFormModal
          visible
          mode="rename"
          initialName={collection.name}
          onClose={() => setRenameOpen(false)}
          onSubmit={(name) => {
            renameCollection(collection.id, name);
            setRenameOpen(false);
            showFeedback(`Renamed to “${name}”`);
          }}
        />
      ) : null}

      <SaveCollectionModal
        visible={saveTarget !== null}
        itemId={saveTarget?.id ?? null}
        itemTitle={saveTarget?.title}
        onClose={() => setSaveTarget(null)}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
  },
  content: {
    padding: SPACING.md,
    gap: SPACING.lg,
    paddingBottom: SPACING.xxl,
  },
  backPill: {
    alignSelf: 'flex-start',
    borderWidth: 1,
    borderRadius: RADII.pill,
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.xs + 3,
  },
  backPillText: {
    fontSize: 12,
    fontWeight: '700',
  },
  toast: {
    borderRadius: RADII.md,
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.sm,
  },
  toastText: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: '600',
    textAlign: 'center',
  },
  heroCard: {
    borderRadius: RADII.lg,
    borderWidth: 1,
    padding: SPACING.md,
    gap: SPACING.sm + 2,
  },
  heroTop: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.sm + 4,
  },
  heroEmojiWrap: {
    width: 52,
    height: 52,
    borderRadius: RADII.lg,
    alignItems: 'center',
    justifyContent: 'center',
  },
  heroEmoji: {
    fontSize: 26,
  },
  heroTitleWrap: {
    flex: 1,
    gap: 2,
  },
  kicker: {
    fontSize: 10,
    fontWeight: '700',
    letterSpacing: 0.7,
  },
  title: {
    fontSize: 24,
    fontWeight: '700',
  },
  desc: {
    fontSize: 14,
    lineHeight: 20,
  },
  heroFooter: {
    gap: SPACING.sm,
  },
  heroMeta: {
    fontSize: 12,
    fontWeight: '700',
  },
  renameBtn: {
    alignSelf: 'flex-start',
    borderRadius: RADII.pill,
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.xs + 3,
  },
  renameText: {
    fontSize: 12,
    fontWeight: '700',
  },
  section: {
    gap: SPACING.sm + 2,
  },
  emptyCard: {
    borderRadius: RADII.lg,
    borderWidth: 1,
  },
  stack: {
    gap: SPACING.sm + 2,
  },
  emptyNote: {
    fontSize: 13,
  },
});
