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
