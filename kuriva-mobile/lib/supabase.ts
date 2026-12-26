import 'react-native-url-polyfill/auto';

import AsyncStorage from '@react-native-async-storage/async-storage';
import { createClient, type SupabaseClient } from '@supabase/supabase-js';

import { ENV, isSupabaseConfigured } from '@/constants/env';
import type { Database } from '@/types/database';

const PLACEHOLDER_URL = 'https://placeholder.supabase.co';
const PLACEHOLDER_KEY = 'placeholder-anon-key';

if (!isSupabaseConfigured() && __DEV__) {
  console.warn(
    '[KURIVA] Supabase env vars are not configured. Copy .env.example to .env and set EXPO_PUBLIC_SUPABASE_URL and EXPO_PUBLIC_SUPABASE_ANON_KEY.',
  );
}

export const supabase: SupabaseClient<Database> = createClient<Database>(
  isSupabaseConfigured() ? ENV.supabaseUrl : PLACEHOLDER_URL,
  isSupabaseConfigured() ? ENV.supabaseAnonKey : PLACEHOLDER_KEY,
  {
    auth: {
      storage: AsyncStorage,
      autoRefreshToken: true,
      persistSession: true,
      detectSessionInUrl: false,
    },
  },
);
