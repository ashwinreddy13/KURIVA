import { useCallback, useState } from 'react';

import type { AsyncState } from '@/types/domain';

export function useAsyncState<T>(initialData: T | null = null) {
  const [state, setState] = useState<AsyncState<T>>({
    status: 'idle',
    data: initialData,
    error: null,
  });

  const run = useCallback(async (task: () => Promise<T>, isEmpty?: (result: T) => boolean) => {
    setState((prev) => ({ ...prev, status: 'loading', error: null }));
    try {
      const result = await task();
      const empty = isEmpty ? isEmpty(result) : Array.isArray(result) && result.length === 0;
      setState({
        status: empty ? 'empty' : 'success',
        data: result,
        error: null,
      });
      return result;
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : 'Unexpected error occurred';
      setState((prev) => ({ ...prev, status: 'error', error: message }));
      return null;
    }
  }, []);

  return { state, run };
}
