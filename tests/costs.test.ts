import { test } from 'node:test';
import assert from 'node:assert/strict';
import { COST_ESTIMATES, buildBudgetLines, countryRange, estimateTotal, DAILY_SPLIT } from '../src/data/costEstimates';
import { sourceById } from '../src/data/sources';

test('daily split adds up to 100%', () => {
  const sum = Object.values(DAILY_SPLIT).reduce((s, v) => s + v, 0);
  assert.ok(Math.abs(sum - 1) < 1e-9);
});

test('each estimate has low <= high and verified ones cite sources', () => {
  for (const e of COST_ESTIMATES) {
    assert.ok(e.low <= e.high, e.id);
    if (e.verified) assert.ok(e.sourceIds.length > 0 && e.sourceIds.every((id) => sourceById(id)), e.id);
  }
});

test('per-day estimates are multiplied by country days', () => {
  const th = COST_ESTIMATES.find((e) => e.id === 'th-daily')!;
  const usd = estimateTotal(th, 'low', 'USD');
  assert.equal(usd, 50 * 15);
});

test('ranges are ordered low < mid < high', () => {
  for (const c of ['TH', 'JP', 'KR', 'CN']) {
    const r = countryRange(c);
    assert.ok(r.low < r.mid && r.mid < r.high, c);
  }
});

test('budget lines match the mid estimate per country', () => {
  const lines = buildBudgetLines();
  for (const c of ['TH', 'JP', 'KR', 'CN']) {
    const planned = lines.filter((l) => l.countryCode === c).reduce((s, l) => s + l.planned, 0);
    const mid = countryRange(c).mid;
    assert.ok(Math.abs(planned - mid) <= 5, `${c}: ${planned} vs ${mid}`);
  }
});
