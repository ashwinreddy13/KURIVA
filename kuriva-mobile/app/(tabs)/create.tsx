import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';

import { Button } from '@/components/common/Button';
import { HeaderBar } from '@/components/navigation/HeaderBar';
import { CATEGORIES, type CategorySlug } from '@/constants/categories';
import { RADII, SPACING } from '@/constants/theme';
import { usePrototype } from '@/context/PrototypeContext';
import { useTheme } from '@/hooks/useTheme';
import type { DiscoveryKind } from '@/types/domain';

const KINDS: { key: DiscoveryKind; label: string }[] = [
  { key: 'editorial', label: 'Editorial' },
  { key: 'place', label: 'Place / Stay' },
  { key: 'service', label: 'Experience' },
  { key: 'product', label: 'Product' },
];

export default function CreateScreen() {
  const router = useRouter();
  const { colors } = useTheme();
  const { createDiscoveryPost } = usePrototype();

  const [title, setTitle] = useState('');
  const [caption, setCaption] = useState('');
  const [locationLabel, setLocationLabel] = useState('');
  const [category, setCategory] = useState<CategorySlug>('lifestyle');
  const [kind, setKind] = useState<DiscoveryKind>('place');
  const [error, setError] = useState<string | null>(null);

  const handlePublish = () => {
    if (!title.trim() || !caption.trim()) {
      setError('Please enter both a headline and a short recommendation note.');
      return;
    }
    setError(null);
    createDiscoveryPost({ title, caption, category, kind, locationLabel });
    setTitle('');
    setCaption('');
    setLocationLabel('');
    router.replace('/(tabs)');
  };

  return (
    <View style={[styles.screen, { backgroundColor: colors.bgCanvas }]}>
      <HeaderBar title="Create Discovery" subtitle="Share a product, place, or recommendation" />

      <ScrollView contentContainerStyle={styles.content}>
        <Text style={[styles.label, { color: colors.textPrimary }]}>Type</Text>
        <View style={styles.chipRow}>
          {KINDS.map((item) => {
            const active = kind === item.key;
            return (
              <Pressable
                key={item.key}
                onPress={() => setKind(item.key)}
                style={[
                  styles.chip,
                  {
                    backgroundColor: active ? colors.brandIndigo : colors.bgSurface,
                    borderColor: active ? colors.brandIndigo : colors.borderSubtle,
                  },
                ]}
              >
                <Text
                  style={[
                    styles.chipText,
                    { color: active ? colors.textOnPrimary : colors.textPrimary },
                  ]}
                >
                  {item.label}
                </Text>
              </Pressable>
            );
          })}
        </View>

        <Text style={[styles.label, { color: colors.textPrimary }]}>Category</Text>
        <View style={styles.chipRow}>
          {CATEGORIES.map((cat) => {
            const active = category === cat.slug;
            return (
              <Pressable
                key={cat.slug}
                onPress={() => setCategory(cat.slug)}
                style={[
                  styles.chip,
                  {
                    backgroundColor: active ? colors.brandCoral : colors.bgSurface,
                    borderColor: active ? colors.brandCoral : colors.borderSubtle,
                  },
                ]}
              >
                <Text
                  style={[
                    styles.chipText,
                    { color: active ? colors.textOnPrimary : colors.textPrimary },
                  ]}
                >
                  {cat.label}
                </Text>
              </Pressable>
            );
          })}
        </View>

        <Text style={[styles.label, { color: colors.textPrimary }]}>Headline</Text>
        <TextInput
          value={title}
          onChangeText={setTitle}
          placeholder="e.g., Quiet rooftop bakery in Bandra..."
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

        <Text style={[styles.label, { color: colors.textPrimary }]}>Why you recommend it</Text>
        <TextInput
          value={caption}
          onChangeText={setCaption}
          placeholder="Share honest context, what stood out, and who it's great for..."
          placeholderTextColor={colors.textTertiary}
          multiline
          numberOfLines={4}
          style={[
            styles.input,
            styles.multiline,
            {
              backgroundColor: colors.bgSurface,
              borderColor: colors.borderStrong,
              color: colors.textPrimary,
            },
          ]}
        />

        <Text style={[styles.label, { color: colors.textPrimary }]}>Location (optional)</Text>
        <TextInput
          value={locationLabel}
          onChangeText={setLocationLabel}
          placeholder="e.g., Bengaluru or Online"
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

        {error ? <Text style={[styles.error, { color: colors.textCoral }]}>{error}</Text> : null}

        <Button label="Publish Discovery (Local Prototype)" onPress={handlePublish} />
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
    gap: SPACING.sm + 4,
    paddingBottom: SPACING.xxl,
  },
  label: {
    fontSize: 14,
    fontWeight: '700',
    marginTop: SPACING.xs,
  },
  chipRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: SPACING.sm,
  },
  chip: {
    paddingHorizontal: SPACING.sm + 6,
    paddingVertical: SPACING.xs + 4,
    borderRadius: RADII.pill,
    borderWidth: 1,
  },
  chipText: {
    fontSize: 13,
    fontWeight: '600',
  },
  input: {
    borderWidth: 1,
    borderRadius: RADII.md,
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.sm + 4,
    fontSize: 15,
  },
  multiline: {
    minHeight: 100,
    textAlignVertical: 'top',
  },
  error: {
    fontSize: 13,
    fontWeight: '600',
  },
});
