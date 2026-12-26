import { Link } from 'expo-router';
import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

import { Button } from '@/components/common/Button';
import { BRAND, SPACING } from '@/constants/theme';
import { useTheme } from '@/hooks/useTheme';

export default function SignUpScreen() {
  const { colors } = useTheme();

  return (
    <View style={[styles.container, { backgroundColor: colors.bgCanvas }]}>
      <Text style={[styles.brand, { color: colors.brandIndigo }]}>{BRAND.name}</Text>
      <Text style={[styles.title, { color: colors.textPrimary }]}>Create account</Text>
      <Text style={[styles.subtitle, { color: colors.textSecondary }]}>
        Join KURIVA to save collections and follow trusted creators.
      </Text>
      <Button label="Sign up (Scaffold)" onPress={() => {}} />
      <Link href="/(auth)/sign-in" style={[styles.link, { color: colors.textIndigo }]}>
        Already have an account? Sign in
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
