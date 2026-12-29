import { useRouter, type Href } from 'expo-router';
import React, { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';

import { CollectionFormModal } from '@/components/common/CollectionFormModal';
import { SaveCollectionModal } from '@/components/common/SaveCollectionModal';
import { EmptyState } from '@/components/common/StateView';
import { SectionHeading } from '@/components/explore/ExploreCards';
import { HeaderBar } from '@/components/navigation/HeaderBar';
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

type CollectionFormState =
  | { mode: 'create' }
  | { mode: 'rename'; collectionId: string; initialName: string };

export default function SavedScreen() {
  const router = useRouter();
  const { colors } = useTheme();
  const {
    collections,
    products,
    posts,
    reels,
    getAuthor,
    createCollection,
    renameCollection,
    unsaveItem,
  } = usePrototype();

  const [form, setForm] = useState<CollectionFormState | null>(null);
  const [saveTarget, setSaveTarget] = useState<{ id: string; title: string } | null>(null);
  const [feedback, setFeedback] = useState<string | null>(null);

  const showFeedback = (message: string) => {
    setFeedback(message);
    setTimeout(() => setFeedback(null), 2200);
  };

  const resolveContext = { products, posts, reels, getAuthor };
  const savedIds = getUniqueSavedItemIds(collections);
  const savedItems = savedIds
    .map((id) => resolveSavedItem(id, resolveContext))
    .filter((item): item is SavedItem => item !== null);

  const handleFormSubmit = (name: string) => {
    if (!form) return;
    if (form.mode === 'create') {
      createCollection(name);
      showFeedback(`Created “${name}”`);
    } else {
      renameCollection(form.collectionId, name);
      showFeedback(`Renamed to “${name}”`);
    }
    setForm(null);
  };

  return (
    <View style={[styles.screen, { backgroundColor: colors.bgCanvas }]}>
      <HeaderBar title="Saved" subtitle="Collections, products, places, reels & posts" />

      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        {feedback ? (
          <View style={[styles.toast, { backgroundColor: colors.brandNavy }]}>
            <Text style={styles.toastText}>{feedback}</Text>
          </View>
        ) : null}

        <View style={styles.summaryRow}>
          <View
            style={[
              styles.summaryCard,
              { backgroundColor: colors.bgSurface, borderColor: colors.borderSubtle },
            ]}
          >
            <Text style={[styles.summaryCount, { color: colors.textPrimary }]}>
              {savedItems.length}
            </Text>
            <Text style={[styles.summaryLabel, { color: colors.textSecondary }]}>Saved items</Text>
          </View>
          <View
            style={[
              styles.summaryCard,
              { backgroundColor: colors.bgSurface, borderColor: colors.borderSubtle },
            ]}
          >
            <Text style={[styles.summaryCount, { color: colors.textPrimary }]}>
              {collections.length}
            </Text>
            <Text style={[styles.summaryLabel, { color: colors.textSecondary }]}>Collections</Text>
          </View>
        </View>

        <View style={styles.section}>
          <View style={styles.sectionHeadRow}>
            <View style={styles.sectionHeadText}>
              <SectionHeading
                title="Your collections"
                helper="Open a collection, rename it, or add discoveries while saving."
              />
            </View>
            <Pressable
              onPress={() => setForm({ mode: 'create' })}
              accessibilityRole="button"
              accessibilityLabel="Create a new collection"
              style={({ pressed }) => [
                styles.newButton,
                { backgroundColor: colors.brandIndigo, opacity: pressed ? 0.86 : 1 },
              ]}
            >
              <Text style={[styles.newButtonText, { color: colors.textOnPrimary }]}>
                ＋ New
              </Text>
            </Pressable>
          </View>

          {collections.length === 0 ? (
            <View
              style={[
                styles.emptyCard,
                { backgroundColor: colors.bgSurface, borderColor: colors.borderSubtle },
              ]}
            >
              <EmptyState
                title="No collections yet"
                description="Create a collection to organize products, places, reels and posts you want to revisit."
                actionLabel="Create collection"
                onAction={() => setForm({ mode: 'create' })}
              />
            </View>
          ) : (
            <View style={styles.stack}>
              {collections.map((collection) => {
                const items = collection.itemIds
                  .map((itemId) => resolveSavedItem(itemId, resolveContext))
                  .filter((item): item is SavedItem => item !== null);
                const preview = items
                  .slice(0, 2)
                  .map((item) => item.title)
                  .join(' · ');
                return (
                  <View
                    key={collection.id}
                    style={[
                      styles.collectionCard,
                      { backgroundColor: colors.bgSurface, borderColor: colors.borderSubtle },
                    ]}
                  >
                    <Pressable
                      onPress={() => router.push(`/collection/${collection.id}`)}
                      accessibilityRole="button"
                      accessibilityLabel={`Open collection ${collection.name}`}
                      style={({ pressed }) => [styles.collectionMain, { opacity: pressed ? 0.86 : 1 }]}
                    >
                      <View
                        style={[styles.collectionIcon, { backgroundColor: colors.bgIndigoSoft }]}
                      >
                        <Text style={styles.collectionEmoji}>
                          {getCollectionEmoji(collection.name)}
                        </Text>
                      </View>
                      <View style={styles.collectionBody}>
                        <Text
                          style={[styles.collectionTitle, { color: colors.textPrimary }]}
                          numberOfLines={1}
                        >
                          {collection.name}
                        </Text>
                        <Text
                          style={[styles.collectionDesc, { color: colors.textSecondary }]}
                          numberOfLines={1}
                        >
                          {collection.description || 'Your curated KURIVA list'}
                        </Text>
                        <Text
                          style={[styles.collectionMeta, { color: colors.textIndigo }]}
                          numberOfLines={1}
                        >
                          {formatSavedCount(items.length)}
                          {items.length > 0 ? ` · ${preview}` : ' · Empty collection'}
                        </Text>
                      </View>
                      <Text style={[styles.collectionArrow, { color: colors.textIndigo }]}>→</Text>
                    </Pressable>

                    <View
                      style={[styles.collectionActions, { borderTopColor: colors.borderSubtle }]}
                    >
                      <Pressable
                        onPress={() =>
                          setForm({
                            mode: 'rename',
                            collectionId: collection.id,
                            initialName: collection.name,
                          })
                        }
                        accessibilityRole="button"
                        accessibilityLabel={`Rename ${collection.name}`}
                        style={[styles.collectionActionBtn, { backgroundColor: colors.bgMuted }]}
                      >
                        <Text style={[styles.collectionActionText, { color: colors.textSecondary }]}>
                          ✎ Rename
                        </Text>
                      </Pressable>
                      <Pressable
                        onPress={() => router.push(`/collection/${collection.id}`)}
                        accessibilityRole="button"
                        accessibilityLabel={`Open ${collection.name}`}
                        style={[styles.collectionActionBtn, { backgroundColor: colors.bgIndigoSoft }]}
                      >
                        <Text style={[styles.collectionActionText, { color: colors.textIndigo }]}>
                          Open collection →
                        </Text>
                      </Pressable>
                    </View>
                  </View>
                );
              })}
            </View>
          )}
        </View>

        <View style={styles.section}>
          <SectionHeading
            title="All saved items"
            helper="Everything saved across your collections. Unsave an item to remove it from every collection."
          />

          {savedItems.length === 0 ? (
            <View
              style={[
                styles.emptyCard,
                { backgroundColor: colors.bgSurface, borderColor: colors.borderSubtle },
              ]}
            >
              <EmptyState
                title="Nothing saved yet"
                description="Tap Save on a discovery, product, place or reel from Home, Reels or Explore to keep it here."
              />
            </View>
          ) : (
            <View style={styles.stack}>
              {savedItems.map((item) => {
                const inCollections = collections.filter((collection) =>
                  collection.itemIds.includes(item.id),
                );
                const note =
                  inCollections.length === 1
                    ? `In ${inCollections[0]?.name ?? '1 collection'}`
                    : `In ${inCollections.length} collections`;
                return (
                  <SavedItemCard
                    key={item.id}
                    item={item}
                    note={note}
                    onPress={() => router.push(item.route as Href)}
                    actions={[
                      {
                        label: 'Collections',
                        tone: 'primary',
                        onPress: () => setSaveTarget({ id: item.id, title: item.title }),
                      },
                      {
                        label: 'Unsave',
                        tone: 'danger',
                        onPress: () => {
                          unsaveItem(item.id);
                          showFeedback(`Removed “${item.title}” from Saved`);
                        },
                      },
                    ]}
                  />
                );
              })}
            </View>
          )}
        </View>
      </ScrollView>

      {form ? (
        <CollectionFormModal
          visible
          mode={form.mode}
          initialName={form.mode === 'rename' ? form.initialName : ''}
          onClose={() => setForm(null)}
          onSubmit={handleFormSubmit}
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
  summaryRow: {
    flexDirection: 'row',
    gap: SPACING.sm,
  },
  summaryCard: {
    flex: 1,
    borderWidth: 1,
    borderRadius: RADII.lg,
    padding: SPACING.md,
    gap: 2,
  },
  summaryCount: {
    fontSize: 22,
    fontWeight: '700',
  },
  summaryLabel: {
    fontSize: 12,
    fontWeight: '600',
  },
  section: {
    gap: SPACING.sm + 2,
  },
  sectionHeadRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: SPACING.sm,
  },
  sectionHeadText: {
    flex: 1,
  },
  newButton: {
    borderRadius: RADII.pill,
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.sm,
  },
  newButtonText: {
    fontSize: 12,
    fontWeight: '700',
  },
  emptyCard: {
    borderRadius: RADII.lg,
    borderWidth: 1,
  },
  stack: {
    gap: SPACING.sm + 2,
  },
  collectionCard: {
    borderRadius: RADII.lg,
    borderWidth: 1,
    overflow: 'hidden',
  },
  collectionMain: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.sm + 2,
    padding: SPACING.sm + 4,
  },
  collectionIcon: {
    width: 42,
    height: 42,
    borderRadius: RADII.md,
    alignItems: 'center',
    justifyContent: 'center',
  },
  collectionEmoji: {
    fontSize: 20,
  },
  collectionBody: {
    flex: 1,
    gap: 2,
  },
  collectionTitle: {
    fontSize: 15,
    fontWeight: '700',
  },
  collectionDesc: {
    fontSize: 12,
  },
  collectionMeta: {
    fontSize: 11,
    fontWeight: '700',
  },
  collectionArrow: {
    fontSize: 17,
    fontWeight: '700',
  },
  collectionActions: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: SPACING.sm,
    paddingHorizontal: SPACING.sm + 4,
    paddingVertical: SPACING.sm,
    borderTopWidth: StyleSheet.hairlineWidth,
  },
  collectionActionBtn: {
    paddingHorizontal: SPACING.sm + 2,
    paddingVertical: 6,
    borderRadius: RADII.pill,
  },
  collectionActionText: {
    fontSize: 12,
    fontWeight: '700',
  },
});
