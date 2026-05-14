/**
 * WatchPersonality — the data shape stored in WatchCard.personality (JSON).
 *
 * This is intentionally platform-agnostic. Every platform adapter
 * feeds into the same analytics engine which produces this shape.
 *
 * When rendered on the frontend, this single object drives:
 *   - The shareable card image
 *   - The full stats dashboard
 *   - The "Wrapped" slideshow
 */

export interface PersonalityStats {
  // ── Overview ──────────────────────────────────────────────────────────────
  totalWatchEvents: number;
  totalMovies: number;
  totalShows: number;
  totalEpisodes: number;
  totalRewatches: number;
  estimatedMinutes: number;    // derived from avg runtimes
  estimatedHours: number;
  uniqueMovies: number;
  uniqueShows: number;

  // ── Personality label ─────────────────────────────────────────────────────
  // e.g. "The Binge Monster", "The Cinephile", "The Series Devotee"
  personalityType: string;
  personalityTagline: string;

  // ── Top content ───────────────────────────────────────────────────────────
  topMovies: TopTitle[];
  topShows: TopTitle[];
  topGenres: TopGenre[];        // derived from TMDB genres if enriched, else inferred

  // ── Time patterns ─────────────────────────────────────────────────────────
  watchByHour: HourBucket[];   // 24 buckets
  watchByDayOfWeek: DayBucket[]; // 7 buckets
  peakHour: number;
  peakDay: string;
  isNightOwl: boolean;

  // ── Trends ────────────────────────────────────────────────────────────────
  monthlyTrends: MonthlyTrend[];
  yearlyTrends: YearlyTrend[];
  peakMonth: string;           // e.g. "November 2024"
  peakYear: number;

  // ── Streaks & sessions ────────────────────────────────────────────────────
  longestBingeStreak: BingeStreak | null;
  bingeStreaks: BingeStreak[];
  longestSingleDaySession: DaySession | null;
  topSessions: DaySession[];

  // ── Late night ────────────────────────────────────────────────────────────
  lateNightCount: number;
  lateNightPercentage: number;
  lateNightTopTitles: string[];

  // ── Insights ──────────────────────────────────────────────────────────────
  insights: Insight[];

  // ── Share card headline stats (for OG image / card preview) ───────────────
  headline: PersonalityHeadline;

  // ── Platform-specific extras ──────────────────────────────────────────────
  // Each platform can attach arbitrary extra data here without changing schema
  platformExtras?: Record<string, unknown>;

  // ── Recap year ────────────────────────────────────────────────────────────
  recapYear?: number;           // null = all-time

  generatedAt: string;          // ISO timestamp
}

// ─── Sub-types ───────────────────────────────────────────────────────────────

export interface TopTitle {
  title: string;
  plays: number;
  slug?: string;
  tmdbId?: number;
  year?: number;
  posterUrl?: string;          // enriched later via TMDB
}

export interface TopGenre {
  genre: string;
  count: number;
  percentage: number;
}

export interface HourBucket {
  hour: number;
  count: number;
}

export interface DayBucket {
  day: number;                 // 0 = Sunday … 6 = Saturday
  label: string;               // "Sun", "Mon" …
  count: number;
}

export interface MonthlyTrend {
  year: number;
  month: number;
  label: string;               // "2024-11"
  count: number;
  movies: number;
  episodes: number;
}

export interface YearlyTrend {
  year: number;
  count: number;
  movies: number;
  episodes: number;
}

export interface BingeStreak {
  startDate: string;
  endDate: string;
  days: number;
  count: number;               // total watch events in streak
}

export interface DaySession {
  date: string;
  count: number;
  titles: string[];            // up to 5 distinct titles
}

export interface Insight {
  type: "milestone" | "habit" | "binge" | "personality" | "genre" | "platform";
  title: string;
  description: string;
  value?: string;
  icon: string;                // icon key for frontend
}

export interface PersonalityHeadline {
  hoursWatched: number;
  topTitle: string;            // single most-watched title
  topGenre: string;
  personalityType: string;
  shareText: string;           // pre-composed tweet/caption text
}

// ─── What gets stored in WatchCard.personality ───────────────────────────────
// This IS the PersonalityStats shape above.
// Exporting as alias for clarity at the DB layer.
export type StoredPersonality = PersonalityStats;

// ─── Aliases used by compute.ts ───────────────────────────────────────────────
export interface LateNightStats {
  lateNightCount: number;
  lateNightPercentage: number;
  lateNightTopTitles: string[];
}
