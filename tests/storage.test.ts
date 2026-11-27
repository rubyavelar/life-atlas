import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createLocalRepository, parseBackup, isAppData, StorageError } from '../src/lib/storage';
import { createDemoData, createEmptyPersonalData } from '../src/data/demoData';

test('repository falls back to memory when localStorage is unavailable', () => {
  const repo = createLocalRepository('test-key');
  assert.equal(repo.persistent, false); // Node has no localStorage by default
  assert.equal(repo.load(), null);
  const data = createDemoData();
  repo.save(data);
  assert.deepEqual(repo.load(), JSON.parse(JSON.stringify(data)));
  repo.clear();
  assert.equal(repo.load(), null);
});

test('backup round trip', () => {
  const data = createEmptyPersonalData();
  assert.deepEqual(parseBackup(JSON.stringify(data)), JSON.parse(JSON.stringify(data)));
});

test('invalid backups are rejected with a clear error', () => {
  assert.throws(() => parseBackup('not json'), StorageError);
  assert.throws(() => parseBackup('{"hello":1}'), /not a Life Atlas backup/);
});

test('demo data is valid and fictional', () => {
  const data = createDemoData();
  assert.ok(isAppData(data));
  assert.ok(data.wishlist.every((w) => /example/i.test(w.name)));
  assert.ok(data.goals.every((g) => /example/i.test(g.title)));
});

test('v1 data migrates to v2 without losing user edits', async () => {
  const { migrate, SCHEMA_VERSION } = await import('../src/lib/storage');
  const { createDemoData } = await import('../src/data/demoData');
  const base = createDemoData();
  const v1 = {
    ...base,
    schemaVersion: 1,
    wishlist: [...base.wishlist, { ...base.wishlist[0], id: 'wish_course', name: 'English conversation course (example)' }],
    trips: base.trips.map((t) => ({
      ...t,
      notes: 'Demo plan. Old text.',
      checklist: t.checklist.filter((c) => c.id !== 'ck_vjw'),
      days: t.days.map((d, i) => ({ ...d, activities: d.activities.map((a, j) => (i === 1 && j === 0 ? { ...a, needs: 'my own note' } : { ...a, needs: undefined, backup: undefined })) })),
    })),
  };
  const out = migrate(v1 as never);
  assert.equal(out.schemaVersion, SCHEMA_VERSION);
  assert.ok(!out.wishlist.some((w) => w.id === 'wish_course'));
  const trip = out.trips[0];
  assert.ok(trip.checklist.some((c) => c.id === 'ck_vjw'));
  assert.ok(!/demo/i.test(trip.notes));
  assert.equal(trip.days[1].activities[0].needs, 'my own note');
  assert.ok(trip.days.flatMap((d) => d.activities).filter((a) => a.backup).length > 50);
});
