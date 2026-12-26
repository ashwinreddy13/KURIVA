import type { AuthChangeEvent, Session } from '@supabase/supabase-js';

import { isSupabaseConfigured } from '@/constants/env';
import { supabase } from '@/lib/supabase';

export interface AuthCredentials {
  email: string;
  password: string;
}

export const authService = {
  async getSession(): Promise<Session | null> {
    if (!isSupabaseConfigured()) {
      return null;
    }
    const { data, error } = await supabase.auth.getSession();
    if (error) {
      throw error;
    }
    return data.session;
  },

  async signInWithEmail({ email, password }: AuthCredentials): Promise<Session | null> {
    if (!isSupabaseConfigured()) {
      throw new Error('Supabase is not configured. Add credentials in .env.');
    }
    const { data, error } = await supabase.auth.signInWithPassword({ email, password });
    if (error) {
      throw error;
    }
    return data.session;
  },

  async signUpWithEmail({ email, password }: AuthCredentials): Promise<Session | null> {
    if (!isSupabaseConfigured()) {
      throw new Error('Supabase is not configured. Add credentials in .env.');
    }
    const { data, error } = await supabase.auth.signUp({ email, password });
    if (error) {
      throw error;
    }
    return data.session;
  },

  async signOut(): Promise<void> {
    if (!isSupabaseConfigured()) {
      return;
    }
    const { error } = await supabase.auth.signOut();
    if (error) {
      throw error;
    }
  },

  onAuthStateChange(
    callback: (event: AuthChangeEvent, session: Session | null) => void,
  ): () => void {
    const { data } = supabase.auth.onAuthStateChange(callback);
    return () => data.subscription.unsubscribe();
  },
};
