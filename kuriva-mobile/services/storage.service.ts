import { isSupabaseConfigured } from '@/constants/env';
import { supabase } from '@/lib/supabase';

export type StorageBucket = 'post-media' | 'avatars';

export const storageService = {
  getPublicUrl(bucket: StorageBucket, path: string): string | null {
    if (!isSupabaseConfigured()) {
      return null;
    }
    const { data } = supabase.storage.from(bucket).getPublicUrl(path);
    return data.publicUrl;
  },

  async uploadMedia(
    bucket: StorageBucket,
    path: string,
    fileBody: ArrayBuffer | Blob,
    contentType: string,
  ): Promise<string> {
    if (!isSupabaseConfigured()) {
      throw new Error('Supabase Storage is not configured. Add credentials in .env.');
    }
    const { error } = await supabase.storage.from(bucket).upload(path, fileBody, {
      contentType,
      upsert: false,
    });
    if (error) {
      throw error;
    }
    const { data } = supabase.storage.from(bucket).getPublicUrl(path);
    return data.publicUrl;
  },
};
