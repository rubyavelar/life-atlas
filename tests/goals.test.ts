import { test } from 'node:test';
import assert from 'node:assert/strict';
import { projectGoal, contributionImpact, totalRequiredMonthly } from '../src/lib/goals';
import type { Goal } from '../src/types';

const now = new Date(2026, 10, 27); // 27 Nov 2026

test('percent and remaining', () => {
  const p = projectGoal({ target: 10000, saved: 2500, monthlyContribution: 500 }, now);
  assert.equal(p.percent, 25);
  assert.equal(p.remaining, 7500);
  assert.equal(p.completed, false);
});

test('percent is clamped and remaining never negative', () => {
  const p = projectGoal({ target: 1000, saved: 1500, monthlyContribution: 0 }, now);
  assert.equal(p.percent, 100);
  assert.equal(p.remaining, 0);
  assert.equal(p.completed, true);
  assert.equal(p.onTrack, true);
});

test('required monthly saving uses months until target date', () => {
  // 27 Nov 2026 → 1 Dec 2027 = 12 complete months
  const p = projectGoal({ target: 13000, saved: 0, monthlyContribution: 1000, targetDate: '2027-12-01' }, now);
  assert.equal(p.monthsLeft, 12);
  assert.ok(p.requiredMonthly !== null && Math.abs(p.requiredMonthly - 1083.33) < 0.01);
  assert.equal(p.onTrack, false);
});

test('forecast date from monthly contribution', () => {
  const p = projectGoal({ target: 6000, saved: 0, monthlyContribution: 1000 }, now);
  assert.equal(p.monthsToFinish, 6);
  assert.equal(p.forecastDate?.getMonth(), 4); // May
  assert.equal(p.forecastDate?.getFullYear(), 2027);
});

test('no forecast without contribution', () => {
  const p = projectGoal({ target: 6000, saved: 0, monthlyContribution: 0 }, now);
  assert.equal(p.monthsToFinish, null);
  assert.equal(p.forecastDate, null);
});

test('target date already reached means whole remaining is due', () => {
  const p = projectGoal({ target: 5000, saved: 1000, monthlyContribution: 100, targetDate: '2026-11-01' }, now);
  assert.equal(p.monthsLeft, 0);
  assert.equal(p.requiredMonthly, 4000);
  assert.equal(p.onTrack, false);
});

test('contribution impact reports month difference', () => {
  const r = contributionImpact({ target: 12000, saved: 0, monthlyContribution: 1000 }, 500, now);
  assert.equal(r.before.monthsToFinish, 12);
  assert.equal(r.after.monthsToFinish, 8);
  assert.equal(r.monthsDifference, -4);
});

test('total required monthly sums only dated goals', () => {
  const goals = [
    { id: 'a', title: 'a', category: 'other', target: 1200, saved: 0, monthlyContribution: 0, targetDate: '2027-11-27', createdAt: '' },
    { id: 'b', title: 'b', category: 'other', target: 9999, saved: 0, monthlyContribution: 0, createdAt: '' },
  ] satisfies Goal[];
  assert.equal(totalRequiredMonthly(goals, now), 100);
});
