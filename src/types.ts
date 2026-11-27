// Domain model for Life Atlas. Kept framework-free so it can be shared with a
// future backend (see docs/05-data-models.md).

export type ID = string;
export type ISODate = string; // YYYY-MM-DD
export type CurrencyCode = 'BRL' | 'USD' | 'THB' | 'JPY' | 'KRW' | 'CNY';

/** Distinguishes an estimate (research-based) from a confirmed price (receipt/booking). */
export type PriceStatus = 'estimate' | 'confirmed';

export interface Source {
  id: string;
  title: string;
  url: string;
  accessed: ISODate;
}

// ---------------------------------------------------------------- Travel
export type TransportMode = 'flight' | 'train' | 'bus' | 'ferry' | 'car' | 'metro';

export interface City {
  id: ID;
  name: string;
  countryCode: string;
  lat: number;
  lng: number;
  days: number;
  highlights: string[];
}

export interface TripCountry {
  code: string;
  name: string;
  flag: string;
  days: number;
  currency: CurrencyCode;
  cities: City[];
}

export interface Transfer {
  mode: TransportMode;
  from: string;
  to: string;
  /** Approximate door-to-door or ride duration as text, e.g. "~2h 10m". */
  duration: string;
  note?: string;
  sourceIds: string[];
}

export type ActivityType = 'sight' | 'food' | 'transport' | 'rest' | 'experience' | 'nature';

export interface Activity {
  id: ID;
  /** Approximate time slot, e.g. "09:00". Never a confirmed schedule. */
  time?: string;
  title: string;
  type: ActivityType;
  notes?: string;
  /** What I need to go: tickets, booking, dress code, transport to get there. */
  needs?: string;
  /** Plan B if the main plan is not possible (closed, weather, sold out, tired). */
  backup?: string;
  done?: boolean;
}

export interface ItineraryDay {
  day: number;
  cityId: ID;
  title: string;
  transfer?: Transfer;
  activities: Activity[];
}

export type BookingType = 'flight' | 'lodging' | 'transport' | 'tour' | 'restaurant' | 'other';

export interface Booking {
  id: ID;
  type: BookingType;
  title: string;
  date?: ISODate;
  cityId?: ID;
  confirmationCode?: string;
  cost?: number;
  currency?: CurrencyCode;
  status: PriceStatus;
  notes?: string;
}

export type ChecklistGroup = 'documents' | 'health' | 'money' | 'packing' | 'tech';

export interface ChecklistItem {
  id: ID;
  group: ChecklistGroup;
  label: string;
  done: boolean;
  note?: string;
  sourceIds?: string[];
}

export type BudgetCategory = 'lodging' | 'food' | 'transport' | 'activities' | 'other';

export interface BudgetLine {
  id: ID;
  countryCode: string;
  category: BudgetCategory;
  /** Planned amount in BRL. */
  planned: number;
  /** Actual spent in BRL (filled after the trip or when confirmed). */
  actual?: number;
  status: PriceStatus;
  note?: string;
  sourceIds?: string[];
}

export interface TripLink {
  id: ID;
  label: string;
  url: string;
}

export interface Trip {
  id: ID;
  name: string;
  subtitle?: string;
  startDate?: ISODate | null;
  coverPhotoId?: string;
  countries: TripCountry[];
  days: ItineraryDay[];
  bookings: Booking[];
  checklist: ChecklistItem[];
  budget: BudgetLine[];
  links: TripLink[];
  notes: string;
  adjustments?: string[];
  isDemo: boolean;
  createdAt: string;
  updatedAt: string;
}

// ---------------------------------------------------------------- Wishlist
export type WishStatus = 'idea' | 'saving' | 'ready' | 'purchased' | 'dropped';
export type Priority = 'low' | 'medium' | 'high';

export interface PricePoint { date: ISODate; price: number; }

export interface WishItem {
  id: ID;
  name: string;
  imageUrl?: string;
  category: string;
  estimatedPrice: number;
  url?: string;
  priority: Priority;
  desiredDate?: ISODate;
  reserved: number;
  status: WishStatus;
  priceHistory: PricePoint[];
  notes?: string;
  createdAt: string;
}

// ---------------------------------------------------------------- Goals
export type GoalCategory = 'travel' | 'equipment' | 'home' | 'education' | 'emergency' | 'project' | 'other';

export interface GoalLink { type: 'trip' | 'wish'; id: ID; }

export interface Goal {
  id: ID;
  title: string;
  category: GoalCategory;
  target: number;
  saved: number;
  monthlyContribution: number;
  targetDate?: ISODate;
  link?: GoalLink;
  /** Identifier of the matching goal inside the external finance app (future). */
  externalGoalId?: string;
  notes?: string;
  createdAt: string;
}

// ---------------------------------------------------------------- Life Planner
export type Horizon = 'short' | 'medium' | 'long';

export interface Task {
  id: ID;
  title: string;
  due?: ISODate;
  done: boolean;
  projectId?: ID;
  horizon: Horizon;
  isStudy?: boolean;
  createdAt: string;
}

export interface Project { id: ID; name: string; color: string; }

export interface Habit { id: ID; name: string; log: ISODate[]; createdAt: string; }

export interface Review {
  id: ID;
  kind: 'weekly' | 'monthly';
  period: string; // e.g. 2026-W48 or 2026-11
  wins: string;
  lessons: string;
  next: string;
  createdAt: string;
}

export interface PlannerState {
  tasks: Task[];
  projects: Project[];
  habits: Habit[];
  reviews: Review[];
}

// ---------------------------------------------------------------- App
export type Theme = 'light' | 'dark';
export type ShortcutId = 'travel' | 'presentation' | 'wishlist' | 'goals' | 'planner' | 'finance' | 'design';

export interface Preferences {
  theme: Theme;
  shortcuts: ShortcutId[];
  dashboardTripId?: ID;
}

export interface AppData {
  schemaVersion: number;
  workspace: 'demo' | 'personal';
  trips: Trip[];
  wishlist: WishItem[];
  goals: Goal[];
  planner: PlannerState;
  preferences: Preferences;
}
