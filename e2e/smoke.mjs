// End-to-end smoke test: opens every route, checks for console errors and
// key content, exercises keyboard navigation in Presentation Mode, and saves
// screenshots to e2e/screenshots/. Usage: node e2e/smoke.mjs [baseUrl]
import { chromium } from 'playwright';
import { mkdirSync } from 'node:fs';

const base = process.argv[2] ?? 'http://localhost:4173/';
const out = new URL('./screenshots/', import.meta.url).pathname;
mkdirSync(out, { recursive: true });

const browser = await chromium.launch({ executablePath: process.env.CHROME_PATH || undefined });
const results = [];
const errors = [];

async function check(page, name, hash, expectText, viewport) {
  if (viewport) await page.setViewportSize(viewport);
  await page.goto(`${base}#${hash}`, { waitUntil: 'domcontentloaded' });
  await page.waitForTimeout(900);
  const body = await page.locator('body').innerText();
  const ok = body.includes(expectText);
  results.push(`${ok ? 'PASS' : 'FAIL'}  ${name} (${hash}) — expects "${expectText}"`);
  await page.screenshot({ path: `${out}${name}.png`, fullPage: false });
}

const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
page.on('console', (m) => { if (m.type() === 'error' && !/Failed to load resource|ERR_|net::/.test(m.text())) errors.push(`[console] ${m.text()}`); });
page.on('pageerror', (e) => errors.push(`[pageerror] ${e.message}`));

await check(page, '01-dashboard', '/', 'Shortcuts');
await check(page, '02-travel-list', '/travel', 'My Dream Asian Adventure');
await check(page, '03-trip-itinerary', '/travel/trip_asian_adventure', 'Final travel & departure');
for (const tab of ['map', 'calendar', 'timeline', 'cards', 'budget', 'checklist', 'bookings', 'notes', 'destinations', 'sources']) {
  await check(page, `04-trip-${tab}`, `/travel/trip_asian_adventure?tab=${tab}`, 'My Dream Asian Adventure');
}
await check(page, '05-wishlist', '/wishlist', 'Travel camera');
await check(page, '06-goals', '/goals', 'Asian Adventure fund');
await check(page, '07-planner', '/planner', 'Rehearse the presentation');
await check(page, '08-finance', '/finance', 'MOCK adapter');
await check(page, '09-design-system', '/design-system', 'Color palette');
await check(page, '10-settings', '/settings', 'Backup');
await check(page, '11-not-found', '/nowhere', 'Page not found');

// Presentation
await check(page, '20-present-cover', '/present', 'My Dream Asian Adventure');
await page.keyboard.press('ArrowRight');
await page.waitForTimeout(700);
results.push(`${(await page.locator('body').innerText()).includes('Why I want to visit Asia') ? 'PASS' : 'FAIL'}  ArrowRight goes to slide 2`);
await page.screenshot({ path: `${out}21-present-why.png` });
await page.keyboard.press('ArrowRight');
await page.waitForTimeout(900);
await page.screenshot({ path: `${out}22-present-map.png` });
await page.getByRole('button', { name: /Busan, 2 days/ }).click();
await page.waitForTimeout(300);
results.push(`${(await page.locator('.la-map-info').innerText()).includes('Busan') ? 'PASS' : 'FAIL'}  Map click shows city info (${(await page.locator('.la-map-info').innerText()).split('\n')[0]})`);
await page.screenshot({ path: `${out}23-present-map-selected.png` });
await page.keyboard.press('n');
await page.waitForTimeout(300);
results.push(`${await page.locator('.la-present__notes').isVisible() ? 'PASS' : 'FAIL'}  N toggles speaker notes`);
await page.screenshot({ path: `${out}24-present-notes.png` });
await page.keyboard.press('n');
await page.keyboard.press('o');
await page.waitForTimeout(300);
results.push(`${await page.locator('.la-present__overview').isVisible() ? 'PASS' : 'FAIL'}  O opens overview`);
await page.screenshot({ path: `${out}25-present-overview.png` });
await page.keyboard.press('Escape');
await page.keyboard.press('End');
await page.waitForTimeout(700);
results.push(`${(await page.locator('body').innerText()).includes('How I built this project') ? 'PASS' : 'FAIL'}  End jumps to last slide`);
await page.screenshot({ path: `${out}26-present-last.png` });
await page.reload();
await page.waitForTimeout(800);
results.push(`${(await page.locator('body').innerText()).includes('How I built this project') ? 'PASS' : 'FAIL'}  Refresh keeps the current slide`);
for (const n of [4, 12, 14]) { await page.goto(`${base}#/present?s=${n}`); await page.waitForTimeout(800); await page.screenshot({ path: `${out}27-present-s${n}.png` }); }

await check(page, '30-study', '/present/script', 'Speaker script');
await check(page, '31-print', '/present/print', 'Include speaker notes');

// Persistence: toggle a checklist item, reload, verify still checked
await page.goto(`${base}#/travel/trip_asian_adventure?tab=checklist`);
await page.waitForTimeout(600);
const first = page.locator('.la-chip-check').first();
await first.click();
await page.reload();
await page.waitForTimeout(700);
results.push(`${(await page.locator('.la-chip-check').first().getAttribute('aria-checked')) === 'true' ? 'PASS' : 'FAIL'}  Checklist state persists after reload`);

// Create goal through the form
await page.goto(`${base}#/goals`);
await page.waitForTimeout(500);
await page.getByRole('button', { name: 'New goal' }).click();
await page.getByLabel('Goal', { exact: true }).fill('E2E goal');
await page.getByLabel('Target amount (BRL)').fill('1.200');
await page.getByLabel('Monthly contribution (BRL)').fill('100');
await page.getByRole('button', { name: 'Save' }).click();
await page.waitForTimeout(400);
results.push(`${(await page.locator('body').innerText()).includes('E2E goal') ? 'PASS' : 'FAIL'}  Goal created via form`);

// Mobile
const mobile = await browser.newPage({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true });
mobile.on('pageerror', (e) => errors.push(`[mobile pageerror] ${e.message}`));
for (const [name, hash] of [['40-m-dashboard', '/'], ['41-m-trip', '/travel/trip_asian_adventure'], ['42-m-present', '/present'], ['43-m-present-map', '/present?s=3'], ['44-m-goals', '/goals']]) {
  await mobile.goto(`${base}#${hash}`); await mobile.waitForTimeout(900); await mobile.screenshot({ path: `${out}${name}.png` });
}

// Dark mode
await page.goto(`${base}#/settings`); await page.waitForTimeout(400);
await page.getByRole('button', { name: 'Dark', exact: true }).click();
await page.goto(`${base}#/travel/trip_asian_adventure`); await page.waitForTimeout(800);
await page.screenshot({ path: `${out}50-dark-trip.png` });

await browser.close();
console.log(results.join('\n'));
console.log(errors.length ? `\nERRORS:\n${[...new Set(errors)].join('\n')}` : '\nNo runtime errors.');
process.exit(results.some((r) => r.startsWith('FAIL')) || errors.length ? 1 : 0);
