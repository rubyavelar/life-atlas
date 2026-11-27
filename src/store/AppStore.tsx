import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from 'react';
import type { AppData, Goal, PlannerState, Preferences, Trip, WishItem } from '../types';
import { createLocalRepository, parseBackup, StorageError, type Repository } from '../lib/storage';
import { createDemoData, createEmptyPersonalData } from '../data/demoData';

type Status = 'loading' | 'ready' | 'error';

interface Toast { id: number; message: string; }

interface AppStore {
  status: Status;
  error: string | null;
  persistent: boolean;
  data: AppData;
  toasts: Toast[];
  notify(message: string): void;
  updateTrip(id: string, updater: (trip: Trip) => Trip): void;
  addTrip(trip: Trip): void;
  deleteTrip(id: string): void;
  setWishlist(updater: (items: WishItem[]) => WishItem[]): void;
  setGoals(updater: (items: Goal[]) => Goal[]): void;
  setPlanner(updater: (p: PlannerState) => PlannerState): void;
  setPreferences(updater: (p: Preferences) => Preferences): void;
  resetDemo(): void;
  startPersonal(): void;
  importBackup(text: string): void;
  exportBackup(): string;
}

const Ctx = createContext<AppStore | null>(null);

export function AppStoreProvider({ children, repository }: { children: ReactNode; repository?: Repository & { persistent?: boolean } }) {
  const repo = useMemo(() => repository ?? createLocalRepository(), [repository]);
  const [status, setStatus] = useState<Status>('loading');
  const [error, setError] = useState<string | null>(null);
  const [data, setData] = useState<AppData>(createDemoData);
  const [toasts, setToasts] = useState<Toast[]>([]);
  const loaded = useRef(false);

  const notify = useCallback((message: string) => {
    const id = Date.now() + Math.random();
    setToasts((t) => [...t, { id, message }]);
    setTimeout(() => setToasts((t) => t.filter((x) => x.id !== id)), 3200);
  }, []);

  useEffect(() => {
    try {
      const stored = repo.load();
      if (stored) setData(stored);
      setStatus('ready');
    } catch (e) {
      setError(e instanceof StorageError ? e.message : 'Could not load saved data.');
      setStatus('error');
    }
    loaded.current = true;
  }, [repo]);

  useEffect(() => {
    if (!loaded.current || status !== 'ready') return;
    try { repo.save(data); } catch (e) { setError(e instanceof Error ? e.message : 'Could not save.'); }
  }, [data, repo, status]);

  useEffect(() => {
    document.documentElement.dataset.theme = data.preferences.theme;
  }, [data.preferences.theme]);

  const touch = (trip: Trip): Trip => ({ ...trip, updatedAt: new Date().toISOString() });

  const store: AppStore = {
    status, error, persistent: repo.persistent ?? true, data, toasts, notify,
    updateTrip: (id, updater) => setData((d) => ({ ...d, trips: d.trips.map((t) => (t.id === id ? touch(updater(t)) : t)) })),
    addTrip: (trip) => setData((d) => ({ ...d, trips: [...d.trips, trip] })),
    deleteTrip: (id) => setData((d) => ({ ...d, trips: d.trips.filter((t) => t.id !== id) })),
    setWishlist: (u) => setData((d) => ({ ...d, wishlist: u(d.wishlist) })),
    setGoals: (u) => setData((d) => ({ ...d, goals: u(d.goals) })),
    setPlanner: (u) => setData((d) => ({ ...d, planner: u(d.planner) })),
    setPreferences: (u) => setData((d) => ({ ...d, preferences: u(d.preferences) })),
    resetDemo: () => { setData(createDemoData()); setError(null); setStatus('ready'); },
    startPersonal: () => { setData(createEmptyPersonalData()); setError(null); setStatus('ready'); },
    importBackup: (text) => { const parsed = parseBackup(text); setData(parsed); setError(null); setStatus('ready'); },
    exportBackup: () => JSON.stringify(data, null, 2),
  };

  return <Ctx.Provider value={store}>{children}</Ctx.Provider>;
}

export function useStore(): AppStore {
  const ctx = useContext(Ctx);
  if (!ctx) throw new Error('useStore must be used inside AppStoreProvider');
  return ctx;
}
