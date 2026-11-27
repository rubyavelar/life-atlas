import { useCallback, useEffect, useState } from 'react';
import type { ExternalGoal, FinanceProvider, FinanceSnapshot } from './types';
import { defaultFinanceProvider } from './mockAdapter';

export interface FinanceState {
  status: 'loading' | 'ready' | 'error';
  snapshot: FinanceSnapshot | null;
  goals: ExternalGoal[];
  error: string | null;
  provider: FinanceProvider;
  reload: () => void;
}

export function useFinance(provider: FinanceProvider = defaultFinanceProvider): FinanceState {
  const [state, setState] = useState<Omit<FinanceState, 'reload' | 'provider'>>({ status: 'loading', snapshot: null, goals: [], error: null });
  const [nonce, setNonce] = useState(0);
  const reload = useCallback(() => setNonce((n) => n + 1), []);

  useEffect(() => {
    let alive = true;
    setState((s) => ({ ...s, status: 'loading', error: null }));
    Promise.all([provider.getSnapshot(), provider.listGoals()])
      .then(([snapshot, goals]) => { if (alive) setState({ status: 'ready', snapshot, goals, error: null }); })
      .catch((e: unknown) => { if (alive) setState({ status: 'error', snapshot: null, goals: [], error: e instanceof Error ? e.message : 'Finance data unavailable' }); });
    return () => { alive = false; };
  }, [provider, nonce]);

  return { ...state, provider, reload };
}
