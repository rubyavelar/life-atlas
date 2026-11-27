import { createDemoTrip, DEMO_TRIP_ID } from '../data/asianAdventure';
import { guideFor } from '../data/activityGuide';
import type { AppData } from '../types';

/**
 * Persistence layer. LocalStorage today; the `Repository` interface lets us
 * swap in IndexedDB or a backend API later without touching the UI.
 * Data never leaves the browser.
 */
export interface Repository {
  load(): AppData | null;
  save(data: AppData): void;
  clear(): void;
}

export const STORAGE_KEY = 'life-atlas:data';
export const SCHEMA_VERSION = 2;

export class StorageError extends Error {}

interface KV { getItem(k: string): string | null; setItem(k: string, v: string): void; removeItem(k: string): void; }

function memoryStore(): KV {
  const map = new Map<string, string>();
  return { getItem: (k) => map.get(k) ?? null, setItem: (k, v) => void map.set(k, v), removeItem: (k) => void map.delete(k) };
}

function resolveStore(): { store: KV; persistent: boolean } {
  try {
    const ls = globalThis.localStorage;
    const probe = '__la_probe__';
    ls.setItem(probe, '1');
    ls.removeItem(probe);
    return { store: ls, persistent: true };
  } catch {
    return { store: memoryStore(), persistent: false };
  }
}

export function isAppData(value: unknown): value is AppData {
  if (!value || typeof value !== 'object') return false;
  const v = value as Partial<AppData>;
  return typeof v.schemaVersion === 'number'
    && Array.isArray(v.trips) && Array.isArray(v.wishlist) && Array.isArray(v.goals)
    && !!v.planner && Array.isArray(v.planner.tasks) && !!v.preferences;
}

/** Bring older stored data up to the current schema. */
export function migrate(data: AppData): AppData {
  let d = data;
  if (d.schemaVersion < 2) d = migrateV1toV2(d);
  return { ...d, schemaVersion: SCHEMA_VERSION };
}

/**
 * v2: removes the example English course from the wishlist and enriches the
 * seeded 45-day trip with "What I need" / "Plan B" and the new paperwork
 * checklist items. Never overwrites what the user wrote.
 */
function migrateV1toV2(data: AppData): AppData {
  const seed = createDemoTrip();
  const seedChecklist = new Map(seed.checklist.map((c) => [c.id, c]));
  return {
    ...data,
    wishlist: data.wishlist.filter((w) => w.id !== 'wish_course'),
    trips: data.trips.map((trip) => {
      if (trip.id !== DEMO_TRIP_ID) return trip;
      const have = new Set(trip.checklist.map((c) => c.id));
      return {
        ...trip,
        notes: trip.notes.startsWith('Demo plan') ? seed.notes : trip.notes,
        days: trip.days.map((day) => ({
          ...day,
          activities: day.activities.map((act) => {
            const g = guideFor(act.title);
            return g ? { ...act, needs: act.needs ?? g.needs, backup: act.backup ?? g.backup } : act;
          }),
        })),
        checklist: [...trip.checklist, ...[...seedChecklist.values()].filter((c) => !have.has(c.id))],
      };
    }),
  };
}

export function createLocalRepository(key = STORAGE_KEY): Repository & { persistent: boolean } {
  const { store, persistent } = resolveStore();
  return {
    persistent,
    load() {
      const raw = store.getItem(key);
      if (!raw) return null;
      let parsed: unknown;
      try { parsed = JSON.parse(raw); } catch { throw new StorageError('Saved data is corrupted (invalid JSON).'); }
      if (!isAppData(parsed)) throw new StorageError('Saved data has an unexpected format.');
      return migrate(parsed);
    },
    save(data) {
      try { store.setItem(key, JSON.stringify(data)); } catch { throw new StorageError('Could not save, storage may be full or disabled.'); }
    },
    clear() { store.removeItem(key); },
  };
}

/** Validate an imported backup file. */
export function parseBackup(text: string): AppData {
  let parsed: unknown;
  try { parsed = JSON.parse(text); } catch { throw new StorageError('This file is not valid JSON.'); }
  if (!isAppData(parsed)) throw new StorageError('This file is not a Life Atlas backup.');
  return migrate(parsed);
}
