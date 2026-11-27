import { test } from 'node:test';
import assert from 'node:assert/strict';
import { PRONUNCIATIONS, SLIDES, prepositionsIn } from '../src/data/presentation';
import { photoById, photoUrl } from '../src/data/photos';
import { createDemoTrip } from '../src/data/asianAdventure';
import { allCities } from '../src/lib/trip';
import { GLOSSARY } from '../src/data/glossary';

test('one intro slide plus the Zhangjiajie focus, unique ids', () => {
  assert.equal(SLIDES.length, 13);
  assert.equal(new Set(SLIDES.map((s) => s.id)).size, SLIDES.length);
  assert.equal(SLIDES[0].id, 'intro');
  assert.ok(!SLIDES.some((s) => /english presentation/i.test(s.kicker)), 'no "English presentation" label');
  assert.ok(!SLIDES.some((s) => /how I built/i.test(s.title + s.notes)), 'the making-of stays out of the slides');
  assert.ok(!SLIDES.some((s) => /good morning|any questions|\d[\d,]*\s*(ft|feet|foot|miles?)\b/i.test(`${s.title} ${s.subtitle ?? ''} ${s.notes} ${(s.bullets ?? []).join(' ')}`)), 'natural text, metric units');
});

test('the script uses many prepositions of place', () => {
  const all = new Set(SLIDES.flatMap((s) => prepositionsIn(s.notes)));
  assert.ok(all.size >= 20, `only ${all.size} prepositions`);
  assert.deepEqual(prepositionsIn('The bridge goes across the canyon, in front of the cliff.'), ['in front of', 'across']);
});

test('every name with an audio button has a pronunciation', () => {
  for (const s of SLIDES) for (const t of s.say ?? []) assert.ok(PRONUNCIATIONS[t], `${s.id}: ${t}`);
});

test('every slide has speaker notes and short bullets', () => {
  for (const s of SLIDES) {
    assert.ok(s.notes.split(' ').length >= 30, `${s.id} notes too short`);
    for (const b of s.bullets ?? []) assert.ok(b.split(' ').length <= 10, `${s.id}: "${b}" too long for a slide`);
    assert.ok((s.bullets ?? []).length <= 4, `${s.id} has too many bullets`);
  }
});

test('photos referenced by slides exist and the locator cities are in the trip', () => {
  const cityIds = new Set(allCities(createDemoTrip()).map((c) => c.id));
  for (const s of SLIDES) for (const id of [s.photoId, ...(s.pair ?? []).map((p) => p.photoId)]) if (id) assert.ok(photoById(id), `${s.id}: photo ${id}`);
  for (const c of ['ckg', 'zjj', 'csx', 'sha', 'pek']) assert.ok(cityIds.has(c), c);
});

test('photo urls point to Wikimedia Commons thumbnails', () => {
  const p = photoById('mayabay')!;
  assert.match(photoUrl(p, 800), /^https:\/\/commons\.wikimedia\.org\/wiki\/Special:FilePath\/.+\?width=800$/);
});

test('glossary covers the four categories', () => {
  const cats = new Set(GLOSSARY.map((g) => g.category));
  assert.deepEqual([...cats].sort(), ['Landscapes', 'Location', 'Technology', 'Travel']);
});
