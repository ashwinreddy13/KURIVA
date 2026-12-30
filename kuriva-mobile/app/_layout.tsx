import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import React from 'react';
import { SafeAreaProvider } from 'react-native-safe-area-context';

import { PrototypeProvider } from '@/context/PrototypeContext';
import { useTheme } from '@/hooks/useTheme';

function RootNavigator() {
  const { colors, isDark } = useTheme();

  return (
    <>
      <StatusBar style={isDark ? 'light' : 'dark'} />
      <Stack
        screenOptions={{
          headerStyle: { backgroundColor: colors.bgSurface },
          headerTintColor: colors.textPrimary,
          contentStyle: { backgroundColor: colors.bgCanvas },
        }}
      >
        <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
        <Stack.Screen name="(auth)" options={{ headerShown: false }} />
        <Stack.Screen name="create" options={{ title: 'Create Discovery' }} />
        <Stack.Screen name="messages" options={{ title: 'Messages' }} />
        <Stack.Screen name="settings" options={{ title: 'Settings' }} />
        <Stack.Screen name="post/[id]" options={{ title: 'Discovery' }} />
        <Stack.Screen name="product/[id]" options={{ title: 'Details & Partner' }} />
        <Stack.Screen name="leaving/[id]" options={{ title: 'Leaving KURIVA' }} />
        <Stack.Screen name="partner/[id]" options={{ title: 'Partner Site (Demo)' }} />
        <Stack.Screen name="category/[slug]" options={{ title: 'Category' }} />
        <Stack.Screen name="collection/[id]" options={{ title: 'Collection' }} />
        <Stack.Screen name="profile/[username]" options={{ title: 'Creator Profile' }} />
      </Stack>
    </>
  );
}

export default function RootLayout() {
  return (
    <SafeAreaProvider>
      <PrototypeProvider>
        <RootNavigator />
      </PrototypeProvider>
    </SafeAreaProvider>
  );
}
