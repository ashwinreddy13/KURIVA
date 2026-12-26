import { Link } from 'expo-router';
import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

import { Button } from '@/components/common/Button';
import { BRAND, SPACING } from '@/constants/theme';
import { useTheme } from '@/hooks/useTheme';

export default function SignInScreen() {
  const { colors } = useTheme();

  return (
    <View style={[styles.container, { backgroundColor: colors.bgCanvas }]}>
      <Text style={[styles.brand, { color: colors.brandIndigo }]}>{BRAND.name}</Text>
      <Text style={[styles.title, { color: colors.textPrimary }]}>Sign in</Text>
      <Text style={[styles.subtitle, { color: colors.textSecondary }]}>
        Supabase Authentication will be wired here.
      </Text>
      <Button label="Continue (Scaffold)" onPress={() => {}} />
      <Link href="/(auth)/sign-up" style={[styles.link, { color: colors.textIndigo }]}>
        Create an account
      </Link>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    padding: SPACING.lg,
    gap: SPACING.md,
  },
  brand: {
    fontSize: 14,
    fontWeight: '700',
    letterSpacing: 1.5,
  },
  title: {
    fontSize: 28,
    fontWeight: '700',
  },
  subtitle: {
    fontSize: 15,
    lineHeight: 22,
  },
  link: {
    fontSize: 14,
    fontWeight: '600',
    marginTop: SPACING.sm,
  },
});
