import type { BudgetCategory, City, ItineraryDay, Trip } from '../types';
import { addDays, formatDate } from './dates';
import { formatBRL } from './money';

export function allCities(trip: Trip): City[] {
  return trip.countries.flatMap((c) => c.cities);
}

export function cityById(trip: Trip, id: string): City | undefined {
  return allCities(trip).find((c) => c.id === id);
}

export function countryOfCity(trip: Trip, cityId: string) {
  return trip.countries.find((c) => c.cities.some((city) => city.id === cityId));
}

export function totalDays(trip: Trip): number {
  return trip.countries.reduce((s, c) => s + c.days, 0);
}

/** Date of a given trip day (1-based) when a start date is set. */
export function dateOfDay(trip: Trip, day: number): string | null {
  return trip.startDate ? addDays(trip.startDate, day - 1) : null;
}

/** Days are consistent when every country's city days add up to the country days and itinerary covers each day once. */
export function validateTrip(trip: Trip): string[] {
  const issues: string[] = [];
  for (const country of trip.countries) {
    const cityDays = country.cities.reduce((s, c) => s + c.days, 0);
    if (cityDays !== country.days) issues.push(`${country.name}: cities add up to ${cityDays} days, expected ${country.days}.`);
  }
  const expected = totalDays(trip);
  const dayNumbers = trip.days.map((d) => d.day).sort((a, b) => a - b);
  if (dayNumbers.length !== expected) issues.push(`Itinerary has ${dayNumbers.length} days, expected ${expected}.`);
  dayNumbers.forEach((n, i) => { if (n !== i + 1) issues.push(`Day ${i + 1} is missing or duplicated.`); });
  for (const city of allCities(trip)) {
    const count = trip.days.filter((d) => d.cityId === city.id).length;
    if (count !== city.days) issues.push(`${city.name}: ${count} itinerary days, expected ${city.days}.`);
  }
  return [...new Set(issues)];
}

export interface PlanningProgress {
  percent: number;
  parts: { label: string; value: number }[];
}

/**
 * Planning percentage = average of four transparent indicators:
 * itinerary days with activities, checklist completion, budget lines with a
 * planned amount (all 4 main categories per country), and cities with a
 * lodging booking recorded.
 */
export function planningProgress(trip: Trip): PlanningProgress {
  const daysFilled = trip.days.length ? trip.days.filter((d) => d.activities.length > 0).length / Math.max(totalDays(trip), 1) : 0;
  const checklist = trip.checklist.length ? trip.checklist.filter((c) => c.done).length / trip.checklist.length : 0;
  const mainCats: BudgetCategory[] = ['lodging', 'food', 'transport', 'activities'];
  const neededBudget = trip.countries.length * mainCats.length;
  const haveBudget = trip.countries.reduce((s, c) => s + mainCats.filter((cat) => trip.budget.some((b) => b.countryCode === c.code && b.category === cat && b.planned > 0)).length, 0);
  const budget = neededBudget ? haveBudget / neededBudget : 0;
  const stayCities = allCities(trip).filter((c) => !c.name.includes('(departure)'));
  const lodging = stayCities.length ? stayCities.filter((c) => trip.bookings.some((b) => b.type === 'lodging' && b.cityId === c.id)).length / stayCities.length : 0;
  const parts = [
    { label: 'Itinerary days planned', value: daysFilled },
    { label: 'Checklist completed', value: checklist },
    { label: 'Budget defined', value: budget },
    { label: 'Lodging recorded', value: lodging },
  ];
  const percent = Math.round((parts.reduce((s, p) => s + Math.min(1, p.value), 0) / parts.length) * 100);
  return { percent, parts };
}

export function budgetTotals(trip: Trip, countryCode?: string) {
  const lines = trip.budget.filter((b) => !countryCode || b.countryCode === countryCode);
  const planned = lines.reduce((s, b) => s + (b.planned || 0), 0);
  const actual = lines.reduce((s, b) => s + (b.actual || 0), 0);
  const withActual = lines.filter((b) => typeof b.actual === 'number').length;
  return { planned, actual, difference: actual - planned, withActual, count: lines.length };
}

export function reorderActivities(day: ItineraryDay, from: number, to: number): ItineraryDay {
  if (from === to || from < 0 || to < 0 || from >= day.activities.length || to >= day.activities.length) return day;
  const activities = [...day.activities];
  const [moved] = activities.splice(from, 1);
  activities.splice(to, 0, moved);
  return { ...day, activities };
}

/** Plain Markdown export of the itinerary (used for download + sharing). */
export function itineraryToMarkdown(trip: Trip): string {
  const lines: string[] = [];
  lines.push(`# ${trip.name}${trip.subtitle ? `, ${trip.subtitle}` : ''}`, '');
  if (trip.isDemo) lines.push('> Plan in progress: no bookings yet, prices are researched estimates and times are approximate.', '');
  for (const country of trip.countries) {
    lines.push(`## ${country.flag} ${country.name} (${country.days} days)`, '');
    for (const day of trip.days.filter((d) => country.cities.some((c) => c.id === d.cityId))) {
      const city = cityById(trip, day.cityId);
      const date = dateOfDay(trip, day.day);
      lines.push(`### Day ${day.day}${date ? ` · ${formatDate(date)}` : ''}, ${city?.name ?? ''}: ${day.title}`);
      if (day.transfer) lines.push(`- 🚆 **${day.transfer.mode}** ${day.transfer.from} → ${day.transfer.to} (${day.transfer.duration})${day.transfer.note ? `, ${day.transfer.note}` : ''}`);
      for (const act of day.activities) lines.push(`- ${act.time ? `${act.time} · ` : ''}${act.title}${act.notes ? ` _(${act.notes})_` : ''}`);
      lines.push('');
    }
  }
  const totals = budgetTotals(trip);
  lines.push('## Budget (estimates)', '', `Planned total: ${formatBRL(totals.planned)} (excluding international flights)`, '');
  if (trip.adjustments?.length) {
    lines.push('## Route adjustments', '');
    trip.adjustments.forEach((adj) => lines.push(`- ${adj}`));
  }
  return lines.join('\n');
}

export function downloadText(filename: string, content: string, type = 'text/markdown') {
  const blob = new Blob([content], { type: `${type};charset=utf-8` });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  link.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
