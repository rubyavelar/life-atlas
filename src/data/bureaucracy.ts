/**
 * Paperwork for the 45-day trip (Brazilian passport holder), researched on
 * 2026-11-27. Every item points to sources in src/data/sources.ts. Rules and
 * prices change: re-check on the official sites a few weeks before the trip.
 *
 * Money values are ESTIMATES (ranges), never confirmed prices. Items marked
 * `assumption: true` have no specific source and are planning guesses.
 */
import { COST_ESTIMATES, COUNTRY_DAYS, DAILY_SPLIT, countryRange } from './costEstimates';
import { convert } from '../lib/money';

export type PaperStatus = 'required' | 'recommended' | 'depends' | 'optional';

export interface PaperItem {
  id: string;
  title: string;
  /** Country code or 'BR' / 'ALL'. */
  scope: 'TH' | 'JP' | 'KR' | 'CN' | 'BR' | 'ALL';
  status: PaperStatus;
  /** When to do it. */
  when: string;
  /** Cost, as written (estimate or official fee). */
  cost?: string;
  details: string;
  /** Official place to do it. */
  link?: { label: string; url: string };
  sourceIds: string[];
  assumption?: boolean;
}

export interface PaperSection {
  id: 'entry' | 'arrival' | 'health' | 'insurance' | 'money' | 'return';
  title: string;
  intro: string;
  items: PaperItem[];
}

export const PAPERWORK: PaperSection[] = [
  {
    id: 'entry', title: 'Entry rules (visa / authorization)', intro: 'What each country asks from a Brazilian tourist.',
    items: [
      { id: 'p-passport', scope: 'ALL', status: 'required', title: 'Passport valid for 6+ months after the return', when: 'Before buying flights', details: 'Commonly asked by Thailand and a safe rule for the four countries. Japan asks for a biometric (IC) passport for the visa waiver.', sourceIds: ['yf-th', 'visa-jp'] },
      { id: 'p-th', scope: 'TH', status: 'required', title: 'Thailand: no visa (up to 90 days)', when: '-', cost: 'Free', details: 'Visa exemption for Brazilians. Keep proof of onward travel (the flight to Japan).', sourceIds: ['visa-th'] },
      { id: 'p-jp', scope: 'JP', status: 'required', title: 'Japan: visa waiver (up to 90 days)', when: '-', cost: 'Free', details: 'Waiver for Brazilians extended until 29 Sep 2029.', sourceIds: ['visa-jp'] },
      { id: 'p-kr', scope: 'KR', status: 'required', title: 'South Korea: K-ETA', when: 'At least 72 h before the flight to Seoul', cost: 'KRW 10,000 (≈ R$ 40)', details: 'Brazil was not on the 2026 temporary exemption list. Apply only on the official site.', link: { label: 'k-eta.go.kr', url: 'https://www.k-eta.go.kr/' }, sourceIds: ['visa-kr', 'keta-ext', 'keta-official'] },
      { id: 'p-cn', scope: 'CN', status: 'required', title: 'China: visa-free entry (up to 30 days)', when: '-', cost: 'Free', details: 'Policy for Brazilian ordinary passports valid until 31 Dec 2026. If the trip is in 2027 or later, check if it was extended; if not, a tourist visa (L) is needed.', sourceIds: ['visa-cn'] },
    ],
  },
  {
    id: 'arrival', title: 'Arrival cards and declarations', intro: 'Online forms to fill in before landing. All official ones are free unless stated.',
    items: [
      { id: 'p-tdac', scope: 'TH', status: 'required', title: 'Thailand Digital Arrival Card (TDAC)', when: 'Within 3 days before arrival', cost: 'Free', details: 'Online form; keep the confirmation (QR) on the phone.', sourceIds: ['tdac', 'visa-th'] },
      { id: 'p-vjw', scope: 'JP', status: 'optional', title: 'Visit Japan Web', when: 'Before the flight to Tokyo', cost: 'Free', details: 'Immigration and customs in one QR code. Optional, but it makes the airport faster.', link: { label: 'vjw.digital.go.jp', url: 'https://www.vjw.digital.go.jp/' }, sourceIds: ['vjw'] },
      { id: 'p-kr-arrival', scope: 'KR', status: 'optional', title: 'Korea e-Arrival Card: not needed with K-ETA', when: '-', details: 'K-ETA holders do not need to submit an arrival card.', sourceIds: ['kr-arrival'] },
      { id: 'p-cn-arrival', scope: 'CN', status: 'required', title: 'China Arrival Card (online or paper)', when: 'Before landing in Beijing', cost: 'Free', details: 'Online since 20 Nov 2025 on the NIA site, the "NIA 12367" app or the WeChat/Alipay mini program. A paper card is still available at the airport. Beware of fake sites that charge a fee.', link: { label: 's.nia.gov.cn', url: 'https://s.nia.gov.cn/ArrivalCardFillingPC/' }, sourceIds: ['cn-arrival', 'cn-arrival-fraud'] },
    ],
  },
  {
    id: 'health', title: 'Vaccines and health', intro: 'General guidance from public health sources. It does not replace a consultation: book a travel medicine appointment (e.g. a public "centro de vacinação do viajante" or a clinic) 4 to 8 weeks before the trip.',
    items: [
      { id: 'p-routine', scope: 'ALL', status: 'recommended', title: 'Routine vaccines up to date (including MMR and flu)', when: '4–8 weeks before', details: 'Check the vaccination card.', sourceIds: ['cdc-th'] },
      { id: 'p-hep', scope: 'ALL', status: 'recommended', title: 'Hepatitis A, hepatitis B and typhoid', when: '4–8 weeks before (some need more than one dose)', details: 'Strongly recommended for Thailand by the CDC. Ask the doctor which ones you still need.', sourceIds: ['cdc-th'] },
      { id: 'p-je', scope: 'TH', status: 'depends', title: 'Japanese encephalitis', when: 'Ask at the consultation', details: 'Depends on the risk: rural areas, long stays, or the north of Thailand in the May–October season.', sourceIds: ['cdc-th'] },
      { id: 'p-yf', scope: 'TH', status: 'required', title: 'Yellow fever certificate (CIVP)', when: 'Vaccine at least 10 days before; then issue the CIVP', cost: 'Free in Brazil (SUS/Anvisa)', details: 'Thailand may ask travellers coming from Brazil. Keep the international certificate with the passport.', sourceIds: ['yf-th'] },
      { id: 'p-meds', scope: 'ALL', status: 'recommended', title: 'Personal medicines with prescription', when: 'Before packing', details: 'Keep them in hand luggage, in the original box, with the prescription (in English if possible).', sourceIds: [], assumption: true },
    ],
  },
  {
    id: 'insurance', title: 'Insurance', intro: 'Not legally required by these four countries for tourists, but strongly advised for 45 days far from home.',
    items: [
      { id: 'p-ins', scope: 'ALL', status: 'recommended', title: 'Travel insurance for 45 days (Asia / "Mundo")', when: 'When you buy the flights', cost: '≈ R$ 12–24 per day → R$ 540–1,080 for 45 days', details: 'Average prices for a plan with US$ 30,000 medical cover. Check that it covers adventure activities (glass bridge, hiking) and lost luggage.', sourceIds: ['insurance-asia', 'insurance-asia-2'] },
    ],
  },
  {
    id: 'money', title: 'Money and payments', intro: 'Practical items, not legal requirements.',
    items: [
      { id: 'p-card', scope: 'ALL', status: 'recommended', title: 'International card with low FX fees + a backup card', when: 'Before the trip', details: 'Keep the two cards in different bags.', sourceIds: [], assumption: true },
      { id: 'p-cnpay', scope: 'CN', status: 'recommended', title: 'Mobile payment that works in China (Alipay or WeChat Pay with a foreign card)', when: 'Set up in Brazil, test before landing', details: 'Many places in China prefer mobile payments.', sourceIds: [], assumption: true },
    ],
  },
  {
    id: 'return', title: 'Coming back to Brazil', intro: 'Receita Federal rules for the return flight.',
    items: [
      { id: 'p-edbv', scope: 'BR', status: 'depends', title: 'e-DBV: declare goods above the US$ 1,000 quota', when: 'Before landing in Brazil', details: 'Quota of US$ 1,000 for purchases abroad (air travel), plus the arrival duty-free quota. Above that, declare in the e-DBV and pay the tax.', link: { label: 'gov.br e-DBV', url: 'https://www.gov.br/pt-br/servicos/declarar-bens-para-viagem-internacional-dbv' }, sourceIds: ['br-edbv', 'br-quota'] },
      { id: 'p-cash', scope: 'BR', status: 'depends', title: 'Cash above US$ 10,000 must be declared', when: 'When leaving and when entering Brazil', details: 'Applies on departure and on arrival.', sourceIds: ['br-edbv'] },
    ],
  },
];

