import { test } from 'node:test';
import assert from 'node:assert/strict';
import { SLIDES } from '../src/data/presentation';
import { photoById, photoUrl } from '../src/data/photos';
import { createDemoTrip } from '../src/data/asianAdventure';
import { allCities } from '../src/lib/trip';
import { GLOSSARY } from '../src/data/glossary';

test('there are 15 slides with unique ids', () => {
  assert.equal(SLIDES.length, 15);
  assert.equal(new Set(SLIDES.map((s) => s.id)).size, 15);
});

test('every slide has speaker notes and short bullets', () => {
  for (const s of SLIDES) {
    assert.ok(s.notes.split(' ').length >= 30, `${s.id} notes too short`);
    for (const b of s.bullets ?? []) assert.ok(b.split(' ').length <= 10, `${s.id}: "${b}" too long for a slide`);
    assert.ok((s.bullets ?? []).length <= 4, `${s.id} has too many bullets`);
  }
});

test('photos and cities referenced by slides exist', () => {
  const cityIds = new Set(allCities(createDemoTrip()).map((c) => c.id));
  for (const s of SLIDES) {
    if (s.photoId) assert.ok(photoById(s.photoId), `${s.id}: photo ${s.photoId}`);
    for (const c of s.cityIds ?? []) assert.ok(cityIds.has(c), `${s.id}: city ${c}`);
  }
});

test('photo urls point to Wikimedia Commons thumbnails', () => {
  const p = photoById('mayabay')!;
  assert.match(photoUrl(p, 800), /^https:\/\/commons\.wikimedia\.org\/wiki\/Special:FilePath\/.+\?width=800$/);
});

test('glossary covers the four categories', () => {
  const cats = new Set(GLOSSARY.map((g) => g.category));
  assert.deepEqual([...cats].sort(), ['Landscapes', 'Location', 'Technology', 'Travel']);
});
