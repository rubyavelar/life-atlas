import type { ExternalGoal, FinanceProvider, FinanceSnapshot } from './types';

/**
 * MOCK ADAPTER — fictional numbers for the public demo.
 * It exists so the UI and the contract can be built and tested before the
 * real finance app is connected. Never replace these values with real data:
 * real data must come from a real adapter, at runtime, on the owner's device.
 */
export class MockFinanceAdapter implements FinanceProvider {
  readonly id = 'mock';
  readonly label = 'Mock finance adapter (fictional data)';
  readonly isMock = true;

  constructor(private readonly latencyMs = 350, private readonly fail = false) {}

  private wait<T>(value: T): Promise<T> {
    return new Promise((resolve, reject) => setTimeout(() => (this.fail ? reject(new Error('Mock failure')) : resolve(value)), this.latencyMs));
  }

  getSnapshot(): Promise<FinanceSnapshot> {
    return this.wait({
      asOf: new Date().toISOString(),
      currency: 'BRL',
      availableBalance: 8200,
      monthlyIncome: 6500,
      monthlyExpenses: 4300,
      monthlyBudget: 4500,
      reserved: 2400,
      monthlySavingCapacity: 2200,
    });
  }

  listGoals(): Promise<ExternalGoal[]> {
    return this.wait([
      { id: 'ext_travel', name: 'Travel (mock)', target: 45000, saved: 9000 },
      { id: 'ext_reserve', name: 'Emergency reserve (mock)', target: 12000, saved: 7200 },
    ]);
  }
}

export const financeProviders: FinanceProvider[] = [new MockFinanceAdapter()];
export const defaultFinanceProvider = financeProviders[0];