// ------------------------------------------------------------ Cost overview

/** Round trip Brazil ↔ Asia (per person). The route arrives in Bangkok and
 * leaves from Changsha, so the real ticket is multi-city: the range below
 * widens the São Paulo–Bangkok round-trip average to cover that (assumption). */
export const FLIGHT_ESTIMATE = {
  sourceRange: { low: 6331, high: 7975 },
  planningRange: { low: 6500, high: 10000 },
  sourceIds: ['flights-gru-bkk'],
};

export const INSURANCE_ESTIMATE = { perDayLow: 12, perDayHigh: 24, days: 45, sourceIds: ['insurance-asia', 'insurance-asia-2'] };

/** Lodging per night by country, from the daily budget × the lodging share
 * of the daily split (the split is an assumption, see costEstimates.ts). */
export function lodgingPerNight(countryCode: string) {
  const daily = COST_ESTIMATES.find((e) => e.countryCode === countryCode && e.category === 'daily');
  if (!daily) return null;
  const share = DAILY_SPLIT.lodging;
  return {
    low: convert(daily.low * share, daily.currency, 'BRL'),
    high: convert(daily.high * share, daily.currency, 'BRL'),
    nights: COUNTRY_DAYS[countryCode] ?? 0,
    sourceIds: daily.sourceIds,
  };
}

/** Whole-trip range: on-trip budget + international flights + insurance. */
export function tripTotalRange() {
  const onTrip = Object.keys(COUNTRY_DAYS).reduce((acc, c) => {
    const r = countryRange(c);
    return { low: acc.low + r.low, high: acc.high + r.high };
  }, { low: 0, high: 0 });
  const ins = { low: INSURANCE_ESTIMATE.perDayLow * INSURANCE_ESTIMATE.days, high: INSURANCE_ESTIMATE.perDayHigh * INSURANCE_ESTIMATE.days };
  return {
    onTrip,
    flights: FLIGHT_ESTIMATE.planningRange,
    insurance: ins,
    total: { low: onTrip.low + FLIGHT_ESTIMATE.planningRange.low + ins.low, high: onTrip.high + FLIGHT_ESTIMATE.planningRange.high + ins.high },
  };
}

export const paperworkSourceIds = () => [...new Set(PAPERWORK.flatMap((s) => s.items.flatMap((i) => i.sourceIds)).concat(FLIGHT_ESTIMATE.sourceIds, INSURANCE_ESTIMATE.sourceIds))];
