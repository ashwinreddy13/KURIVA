import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';

import { Button } from '@/components/common/Button';
import { CATEGORIES, type CategorySlug } from '@/constants/categories';
import { RADII, SPACING } from '@/constants/theme';
import { usePrototype } from '@/context/PrototypeContext';
import { useTheme } from '@/hooks/useTheme';
import type { DiscoveryKind } from '@/types/domain';

const KINDS: { key: DiscoveryKind; label: string; emoji: string }[] = [
  { key: 'place', label: 'Place / Stay', emoji: '📍' },
  { key: 'product', label: 'Product', emoji: '🛍️' },
  { key: 'service', label: 'Experience', emoji: '✨' },
  { key: 'editorial', label: 'Editorial', emoji: '📝' },
];

const DEMO_MEDIA = [
  { id: 'courtyard', label: 'Courtyard morning', emoji: '🌿', tone: '#E7F6EF' },
  { id: 'linen', label: 'Linen detail', emoji: '🧥', tone: '#ECEAFF' },
  { id: 'coffee', label: 'Coffee pour', emoji: '☕', tone: '#FFF0EC' },
  { id: 'desk', label: 'Desk audio', emoji: '🎧', tone: '#EFEFF7' },
  { id: 'stoneware', label: 'Stoneware', emoji: '🏺', tone: '#F3ECFF' },
];

