import type { Session } from '@supabase/supabase-js';
import { useEffect, useState } from 'react';

import { authService } from '@/services/auth.service';

export interface UseAuthResult {
  session: Session | null;
  isLoading: boolean;
  error: string | null;
}

export function useAuth(): UseAuthResult {
  const [session, setSession] = useState<Session | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let mounted = true;

    authService
      .getSession()
      .then((initialSession) => {
        if (mounted) {
          setSession(initialSession);
          setIsLoading(false);
        }
      })
      .catch((err: unknown) => {
        if (mounted) {
          setError(err instanceof Error ? err.message : 'Failed to restore session');
          setIsLoading(false);
        }
      });

    const unsubscribe = authService.onAuthStateChange((_event, nextSession) => {
      if (mounted) {
        setSession(nextSession);
      }
    });

    return () => {
      mounted = false;
      unsubscribe();
    };
  }, []);

  return { session, isLoading, error };
}
