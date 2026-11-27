import type { AppData, Goal, PlannerState, WishItem } from '../types';
import { SCHEMA_VERSION } from '../lib/storage';
import { createDemoTrip, DEMO_TRIP_ID } from './asianAdventure';

/**
 * FICTIONAL example data for the public demo. None of these values are the
 * owner's real finances or plans. The "personal" workspace starts empty.
 */
const created = '2026-11-27T12:00:00.000Z';

const wishlist: WishItem[] = [
  { id: 'wish_camera', name: 'Travel camera (example)', category: 'Equipment', estimatedPrice: 4500, priority: 'high', desiredDate: '2027-09-01', reserved: 1200, status: 'saving', priceHistory: [{ date: '2026-09-01', price: 4900 }, { date: '2026-10-15', price: 4700 }, { date: '2026-11-20', price: 4500 }], notes: 'Fictional item for the demo.', createdAt: created },
  { id: 'wish_backpack', name: 'Carry-on travel backpack (example)', category: 'Travel gear', estimatedPrice: 800, priority: 'medium', desiredDate: '2027-06-01', reserved: 800, status: 'ready', priceHistory: [{ date: '2026-10-01', price: 850 }, { date: '2026-11-10', price: 800 }], createdAt: created },
  { id: 'wish_course', name: 'English conversation course (example)', category: 'Education', estimatedPrice: 1800, priority: 'high', desiredDate: '2027-02-01', reserved: 600, status: 'saving', priceHistory: [], createdAt: created },
  { id: 'wish_kpop', name: 'K-pop concert experience (example)', category: 'Experience', estimatedPrice: 1500, priority: 'low', reserved: 0, status: 'idea', priceHistory: [], createdAt: created },
];

const goals: Goal[] = [
  { id: 'goal_asia', title: 'Asian Adventure fund (example)', category: 'travel', target: 45000, saved: 9000, monthlyContribution: 1500, targetDate: '2028-12-01', link: { type: 'trip', id: DEMO_TRIP_ID }, notes: 'Example goal linked to the demo trip. International flights still to be estimated.', createdAt: created },
  { id: 'goal_emergency', title: 'Emergency reserve (example)', category: 'emergency', target: 12000, saved: 7200, monthlyContribution: 600, targetDate: '2027-08-01', createdAt: created },
  { id: 'goal_camera', title: 'Travel camera (example)', category: 'equipment', target: 4500, saved: 1200, monthlyContribution: 300, targetDate: '2027-09-01', link: { type: 'wish', id: 'wish_camera' }, createdAt: created },
];

const planner: PlannerState = {
  projects: [
    { id: 'prj_portfolio', name: 'Portfolio: Life Atlas', color: '#629BE5' },
    { id: 'prj_english', name: 'English presentation', color: '#B8A1FF' },
  ],
  tasks: [
    { id: 'tsk_1', title: 'Rehearse the presentation out loud (2×)', due: '2026-12-02', done: false, projectId: 'prj_english', horizon: 'short', isStudy: true, createdAt: created },
    { id: 'tsk_2', title: 'Memorize the speaker notes for slides 1–5', due: '2026-12-01', done: false, projectId: 'prj_english', horizon: 'short', isStudy: true, createdAt: created },
    { id: 'tsk_3', title: 'Review the glossary words', due: '2026-11-30', done: true, projectId: 'prj_english', horizon: 'short', isStudy: true, createdAt: created },
    { id: 'tsk_4', title: 'Publish Life Atlas on GitHub Pages (after review)', due: '2026-12-05', done: false, projectId: 'prj_portfolio', horizon: 'short', createdAt: created },
    { id: 'tsk_5', title: 'Check passport validity', done: false, horizon: 'medium', createdAt: created },
    { id: 'tsk_6', title: 'Reach B2 level in English', done: false, horizon: 'long', isStudy: true, createdAt: created },
  ],
  habits: [
    { id: 'hab_english', name: '15 min of English', log: ['2026-11-24', '2026-11-25', '2026-11-26'], createdAt: created },
    { id: 'hab_walk', name: 'Walk 30 minutes', log: ['2026-11-25'], createdAt: created },
  ],
  reviews: [],
};

export function createDemoData(): AppData {
  return {
    schemaVersion: SCHEMA_VERSION,
    workspace: 'demo',
    trips: [createDemoTrip()],
    wishlist: structuredClone(wishlist),
    goals: structuredClone(goals),
    planner: structuredClone(planner),
    preferences: { theme: 'light', shortcuts: ['travel', 'presentation', 'goals', 'planner'], dashboardTripId: DEMO_TRIP_ID },
  };
}

export function createEmptyPersonalData(): AppData {
  return {
    schemaVersion: SCHEMA_VERSION,
    workspace: 'personal',
    trips: [],
    wishlist: [],
    goals: [],
    planner: { tasks: [], projects: [], habits: [], reviews: [] },
    preferences: { theme: 'light', shortcuts: ['travel', 'goals', 'planner', 'wishlist'] },
  };
}
