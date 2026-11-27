import type { BudgetCategory, BudgetLine, CurrencyCode } from '../types';
import { convert } from '../lib/money';

/**
 * Cost ESTIMATES for the demo trip. Nothing here is a confirmed price.
 * - `perDay` items are multiplied by the number of days in that country.
 * - `verified: false` means the value is a planning assumption without a
 *   specific source (e.g. a short flight we could not price) — flagged in UI.
 */
export interface CostEstimate {
  id: string;
  countryCode: string;
  label: string;
  low: number;
  high: number;
  currency: CurrencyCode;
  kind: 'perDay' | 'oneOff';
  category: BudgetCategory | 'daily';
  sourceIds: string[];
  verified: boolean;
}

export const COUNTRY_DAYS: Record<string, number> = { TH: 15, JP: 10, KR: 5, CN: 15 };

/**
 * How a mid-range daily budget is split across categories. This split is a
 * planning ASSUMPTION (documented in docs), not a sourced figure.
 */
export const DAILY_SPLIT: Record<Exclude<BudgetCategory, 'other'>, number> = {
  lodging: 0.4,
  food: 0.25,
  transport: 0.1,
  activities: 0.25,
};

export const COST_ESTIMATES: CostEstimate[] = [
  // Daily mid-range budgets (per person, per day)
  { id: 'th-daily', countryCode: 'TH', label: 'Mid-range daily budget (lodging, food, local transport, sights)', low: 50, high: 80, currency: 'USD', kind: 'perDay', category: 'daily', sourceIds: ['cost-th-cn'], verified: true },
  { id: 'jp-daily', countryCode: 'JP', label: 'Mid-range daily budget (East Asia average → Tokyo level)', low: 126, high: 176, currency: 'USD', kind: 'perDay', category: 'daily', sourceIds: ['cost-east-asia'], verified: true },
  { id: 'kr-daily', countryCode: 'KR', label: 'Daily budget (budget → backpacker-plus)', low: 55, high: 91, currency: 'USD', kind: 'perDay', category: 'daily', sourceIds: ['cost-kr', 'cost-kr-2'], verified: true },
  { id: 'cn-daily', countryCode: 'CN', label: 'Mid-range daily budget', low: 70, high: 120, currency: 'USD', kind: 'perDay', category: 'daily', sourceIds: ['cost-th-cn'], verified: true },

  // Intercity transport — Thailand
  { id: 'th-bkk-cnx', countryCode: 'TH', label: 'Flight Bangkok → Chiang Mai', low: 30, high: 75, currency: 'USD', kind: 'oneOff', category: 'transport', sourceIds: ['cnx-bkk-price'], verified: true },
  { id: 'th-cnx-hkt', countryCode: 'TH', label: 'Flight Chiang Mai → Phuket (nonstop)', low: 52, high: 150, currency: 'USD', kind: 'oneOff', category: 'transport', sourceIds: ['cnx-hkt-price'], verified: true },
  { id: 'th-hkt-ppi', countryCode: 'TH', label: 'Ferry Phuket → Phi Phi', low: 600, high: 1500, currency: 'THB', kind: 'oneOff', category: 'transport', sourceIds: [], verified: false },
  { id: 'th-ppi-kbv', countryCode: 'TH', label: 'Ferry Phi Phi → Krabi / Ao Nang', low: 480, high: 1000, currency: 'THB', kind: 'oneOff', category: 'transport', sourceIds: ['ppi-kbv'], verified: true },

  // Japan
  { id: 'jp-kbv-tyo', countryCode: 'JP', label: 'Flight Krabi → Tokyo (1 connection, one-way)', low: 300, high: 600, currency: 'USD', kind: 'oneOff', category: 'transport', sourceIds: ['kbv-tyo-price'], verified: false },
  { id: 'jp-bus-kwg', countryCode: 'JP', label: 'Highway bus Shinjuku → Kawaguchiko', low: 2000, high: 2200, currency: 'JPY', kind: 'oneOff', category: 'transport', sourceIds: ['shinjuku-kwg'], verified: true },
  { id: 'jp-bus-mishima', countryCode: 'JP', label: 'Express bus Kawaguchiko → Mishima', low: 2500, high: 2500, currency: 'JPY', kind: 'oneOff', category: 'transport', sourceIds: ['kwg-mishima'], verified: true },
  { id: 'jp-shinkansen', countryCode: 'JP', label: 'Shinkansen Mishima → Kyoto (reserved seat)', low: 10780, high: 11310, currency: 'JPY', kind: 'oneOff', category: 'transport', sourceIds: ['mishima-kyoto'], verified: true },
  { id: 'jp-kyo-osa', countryCode: 'JP', label: 'Train Kyoto → Osaka', low: 600, high: 1500, currency: 'JPY', kind: 'oneOff', category: 'transport', sourceIds: [], verified: false },

  // Korea
  { id: 'kr-osa-sel', countryCode: 'KR', label: 'Flight Osaka → Seoul', low: 100, high: 250, currency: 'USD', kind: 'oneOff', category: 'transport', sourceIds: [], verified: false },
  { id: 'kr-ktx', countryCode: 'KR', label: 'KTX Seoul → Busan', low: 59800, high: 59800, currency: 'KRW', kind: 'oneOff', category: 'transport', sourceIds: ['ktx'], verified: true },
  { id: 'kr-keta', countryCode: 'KR', label: 'K-ETA travel authorization', low: 10000, high: 10300, currency: 'KRW', kind: 'oneOff', category: 'other', sourceIds: ['visa-kr'], verified: true },

  // China
  { id: 'cn-pus-pek', countryCode: 'CN', label: 'Flight Busan → Beijing', low: 150, high: 350, currency: 'USD', kind: 'oneOff', category: 'transport', sourceIds: [], verified: false },
  { id: 'cn-pek-sha', countryCode: 'CN', label: 'High-speed train Beijing → Shanghai (2nd class)', low: 553, high: 673, currency: 'CNY', kind: 'oneOff', category: 'transport', sourceIds: ['pek-sha-price'], verified: true },
  { id: 'cn-sha-ckg', countryCode: 'CN', label: 'Flight Shanghai → Chongqing', low: 500, high: 1200, currency: 'CNY', kind: 'oneOff', category: 'transport', sourceIds: [], verified: false },
  { id: 'cn-ckg-zjj', countryCode: 'CN', label: 'High-speed train Chongqing → Zhangjiajie (2nd class)', low: 191, high: 261, currency: 'CNY', kind: 'oneOff', category: 'transport', sourceIds: ['ckg-zjj'], verified: true },
  { id: 'cn-zjj-frz', countryCode: 'CN', label: 'High-speed train Zhangjiajie → Furongzhen', low: 30, high: 40, currency: 'CNY', kind: 'oneOff', category: 'transport', sourceIds: ['zjj-furong'], verified: true },
  { id: 'cn-frz-csx', countryCode: 'CN', label: 'Train Furongzhen → Changsha (departure city)', low: 187, high: 203, currency: 'CNY', kind: 'oneOff', category: 'transport', sourceIds: ['changsha-furong'], verified: true },
];

