/**
 * Finance integration contract (v0 — DRAFT).
 *
 * Life Atlas does NOT store finances. It reads a read-only snapshot from the
 * owner's existing finance app through a provider that implements this
 * interface. The real app's architecture has not been inspected yet, so this
 * contract is intentionally minimal and will be adapted to the real API once
 * it is available (see docs/06-integration-contracts.md).
 */

export interface FinanceSnapshot {
  /** ISO timestamp of when the source produced the data. */
  asOf: string;
  currency: 'BRL';
  availableBalance: number;
  monthlyIncome: number;
  monthlyExpenses: number;
  monthlyBudget: number;
  reserved: number;
  /** income − expenses, as reported by the source (never computed from guesses). */
  monthlySavingCapacity: number;
}

export interface ExternalGoal {
  id: string;
  name: string;
  target: number;
  saved: number;
}

export interface FinanceProvider {
  readonly id: string;
  readonly label: string;
  /** True for demo/mock data. The UI must show a visible "mock" badge. */
  readonly isMock: boolean;
  getSnapshot(): Promise<FinanceSnapshot>;
  listGoals(): Promise<ExternalGoal[]>;
}

export class FinanceUnavailableError extends Error {}
