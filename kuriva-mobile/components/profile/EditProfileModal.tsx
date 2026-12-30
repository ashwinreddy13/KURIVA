import React, { useState } from 'react';
import {
  Image,
  KeyboardAvoidingView,
  Modal,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';

import { Button } from '@/components/common/Button';
import { RADII, SPACING } from '@/constants/theme';
import { usePrototype } from '@/context/PrototypeContext';
import { useTheme } from '@/hooks/useTheme';
import type { Profile, ProfileAccountType } from '@/types/domain';

const ACCOUNT_TYPES: ProfileAccountType[] = ['User', 'Creator', 'Business'];
const AVATAR_ACCENTS = ['#3A2FD0', '#1E6B52', '#D84727', '#6B4EFF', '#14122B'];

interface EditProfileModalProps {
  profile: Profile;
  onClose: () => void;
}

export function EditProfileModal({ profile, onClose }: EditProfileModalProps) {
  const { colors } = useTheme();
  const { updateCurrentProfile } = usePrototype();
  const [displayName, setDisplayName] = useState(profile.displayName);
  const [username, setUsername] = useState(profile.username);
  const [bio, setBio] = useState(profile.bio);
  const [accountType, setAccountType] = useState<ProfileAccountType>(profile.accountType);
  const [avatarBg, setAvatarBg] = useState(profile.avatarBg);
  const [error, setError] = useState<string | null>(null);

  const handleSave = () => {
    if (!displayName.trim() || !username.trim()) {
      setError('Add a display name and username to save your profile.');
      return;
    }
    updateCurrentProfile({
      displayName,
      username,
      bio,
      accountType,
      avatarBg,
    });
    onClose();
  };

  return (
    <Modal visible transparent animationType="slide" onRequestClose={onClose}>
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        style={styles.keyboardWrap}
      >
        <View style={styles.scrim}>
          <Pressable style={StyleSheet.absoluteFill} onPress={onClose} />
          <View
            style={[
              styles.sheet,
              { backgroundColor: colors.bgSurface, borderColor: colors.borderSubtle },
            ]}
          >
            <View style={styles.header}>
              <View>
                <Text style={[styles.title, { color: colors.textPrimary }]}>Edit profile</Text>
                <Text style={[styles.helper, { color: colors.textSecondary }]}>
                  Demo account details stay on this device.
                </Text>
              </View>
              <Pressable onPress={onClose} accessibilityRole="button" accessibilityLabel="Close">
                <Text style={[styles.cancel, { color: colors.textSecondary }]}>Cancel</Text>
              </Pressable>
            </View>

            <ScrollView
              contentContainerStyle={styles.form}
              keyboardShouldPersistTaps="handled"
              showsVerticalScrollIndicator={false}
            >
              <View style={styles.avatarRow}>
                <Image
                  source={require('../../assets/avatar-maya.png')}
                  accessibilityLabel="Demo profile image"
                  style={[styles.avatarImage, { backgroundColor: avatarBg }]}
                />
                <View style={styles.avatarCopy}>
                  <Text style={[styles.fieldLabel, { color: colors.textPrimary }]}>
                    Profile accent
                  </Text>
                  <View style={styles.swatchRow}>
                    {AVATAR_ACCENTS.map((accent) => {
                      const active = accent === avatarBg;
                      return (
                        <Pressable
                          key={accent}
                          onPress={() => setAvatarBg(accent)}
                          accessibilityRole="button"
                          accessibilityLabel={`Use accent ${accent}`}
                          style={[
                            styles.swatch,
                            { backgroundColor: accent },
                            active
                              ? { borderColor: colors.textPrimary, borderWidth: 2 }
                              : null,
                          ]}
                        />
                      );
                    })}
                  </View>
                  <Text style={[styles.avatarHint, { color: colors.textTertiary }]}>
                    Demo image placeholder
                  </Text>
                </View>
              </View>

              <Text style={[styles.fieldLabel, { color: colors.textPrimary }]}>Name</Text>
              <TextInput
                value={displayName}
                onChangeText={setDisplayName}
                placeholder="Display name"
                placeholderTextColor={colors.textTertiary}
                accessibilityLabel="Display name"
                style={[
                  styles.input,
                  {
                    backgroundColor: colors.bgMuted,
                    borderColor: colors.borderStrong,
                    color: colors.textPrimary,
                  },
                ]}
              />

              <Text style={[styles.fieldLabel, { color: colors.textPrimary }]}>Username</Text>
              <TextInput
                value={username}
                onChangeText={setUsername}
                autoCapitalize="none"
                autoCorrect={false}
                placeholder="username"
                placeholderTextColor={colors.textTertiary}
                accessibilityLabel="Username"
                style={[
                  styles.input,
                  {
                    backgroundColor: colors.bgMuted,
                    borderColor: colors.borderStrong,
                    color: colors.textPrimary,
                  },
                ]}
              />

              <Text style={[styles.fieldLabel, { color: colors.textPrimary }]}>Short bio</Text>
              <TextInput
                value={bio}
                onChangeText={setBio}
                multiline
                numberOfLines={3}
                placeholder="What do you like to discover and share?"
                placeholderTextColor={colors.textTertiary}
                accessibilityLabel="Short bio"
                style={[
                  styles.input,
                  styles.multiline,
                  {
                    backgroundColor: colors.bgMuted,
                    borderColor: colors.borderStrong,
                    color: colors.textPrimary,
                  },
                ]}
              />

              <Text style={[styles.fieldLabel, { color: colors.textPrimary }]}>Account type</Text>
              <View style={styles.chipRow}>
                {ACCOUNT_TYPES.map((type) => {
                  const active = accountType === type;
                  return (
                    <Pressable
                      key={type}
                      onPress={() => setAccountType(type)}
                      accessibilityRole="button"
                      accessibilityState={{ selected: active }}
                      style={[
                        styles.chip,
                        {
                          backgroundColor: active ? colors.brandIndigo : colors.bgMuted,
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
                        {type}
                      </Text>
                    </Pressable>
                  );
                })}
              </View>

              {error ? (
                <Text style={[styles.error, { color: colors.textCoral }]}>{error}</Text>
              ) : null}

              <Button label="Save profile" onPress={handleSave} />
            </ScrollView>
          </View>
        </View>
      </KeyboardAvoidingView>
    </Modal>
  );
}

const styles = StyleSheet.create({
  keyboardWrap: { flex: 1 },
  scrim: {
    flex: 1,
    backgroundColor: 'rgba(13, 11, 29, 0.55)',
    justifyContent: 'flex-end',
  },
  sheet: {
    maxHeight: '88%',
    borderTopLeftRadius: RADII.lg,
    borderTopRightRadius: RADII.lg,
    borderTopWidth: 1,
    padding: SPACING.md,
    paddingBottom: SPACING.lg,
    gap: SPACING.sm,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    gap: SPACING.sm,
  },
  title: { fontSize: 18, fontWeight: '700' },
  helper: { fontSize: 12, marginTop: 2 },
  cancel: { fontSize: 13, fontWeight: '700', paddingTop: 2 },
  form: { gap: SPACING.sm + 2, paddingBottom: SPACING.sm },
  avatarRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.md,
  },
  avatarImage: {
    width: 64,
    height: 64,
    borderRadius: RADII.pill,
  },
  avatarCopy: { flex: 1, gap: 4 },
  swatchRow: { flexDirection: 'row', gap: SPACING.sm },
  swatch: {
    width: 24,
    height: 24,
    borderRadius: RADII.pill,
    borderWidth: 0,
    borderColor: 'transparent',
  },
  avatarHint: { fontSize: 11 },
  fieldLabel: { fontSize: 13, fontWeight: '700' },
  input: {
    borderRadius: RADII.md,
    borderWidth: 1,
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.sm + 3,
    fontSize: 15,
  },
  multiline: { minHeight: 86, textAlignVertical: 'top' },
  chipRow: { flexDirection: 'row', flexWrap: 'wrap', gap: SPACING.sm },
  chip: {
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.sm,
    borderRadius: RADII.pill,
    borderWidth: 1,
  },
  chipText: { fontSize: 13, fontWeight: '700' },
  error: { fontSize: 13, fontWeight: '600' },
});