export const midpoint = (e: Pick<CostEstimate, 'low' | 'high'>) => (e.low + e.high) / 2;

/** Total of one estimate in a target currency (per-day items × days). */
export function estimateTotal(e: CostEstimate, which: 'low' | 'mid' | 'high', to: CurrencyCode = 'BRL'): number {
  const base = which === 'low' ? e.low : which === 'high' ? e.high : midpoint(e);
  const qty = e.kind === 'perDay' ? COUNTRY_DAYS[e.countryCode] ?? 0 : 1;
  return convert(base * qty, e.currency, to);
}

export function countryRange(countryCode: string, to: CurrencyCode = 'BRL') {
  const items = COST_ESTIMATES.filter((e) => e.countryCode === countryCode);
  return {
    low: items.reduce((s, e) => s + estimateTotal(e, 'low', to), 0),
    mid: items.reduce((s, e) => s + estimateTotal(e, 'mid', to), 0),
    high: items.reduce((s, e) => s + estimateTotal(e, 'high', to), 0),
  };
}

const round = (n: number) => Math.round(n);

/** Build the planned budget lines (BRL, status "estimate") from the estimates. */
export function buildBudgetLines(): BudgetLine[] {
  const lines: BudgetLine[] = [];
  for (const country of Object.keys(COUNTRY_DAYS)) {
    const daily = COST_ESTIMATES.find((e) => e.countryCode === country && e.category === 'daily');
    const extras = COST_ESTIMATES.filter((e) => e.countryCode === country && e.category !== 'daily');
    const dailyTotal = daily ? estimateTotal(daily, 'mid') : 0;
    (Object.keys(DAILY_SPLIT) as (keyof typeof DAILY_SPLIT)[]).forEach((cat) => {
      const extra = extras.filter((e) => e.category === cat).reduce((s, e) => s + estimateTotal(e, 'mid'), 0);
      lines.push({
        id: `bl_${country}_${cat}`,
        countryCode: country,
        category: cat,
        planned: round(dailyTotal * DAILY_SPLIT[cat] + extra),
        status: 'estimate',
        sourceIds: [...(daily?.sourceIds ?? []), ...extras.filter((e) => e.category === cat).flatMap((e) => e.sourceIds)],
        note: cat === 'transport' ? 'Local transport share + intercity legs (international flights from/to Brazil not included).' : undefined,
      });
    });
    const other = extras.filter((e) => e.category === 'other');
    if (other.length) {
      lines.push({
        id: `bl_${country}_other`, countryCode: country, category: 'other',
        planned: round(other.reduce((s, e) => s + estimateTotal(e, 'mid'), 0)),
        status: 'estimate', sourceIds: other.flatMap((e) => e.sourceIds),
      });
    }
  }
  return lines;
}
