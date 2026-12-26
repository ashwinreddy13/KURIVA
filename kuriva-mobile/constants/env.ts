export const ENV = {
  supabaseUrl: process.env.EXPO_PUBLIC_SUPABASE_URL ?? '',
  supabaseAnonKey: process.env.EXPO_PUBLIC_SUPABASE_ANON_KEY ?? '',
  appEnv: process.env.EXPO_PUBLIC_APP_ENV ?? 'development',
} as const;

export function isSupabaseConfigured(): boolean {
  return (
    ENV.supabaseUrl.startsWith('https://') &&
    !ENV.supabaseUrl.includes('your-project-ref') &&
    ENV.supabaseAnonKey.length > 20 &&
    !ENV.supabaseAnonKey.includes('your-supabase-anon-key')
  );
}
