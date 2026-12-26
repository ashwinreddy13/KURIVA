import { Redirect } from 'expo-router';
import React from 'react';

import { usePrototype } from '@/context/PrototypeContext';

export default function IndexRedirect() {
  const { hasCompletedOnboarding } = usePrototype();
  return <Redirect href={hasCompletedOnboarding ? '/(tabs)' : '/onboarding'} />;
}