export default function CreateScreen() {
  const router = useRouter();
  const { colors } = useTheme();
  const { createDiscoveryPost } = usePrototype();

  const [mediaId, setMediaId] = useState<string | null>(null);
  const [uploaded, setUploaded] = useState(false);
  const [title, setTitle] = useState('');
  const [caption, setCaption] = useState('');
  const [category, setCategory] = useState<CategorySlug>('lifestyle');
  const [kind, setKind] = useState<DiscoveryKind>('place');
  const [locationLabel, setLocationLabel] = useState('');
  const [partnerName, setPartnerName] = useState('');
  const [partnerDetail, setPartnerDetail] = useState('');
  const [partnerLink, setPartnerLink] = useState('');
  const [error, setError] = useState<string | null>(null);

  const selectedMedia = uploaded
    ? { id: 'upload', label: 'Uploaded demo visual', emoji: '🖼️', tone: '#E4E3F0' }
    : DEMO_MEDIA.find((item) => item.id === mediaId) ?? null;
  const selectedKind = KINDS.find((item) => item.key === kind) ?? KINDS[0];
  const selectedCategory = CATEGORIES.find((item) => item.slug === category);

  const partnerNameLabel =
    kind === 'product'
      ? 'Product name'
      : kind === 'place'
        ? 'Place / stay name'
        : kind === 'service'
          ? 'Experience / business name'
          : 'Partner or reference (optional)';
  const partnerDetailLabel =
    kind === 'product'
      ? 'Price or key product detail'
      : kind === 'place'
        ? 'Price, address or key stay detail'
        : 'Price, location or key detail';

  const handlePublish = () => {
    if (!selectedMedia) {
      setError('Choose a demo media tile or use the upload placeholder.');
      return;
    }
    if (!title.trim() || !caption.trim()) {
      setError('Please enter both a title and a description.');
      return;
    }
    setError(null);
    createDiscoveryPost({
      title,
      caption,
      category,
      kind,
      locationLabel,
      heroTone: selectedMedia.tone,
      heroEmoji: selectedMedia.emoji,
      mediaLabel: selectedMedia.label,
      partnerName,
      partnerDetail,
      partnerLink,
    });
    setUploaded(false);
    setMediaId(null);
    setTitle('');
    setCaption('');
    setLocationLabel('');
    setPartnerName('');
    setPartnerDetail('');
    setPartnerLink('');
    setCategory('lifestyle');
    setKind('place');
    router.replace('/(tabs)');
  };

  return (
    <ScrollView
      style={[styles.screen, { backgroundColor: colors.bgCanvas }]}
      contentContainerStyle={styles.content}
      keyboardShouldPersistTaps="handled"
      showsVerticalScrollIndicator={false}
    >
      <Text style={[styles.intro, { color: colors.textSecondary }]}>
        Share a discovery with the KURIVA community. Publishing is simulated and appears in
        your Home feed on this device.
      </Text>

      <View style={styles.section}>
        <Text style={[styles.label, { color: colors.textPrimary }]}>Discovery media</Text>
        <Text style={[styles.helper, { color: colors.textSecondary }]}>
          Upload a placeholder or pick one of the demo visuals.
        </Text>

        <Pressable
          onPress={() => {
            setUploaded(true);
            setMediaId('upload');
          }}
          accessibilityRole="button"
          accessibilityLabel="Use upload placeholder"
          accessibilityState={{ selected: uploaded }}
          style={[
            styles.uploadTile,
            {
              backgroundColor: uploaded ? colors.bgIndigoSoft : colors.bgSurface,
              borderColor: uploaded ? colors.brandIndigo : colors.borderStrong,
            },
          ]}
        >
          <View
            style={[
              styles.uploadIcon,
              { backgroundColor: uploaded ? colors.brandIndigo : colors.bgMuted },
            ]}
          >
            <Text
              style={[
                styles.uploadIconText,
                { color: uploaded ? colors.textOnPrimary : colors.textIndigo },
              ]}
            >
              ＋
            </Text>
          </View>
          <View style={styles.uploadCopy}>
            <Text style={[styles.uploadTitle, { color: colors.textPrimary }]}>
              {uploaded ? 'Demo upload attached' : 'Upload photo or video'}
            </Text>
            <Text style={[styles.uploadSub, { color: colors.textSecondary }]}>
              {uploaded
                ? 'Placeholder media ready for preview'
                : 'Upload placeholder · no real file is sent'}
            </Text>
          </View>
          <Text style={[styles.uploadCheck, { color: colors.textIndigo }]}>
            {uploaded ? '✓' : '→'}
          </Text>
        </Pressable>

        <View style={styles.mediaGrid}>
          {DEMO_MEDIA.map((item) => {
            const active = !uploaded && mediaId === item.id;
            return (
              <Pressable
                key={item.id}
                onPress={() => {
                  setUploaded(false);
                  setMediaId(item.id);
                }}
                accessibilityRole="button"
                accessibilityLabel={`Select demo media ${item.label}`}
                accessibilityState={{ selected: active }}
                style={[
                  styles.mediaTile,
                  {
                    backgroundColor: item.tone,
                    borderColor: active ? colors.brandIndigo : colors.borderSubtle,
                  },
                  active ? styles.mediaTileActive : null,
                ]}
              >
                <Text style={styles.mediaEmoji}>{item.emoji}</Text>
                <Text
                  style={[
                    styles.mediaLabel,
                    { color: active ? colors.textIndigo : colors.textSecondary },
                  ]}
                  numberOfLines={1}
                >
                  {item.label}
                </Text>
                {active ? (
                  <View style={[styles.selectedDot, { backgroundColor: colors.brandIndigo }]}>
                    <Text style={styles.selectedDotText}>✓</Text>
                  </View>
                ) : null}
              </Pressable>
            );
          })}
        </View>
      </View>

      <Text style={[styles.label, { color: colors.textPrimary }]}>Title</Text>
      <TextInput
        value={title}
        onChangeText={setTitle}
        placeholder="e.g., Quiet rooftop bakery in Bandra..."
        placeholderTextColor={colors.textTertiary}
        accessibilityLabel="Discovery title"
        style={[
          styles.input,
          {
            backgroundColor: colors.bgSurface,
            borderColor: colors.borderStrong,
            color: colors.textPrimary,
          },
        ]}
      />

      <Text style={[styles.label, { color: colors.textPrimary }]}>Description</Text>
      <TextInput
        value={caption}
        onChangeText={setCaption}
        placeholder="Share honest context, what stood out, and who it's great for..."
        placeholderTextColor={colors.textTertiary}
        multiline
        numberOfLines={4}
        accessibilityLabel="Discovery description"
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

      <View style={styles.section}>
        <Text style={[styles.label, { color: colors.textPrimary }]}>Category</Text>
        <View style={styles.chipRow}>
          {CATEGORIES.map((cat) => {
            const active = category === cat.slug;
            return (
              <Pressable
                key={cat.slug}
                onPress={() => setCategory(cat.slug)}
                accessibilityRole="button"
                accessibilityState={{ selected: active }}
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
                  {cat.emoji} {cat.label}
                </Text>
              </Pressable>
            );
          })}
        </View>
      </View>

      <View style={styles.section}>
        <Text style={[styles.label, { color: colors.textPrimary }]}>Discovery type</Text>
        <View style={styles.chipRow}>
          {KINDS.map((item) => {
            const active = kind === item.key;
            return (
              <Pressable
                key={item.key}
                onPress={() => setKind(item.key)}
                accessibilityRole="button"
                accessibilityState={{ selected: active }}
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
                  {item.emoji} {item.label}
                </Text>
              </Pressable>
            );
          })}
        </View>
      </View>

      <View style={styles.section}>
        <Text style={[styles.label, { color: colors.textPrimary }]}>
          Product or place information
        </Text>
        <Text style={[styles.helper, { color: colors.textSecondary }]}>
          Optional context for the place or product you are recommending.
        </Text>

        <Text style={[styles.subLabel, { color: colors.textSecondary }]}>
          Location (optional)
        </Text>
        <TextInput
          value={locationLabel}
          onChangeText={setLocationLabel}
          placeholder="e.g., Bengaluru or Online"
          placeholderTextColor={colors.textTertiary}
          accessibilityLabel="Location"
          style={[
            styles.input,
            {
              backgroundColor: colors.bgSurface,
              borderColor: colors.borderStrong,
              color: colors.textPrimary,
            },
          ]}
        />

        <Text style={[styles.subLabel, { color: colors.textSecondary }]}>{partnerNameLabel}</Text>
        <TextInput
          value={partnerName}
          onChangeText={setPartnerName}
          placeholder={
            kind === 'product'
              ? 'e.g., Hand-thrown stoneware cup'
              : kind === 'place'
                ? 'e.g., Kaveri Courtyard Stay'
                : 'e.g., Solaris Coffee Lab'
          }
          placeholderTextColor={colors.textTertiary}
          accessibilityLabel={partnerNameLabel}
          style={[
            styles.input,
            {
              backgroundColor: colors.bgSurface,
              borderColor: colors.borderStrong,
              color: colors.textPrimary,
            },
          ]}
        />

        <Text style={[styles.subLabel, { color: colors.textSecondary }]}>
          {partnerDetailLabel}
        </Text>
        <TextInput
          value={partnerDetail}
          onChangeText={setPartnerDetail}
          placeholder={
            kind === 'product' ? 'e.g., ₹2,150 · small-batch' : 'e.g., ₹11,400 / 2 nights'
          }
          placeholderTextColor={colors.textTertiary}
          accessibilityLabel={partnerDetailLabel}
          style={[
            styles.input,
            {
              backgroundColor: colors.bgSurface,
              borderColor: colors.borderStrong,
              color: colors.textPrimary,
            },
          ]}
        />

        <Text style={[styles.subLabel, { color: colors.textSecondary }]}>
          External partner link (demo field)
        </Text>
        <TextInput
          value={partnerLink}
          onChangeText={setPartnerLink}
          autoCapitalize="none"
          autoCorrect={false}
          keyboardType="url"
          placeholder="https://partner.example/your-find"
          placeholderTextColor={colors.textTertiary}
          accessibilityLabel="External partner link"
          style={[
            styles.input,
            {
              backgroundColor: colors.bgSurface,
              borderColor: colors.borderStrong,
              color: colors.textPrimary,
            },
          ]}
        />
        <Text style={[styles.helper, { color: colors.textTertiary }]}>
          Demo field only — this link is shown in the preview and is never opened or sent.
        </Text>
      </View>

      <View style={styles.section}>
        <View style={styles.previewHeadingRow}>
          <Text style={[styles.label, { color: colors.textPrimary }]}>Preview</Text>
          <View style={[styles.previewBadge, { backgroundColor: colors.bgIndigoSoft }]}>
            <Text style={[styles.previewBadgeText, { color: colors.textIndigo }]}>
              LIVE PREVIEW
            </Text>
          </View>
        </View>

        <View
          style={[
            styles.previewCard,
            { backgroundColor: colors.bgSurface, borderColor: colors.borderSubtle },
          ]}
        >
          <View
            style={[
              styles.previewMedia,
              { backgroundColor: selectedMedia ? selectedMedia.tone : colors.bgMuted },
            ]}
          >
            <Text style={styles.previewEmoji}>{selectedMedia?.emoji ?? '🖼️'}</Text>
            <Text style={[styles.previewMediaLabel, { color: colors.textSecondary }]}>
              {selectedMedia ? selectedMedia.label : 'Choose or upload media'}
            </Text>
          </View>
          <View style={styles.previewBody}>
            <View style={styles.previewTags}>
              <View style={[styles.previewTag, { backgroundColor: colors.bgMuted }]}>
                <Text style={[styles.previewTagText, { color: colors.textIndigo }]}>
                  {selectedCategory?.label ?? category}
                </Text>
              </View>
              <View style={[styles.previewTag, { backgroundColor: colors.bgIndigoSoft }]}>
                <Text style={[styles.previewTagText, { color: colors.textIndigo }]}>
                  {selectedKind?.label ?? kind}
                </Text>
              </View>
            </View>

            <Text
              style={[
                styles.previewTitle,
                { color: title.trim() ? colors.textPrimary : colors.textTertiary },
              ]}
            >
              {title.trim() || 'Your discovery title'}
            </Text>
            <Text
              style={[
                styles.previewCaption,
                { color: caption.trim() ? colors.textSecondary : colors.textTertiary },
              ]}
              numberOfLines={4}
            >
              {caption.trim() || 'Your description will appear here.'}
            </Text>

            {partnerName.trim() ||
            partnerDetail.trim() ||
            partnerLink.trim() ||
            locationLabel.trim() ? (
              <View
                style={[
                  styles.previewInfoBox,
                  { backgroundColor: colors.bgMuted, borderColor: colors.borderSubtle },
                ]}
              >
                {partnerName.trim() ? (
                  <Text style={[styles.previewInfoTitle, { color: colors.textPrimary }]}>
                    {partnerName.trim()}
                  </Text>
                ) : null}
                {partnerDetail.trim() || locationLabel.trim() ? (
                  <Text style={[styles.previewInfoMeta, { color: colors.textSecondary }]}>
                    {[partnerDetail.trim(), locationLabel.trim()].filter(Boolean).join(' · ')}
                  </Text>
                ) : null}
                {partnerLink.trim() ? (
                  <Text
                    style={[styles.previewLink, { color: colors.textIndigo }]}
                    numberOfLines={1}
                  >
                    ↗ Demo partner link: {partnerLink.trim()}
                  </Text>
                ) : null}
              </View>
            ) : null}

            <Text style={[styles.previewAuthor, { color: colors.textTertiary }]}>
              Posted by you · Demo preview
            </Text>
          </View>
        </View>
      </View>

      {error ? <Text style={[styles.error, { color: colors.textCoral }]}>{error}</Text> : null}

      <Button label="Publish Discovery (Simulated)" onPress={handlePublish} />
    </ScrollView>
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
  intro: {
    fontSize: 13,
    lineHeight: 19,
  },
  section: {
    gap: SPACING.sm,
  },
  label: {
    fontSize: 15,
    fontWeight: '700',
  },
  subLabel: {
    fontSize: 12,
    fontWeight: '700',
    marginTop: 2,
  },
  helper: {
    fontSize: 12,
    lineHeight: 17,
  },
  uploadTile: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.sm + 2,
    borderWidth: 1,
    borderStyle: 'dashed',
    borderRadius: RADII.lg,
    padding: SPACING.sm + 4,
  },
  uploadIcon: {
    width: 38,
    height: 38,
    borderRadius: RADII.pill,
    alignItems: 'center',
    justifyContent: 'center',
  },
  uploadIconText: { fontSize: 20, fontWeight: '700', lineHeight: 22 },
  uploadCopy: { flex: 1, gap: 1 },
  uploadTitle: { fontSize: 13, fontWeight: '700' },
  uploadSub: { fontSize: 11 },
  uploadCheck: { fontSize: 16, fontWeight: '700' },
  mediaGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: SPACING.sm,
  },
  mediaTile: {
    width: '31.5%',
    minHeight: 84,
    borderWidth: 1,
    borderRadius: RADII.md,
    alignItems: 'center',
    justifyContent: 'center',
    padding: SPACING.xs,
    gap: 4,
    position: 'relative',
  },
  mediaTileActive: {
    borderWidth: 2,
  },
  mediaEmoji: { fontSize: 24 },
  mediaLabel: { fontSize: 10, fontWeight: '700', textAlign: 'center' },
  selectedDot: {
    position: 'absolute',
    top: 5,
    right: 5,
    width: 17,
    height: 17,
    borderRadius: RADII.pill,
    alignItems: 'center',
    justifyContent: 'center',
  },
  selectedDotText: { color: '#FFFFFF', fontSize: 9, fontWeight: '700' },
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
  previewHeadingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  previewBadge: {
    paddingHorizontal: SPACING.sm,
    paddingVertical: 3,
    borderRadius: RADII.pill,
  },
  previewBadgeText: { fontSize: 9, fontWeight: '700', letterSpacing: 0.6 },
  previewCard: {
    borderRadius: RADII.lg,
    borderWidth: 1,
    overflow: 'hidden',
  },
  previewMedia: {
    paddingVertical: SPACING.lg,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 4,
    minHeight: 110,
  },
  previewEmoji: { fontSize: 36 },
  previewMediaLabel: { fontSize: 11, fontWeight: '700' },
  previewBody: { padding: SPACING.md, gap: SPACING.xs + 2 },
  previewTags: { flexDirection: 'row', flexWrap: 'wrap', gap: SPACING.xs + 2 },
  previewTag: {
    paddingHorizontal: SPACING.sm,
    paddingVertical: 3,
    borderRadius: RADII.pill,
  },
  previewTagText: { fontSize: 10, fontWeight: '700', textTransform: 'capitalize' },
  previewTitle: { fontSize: 17, fontWeight: '700', lineHeight: 22 },
  previewCaption: { fontSize: 13, lineHeight: 19 },
  previewInfoBox: {
    borderWidth: 1,
    borderRadius: RADII.md,
    padding: SPACING.sm + 2,
    gap: 2,
    marginTop: 2,
  },
  previewInfoTitle: { fontSize: 13, fontWeight: '700' },
  previewInfoMeta: { fontSize: 12 },
  previewLink: { fontSize: 11, fontWeight: '700' },
  previewAuthor: { fontSize: 11, marginTop: 2 },
  error: {
    fontSize: 13,
    fontWeight: '600',
  },
});
