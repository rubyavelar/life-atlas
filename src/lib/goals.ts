import type { Goal } from '../types';
import { addMonths, monthsBetween, parseISO } from './dates';

export interface GoalProjection {
  percent: number;          // 0–100, clamped
  remaining: number;        // >= 0
  /** Monthly saving needed to hit target by targetDate (null when no date). */
  requiredMonthly: number | null;
  monthsLeft: number | null;
  /** Months to finish at the current monthly contribution (null when contribution is 0). */
  monthsToFinish: number | null;
  forecastDate: Date | null;
  onTrack: boolean | null;
  completed: boolean;
}

const round2 = (n: number) => Math.round(n * 100) / 100;

export function projectGoal(goal: Pick<Goal, 'target' | 'saved' | 'monthlyContribution' | 'targetDate'>, now: Date = new Date()): GoalProjection {
  const target = Math.max(0, goal.target || 0);
  const saved = Math.max(0, goal.saved || 0);
  const monthly = Math.max(0, goal.monthlyContribution || 0);
  const remaining = round2(Math.max(0, target - saved));
  const percent = target === 0 ? 0 : Math.min(100, round2((saved / target) * 100));
  const completed = target > 0 && remaining === 0;

  let monthsLeft: number | null = null;
  let requiredMonthly: number | null = null;
  if (goal.targetDate) {
    monthsLeft = monthsBetween(now, parseISO(goal.targetDate));
    requiredMonthly = completed ? 0 : monthsLeft === 0 ? remaining : round2(remaining / monthsLeft);
  }

  let monthsToFinish: number | null = null;
  let forecastDate: Date | null = null;
  if (completed) {
    monthsToFinish = 0;
    forecastDate = now;
  } else if (monthly > 0) {
    monthsToFinish = Math.ceil(remaining / monthly);
    forecastDate = addMonths(now, monthsToFinish);
  }

  let onTrack: boolean | null = null;
  if (completed) onTrack = true;
  else if (requiredMonthly !== null && monthsLeft !== null && monthsLeft > 0) onTrack = monthly >= requiredMonthly;
  else if (monthsLeft === 0) onTrack = false;

  return { percent, remaining, requiredMonthly, monthsLeft, monthsToFinish, forecastDate, onTrack, completed };
}

/**
 * "Impact of budget changes": how many months a change in the monthly
 * contribution adds (+) or removes (−) from the forecast.
 */
export function contributionImpact(goal: Pick<Goal, 'target' | 'saved' | 'monthlyContribution' | 'targetDate'>, delta: number, now: Date = new Date()) {
  const before = projectGoal(goal, now);
  const after = projectGoal({ ...goal, monthlyContribution: Math.max(0, goal.monthlyContribution + delta) }, now);
  const diff = before.monthsToFinish !== null && after.monthsToFinish !== null ? after.monthsToFinish - before.monthsToFinish : null;
  return { before, after, monthsDifference: diff };
}

/** Sum of required monthly savings across goals with a target date. */
export function totalRequiredMonthly(goals: Goal[], now: Date = new Date()): number {
  return round2(goals.reduce((sum, g) => sum + (projectGoal(g, now).requiredMonthly ?? 0), 0));
}
