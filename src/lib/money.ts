import type { CurrencyCode } from '../types';
import { PER_USD } from '../data/rates';

/** Convert an amount between currencies using reference USD cross rates. */
export function convert(amount: number, from: CurrencyCode, to: CurrencyCode, rates: Record<CurrencyCode, number> = PER_USD): number {
  if (!Number.isFinite(amount)) return 0;
  if (from === to) return amount;
  const usd = amount / rates[from];
  return usd * rates[to];
}

/** Round to cents (or whole units for currencies without minor units). */
export function roundMoney(amount: number, currency: CurrencyCode): number {
  const noMinor = currency === 'JPY' || currency === 'KRW';
  return noMinor ? Math.round(amount) : Math.round(amount * 100) / 100;
}

const LOCALE: Record<CurrencyCode, string> = {
  BRL: 'pt-BR', USD: 'en-US', THB: 'th-TH', JPY: 'ja-JP', KRW: 'ko-KR', CNY: 'zh-CN',
};

export function formatMoney(amount: number, currency: CurrencyCode = 'BRL', opts: { compact?: boolean } = {}): string {
  const safe = Number.isFinite(amount) ? amount : 0;
  const noMinor = currency === 'JPY' || currency === 'KRW';
  return new Intl.NumberFormat(LOCALE[currency], {
    style: 'currency',
    currency,
    maximumFractionDigits: opts.compact || noMinor ? 0 : 2,
    minimumFractionDigits: opts.compact || noMinor ? 0 : 2,
    notation: opts.compact && Math.abs(safe) >= 100_000 ? 'compact' : 'standard',
  }).format(safe);
}

export function formatBRL(amount: number, compact = false): string {
  return formatMoney(amount, 'BRL', { compact });
}

/** Parse user input such as "1.234,56", "1234.56" or "R$ 1.234" into a number. */
export function parseAmount(input: string): number | null {
  const cleaned = input.replace(/[^\d,.-]/g, '').trim();
  if (!cleaned) return null;
  let normalized = cleaned;
  const lastComma = cleaned.lastIndexOf(',');
  const lastDot = cleaned.lastIndexOf('.');
  if (lastComma > lastDot) {
    normalized = cleaned.replace(/\./g, '').replace(',', '.');
  } else if (lastDot > lastComma && lastComma !== -1) {
    normalized = cleaned.replace(/,/g, '');
  } else if (lastComma === -1 && /^-?\d{1,3}(\.\d{3})+$/.test(cleaned)) {
    // "1.234" or "1.234.567" — dots used as thousands separators (pt-BR)
    normalized = cleaned.replace(/\./g, '');
  }
  const value = Number(normalized);
  return Number.isFinite(value) ? value : null;
}
