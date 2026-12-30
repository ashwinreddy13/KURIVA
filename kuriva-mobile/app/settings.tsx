import { useRouter } from 'expo-router';
import React from 'react';
import { Image, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';

import { Button } from '@/components/common/Button';
import { RADII, SPACING } from '@/constants/theme';
import { usePrototype } from '@/context/PrototypeContext';
import { useTheme } from '@/hooks/useTheme';

export default function SettingsScreen() {
  const router = useRouter();
  const { colors, isDark, toggleTheme } = useTheme();
  const { currentProfile, collections, posts } = usePrototype();

  return (
    <ScrollView
      style={[styles.screen, { backgroundColor: colors.bgCanvas }]}
      contentContainerStyle={styles.content}
    >
      <View
        style={[
          styles.card,
          { backgroundColor: colors.bgSurface, borderColor: colors.borderSubtle },
        ]}
      >
        <View style={styles.accountRow}>
          <Image
            source={require('../assets/avatar-maya.png')}
            accessibilityLabel="Demo profile image"
            style={styles.avatar}
          />
          <View style={styles.accountCopy}>
            <Text style={[styles.name, { color: colors.textPrimary }]}>
              {currentProfile.displayName}
            </Text>
            <Text style={[styles.handle, { color: colors.textTertiary }]}>
              @{currentProfile.username}
            </Text>
            <View style={[styles.typePill, { backgroundColor: colors.bgIndigoSoft }]}>
              <Text style={[styles.typeText, { color: colors.textIndigo }]}>
                {currentProfile.accountType} account · Demo
              </Text>
            </View>
          </View>
        </View>
      </View>

      <View style={styles.section}>
        <Text style={[styles.sectionTitle, { color: colors.textPrimary }]}>Appearance</Text>
        <View
          style={[
            styles.card,
            { backgroundColor: colors.bgSurface, borderColor: colors.borderSubtle },
          ]}
        >
          <Text style={[styles.cardText, { color: colors.textSecondary }]}>
            Currently using {isDark ? 'dark' : 'light'} theme. Your preference applies across
            KURIVA for this session.
          </Text>
          <Button
            label={isDark ? 'Switch to Light Theme' : 'Switch to Dark Theme'}
            onPress={toggleTheme}
            variant="secondary"
          />
        </View>
      </View>

      <View style={styles.section}>
        <Text style={[styles.sectionTitle, { color: colors.textPrimary }]}>Prototype data</Text>
        <View
          style={[
            styles.card,
            { backgroundColor: colors.bgSurface, borderColor: colors.borderSubtle },
          ]}
        >
          <View style={styles.infoRow}>
            <Text style={[styles.infoLabel, { color: colors.textSecondary }]}>Posts</Text>
            <Text style={[styles.infoValue, { color: colors.textPrimary }]}>{posts.length}</Text>
          </View>
          <View style={[styles.divider, { backgroundColor: colors.borderSubtle }]} />
          <View style={styles.infoRow}>
            <Text style={[styles.infoLabel, { color: colors.textSecondary }]}>Collections</Text>
            <Text style={[styles.infoValue, { color: colors.textPrimary }]}>
              {collections.length}
            </Text>
          </View>
          <Text style={[styles.cardText, { color: colors.textSecondary }]}>
            This is a local prototype. Profile edits and saved collections stay on this device;
            publishing and messages are simulated and never sent to a server.
          </Text>
        </View>
      </View>

      <View style={styles.section}>
        <Text style={[styles.sectionTitle, { color: colors.textPrimary }]}>Shortcuts</Text>
        <Pressable
          onPress={() => router.push('/(tabs)/saved')}
          accessibilityRole="button"
          accessibilityLabel="Open saved content"
          style={[
            styles.linkRow,
            { backgroundColor: colors.bgSurface, borderColor: colors.borderSubtle },
          ]}
        >
          <Text style={[styles.linkText, { color: colors.textPrimary }]}>★ Saved content</Text>
          <Text style={[styles.linkArrow, { color: colors.textIndigo }]}>→</Text>
        </Pressable>
        <Pressable
          onPress={() => router.push('/(tabs)/profile')}
          accessibilityRole="button"
          accessibilityLabel="Back to profile"
          style={[
            styles.linkRow,
            { backgroundColor: colors.bgSurface, borderColor: colors.borderSubtle },
          ]}
        >
          <Text style={[styles.linkText, { color: colors.textPrimary }]}>
            ☺ Back to profile
          </Text>
          <Text style={[styles.linkArrow, { color: colors.textIndigo }]}>→</Text>
        </Pressable>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1 },
  content: {
    padding: SPACING.md,
    gap: SPACING.md,
    paddingBottom: SPACING.xxl,
  },
  section: { gap: SPACING.sm },
  sectionTitle: { fontSize: 15, fontWeight: '700' },
  card: {
    borderRadius: RADII.lg,
    borderWidth: 1,
    padding: SPACING.md,
    gap: SPACING.sm + 2,
  },
  accountRow: { flexDirection: 'row', alignItems: 'center', gap: SPACING.md },
  avatar: { width: 54, height: 54, borderRadius: RADII.pill },
  accountCopy: { flex: 1, gap: 2 },
  name: { fontSize: 17, fontWeight: '700' },
  handle: { fontSize: 12, fontWeight: '600' },
  typePill: {
    alignSelf: 'flex-start',
    marginTop: 4,
    paddingHorizontal: SPACING.sm + 2,
    paddingVertical: 3,
    borderRadius: RADII.pill,
  },
  typeText: { fontSize: 11, fontWeight: '700' },
  cardText: { fontSize: 13, lineHeight: 19 },
  infoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  infoLabel: { fontSize: 13, fontWeight: '600' },
  infoValue: { fontSize: 14, fontWeight: '700' },
  divider: { height: StyleSheet.hairlineWidth },
  linkRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderWidth: 1,
    borderRadius: RADII.md,
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.sm + 4,
  },
  linkText: { fontSize: 14, fontWeight: '700' },
  linkArrow: { fontSize: 16, fontWeight: '700' },
});
