import { test } from 'node:test';
import assert from 'node:assert/strict';
import { convert, parseAmount, roundMoney, formatMoney } from '../src/lib/money';

test('convert is identity for same currency', () => {
  assert.equal(convert(123.45, 'BRL', 'BRL'), 123.45);
});

test('convert uses USD cross rates', () => {
  const rates = { USD: 1, BRL: 5, THB: 35, JPY: 150, KRW: 1400, CNY: 7 } as const;
  assert.equal(convert(10, 'USD', 'BRL', rates), 50);
  assert.equal(convert(50, 'BRL', 'USD', rates), 10);
  assert.ok(Math.abs(convert(35, 'THB', 'BRL', rates) - 5) < 1e-9);
});

test('convert round-trips without drift', () => {
  const v = convert(convert(1000, 'BRL', 'JPY'), 'JPY', 'BRL');
  assert.ok(Math.abs(v - 1000) < 1e-6);
});

test('convert handles invalid input safely', () => {
  assert.equal(convert(Number.NaN, 'BRL', 'USD'), 0);
});

test('roundMoney respects currencies without minor units', () => {
  assert.equal(roundMoney(1234.567, 'BRL'), 1234.57);
  assert.equal(roundMoney(1234.567, 'JPY'), 1235);
  assert.equal(roundMoney(59800.4, 'KRW'), 59800);
});

test('parseAmount understands Brazilian and international formats', () => {
  assert.equal(parseAmount('1.234,56'), 1234.56);
  assert.equal(parseAmount('R$ 1.234'), 1234);
  assert.equal(parseAmount('1234.56'), 1234.56);
  assert.equal(parseAmount('1,234.56'), 1234.56);
  assert.equal(parseAmount('45000'), 45000);
  assert.equal(parseAmount(''), null);
  assert.equal(parseAmount('abc'), null);
});

test('formatMoney produces a BRL string', () => {
  assert.match(formatMoney(1500, 'BRL'), /R\$\s?1\.500,00/);
});
