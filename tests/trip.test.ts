import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createDemoTrip } from '../src/data/asianAdventure';
import { validateTrip, totalDays, planningProgress, budgetTotals, reorderActivities, itineraryToMarkdown, allCities, dateOfDay } from '../src/lib/trip';
import { sourceById } from '../src/data/sources';

test('demo trip covers exactly 45 consistent days', () => {
  const trip = createDemoTrip();
  assert.equal(totalDays(trip), 45);
  assert.deepEqual(validateTrip(trip), []);
});

test('country day counts match the brief', () => {
  const trip = createDemoTrip();
  const days = Object.fromEntries(trip.countries.map((c) => [c.code, c.days]));
  assert.deepEqual(days, { TH: 15, JP: 10, KR: 5, CN: 15 });
});

test('every referenced source exists', () => {
  const trip = createDemoTrip();
  const ids = [
    ...trip.days.flatMap((d) => d.transfer?.sourceIds ?? []),
    ...trip.checklist.flatMap((c) => c.sourceIds ?? []),
    ...trip.budget.flatMap((b) => b.sourceIds ?? []),
  ];
  for (const id of ids) assert.ok(sourceById(id), `missing source ${id}`);
});

test('transfers without sources are flagged in their note', () => {
  const trip = createDemoTrip();
  for (const day of trip.days) {
    if (day.transfer && day.transfer.sourceIds.length === 0) {
      assert.match(day.transfer.note ?? '', /unverified|not estimated/i, `day ${day.day} transfer needs a flag`);
    }
  }
});

test('demo has no bookings and no confirmed prices', () => {
  const trip = createDemoTrip();
  assert.equal(trip.bookings.length, 0);
  assert.ok(trip.budget.every((b) => b.status === 'estimate'));
});

test('planning progress is between 0 and 100 and explains its parts', () => {
  const trip = createDemoTrip();
  const p = planningProgress(trip);
  assert.ok(p.percent >= 0 && p.percent <= 100);
  assert.equal(p.parts.length, 4);
  trip.checklist.forEach((c) => (c.done = true));
  assert.ok(planningProgress(trip).percent > p.percent);
});

test('budget totals add planned and actual', () => {
  const trip = createDemoTrip();
  trip.budget = [
    { id: '1', countryCode: 'TH', category: 'food', planned: 100, actual: 120, status: 'estimate' },
    { id: '2', countryCode: 'TH', category: 'lodging', planned: 300, status: 'estimate' },
    { id: '3', countryCode: 'JP', category: 'food', planned: 50, actual: 40, status: 'confirmed' },
  ];
  assert.deepEqual(budgetTotals(trip), { planned: 450, actual: 160, difference: -290, withActual: 2, count: 3 });
  assert.equal(budgetTotals(trip, 'TH').planned, 400);
});

test('reorderActivities moves items and ignores invalid indexes', () => {
  const trip = createDemoTrip();
  const day = trip.days[1];
  const moved = reorderActivities(day, 0, 2);
  assert.equal(moved.activities[2].id, day.activities[0].id);
  assert.equal(reorderActivities(day, 0, 99), day);
});

test('markdown export contains every day', () => {
  const md = itineraryToMarkdown(createDemoTrip());
  for (let d = 1; d <= 45; d++) assert.match(md, new RegExp(`### Day ${d}[^0-9]`), `Day ${d} missing`);
  assert.doesNotMatch(md, /demo/i);
});

test('cities have valid coordinates', () => {
  for (const c of allCities(createDemoTrip())) {
    assert.ok(c.lat > 0 && c.lat < 45 && c.lng > 95 && c.lng < 142, c.name);
  }
});

test('dates are computed from the start date', () => {
  const trip = createDemoTrip();
  assert.equal(dateOfDay(trip, 1), null);
  trip.startDate = '2027-10-01';
  assert.equal(dateOfDay(trip, 45), '2027-11-14');
});
