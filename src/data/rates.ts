import type { CurrencyCode, Source } from '../types';

/**
 * Reference exchange rates (units of currency per 1 USD).
 * These are APPROXIMATE market references gathered on 2026-11-27 from news
 * reports — not live quotes and not the rate you will get at an exchange
 * house. Update them before using any figure for a real decision.
 */
export const RATE_SOURCES: Source[] = [
  { id: 'fx-brl', title: 'Trading Economics — Brazilian real ~5.5–5.6 per USD (Nov 2026)', url: 'https://pt.tradingeconomics.com/brazil/currency/news/600061', accessed: '2026-11-27' },
  { id: 'fx-jpy', title: 'Trading Economics — Yen at 158.85 per USD (11 Nov 2026)', url: 'https://tradingeconomics.com/japan/currency/news/600191', accessed: '2026-11-27' },
  { id: 'fx-asia', title: 'Reuters via Interaksyon — Asian FX table: won 1,357, baht 33.5, yuan ~6.72 per USD (late Sep 2026)', url: 'https://interaksyon.philstar.com/business/2026/09/30/319963/rupiah-gains-korean-won-philippine-peso-weaken-among-mixed-asian-fx/', accessed: '2026-11-27' },
];

export const RATES_AS_OF = '2026-11-27';

export const PER_USD: Record<CurrencyCode, number> = {
  USD: 1,
  BRL: 5.55,
  THB: 33.5,
  JPY: 158.85,
  KRW: 1357,
  CNY: 6.72,
};

export const CURRENCY_LABEL: Record<CurrencyCode, string> = {
  BRL: 'Real (R$)',
  USD: 'US Dollar (US$)',
  THB: 'Thai Baht (฿)',
  JPY: 'Japanese Yen (¥)',
  KRW: 'Korean Won (₩)',
  CNY: 'Chinese Yuan (CN¥)',
};
