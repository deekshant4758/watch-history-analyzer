// Mirrors backend types/personality.ts — keep in sync

export interface TopTitle {
  title: string;
  plays: number;
  slug?: string;
  tmdbId?: number;
  year?: number;
  posterUrl?: string;
}

export interface TopGenre {
  genre: string;
  count: number;
  percentage: number;
}

export interface HourBucket  { hour: number; count: number; }
export interface DayBucket   { day: number; label: string; count: number; }

export interface MonthlyTrend {
  year: number; month: number; label: string;
  count: number; movies: number; episodes: number;
}

export interface YearlyTrend {
  year: number; count: number; movies: number; episodes: number;
}

export interface BingeStreak {
  startDate: string; endDate: string; days: number; count: number;
}

export interface DaySession {
  date: string; count: number; titles: string[];
}

export interface Insight {
  type: "milestone" | "habit" | "binge" | "personality" | "genre" | "platform";
  title: string;
  description: string;
  value?: string;
  icon: string;
}

export interface PersonalityHeadline {
  hoursWatched: number;
  topTitle: string;
  topGenre: string;
  personalityType: string;
  shareText: string;
}

export interface PersonalityStats {
  // Overview
  totalWatchEvents: number;
  totalMovies: number;
  totalShows: number;
  totalEpisodes: number;
  totalRewatches: number;
  estimatedMinutes: number;
  estimatedHours: number;
  uniqueMovies: number;
  uniqueShows: number;

  // Personality
  personalityType: string;
  personalityTagline: string;

  // Content
  topMovies: TopTitle[];
  topShows: TopTitle[];
  topGenres: TopGenre[];

  // Time patterns
  watchByHour: HourBucket[];
  watchByDayOfWeek: DayBucket[];
  peakHour: number;
  peakDay: string;
  isNightOwl: boolean;

  // Trends
  monthlyTrends: MonthlyTrend[];
  yearlyTrends: YearlyTrend[];
  peakMonth: string;
  peakYear: number;

  // Streaks
  longestBingeStreak: BingeStreak | null;
  bingeStreaks: BingeStreak[];
  longestSingleDaySession: DaySession | null;
  topSessions: DaySession[];

  // Late night
  lateNightCount: number;
  lateNightPercentage: number;
  lateNightTopTitles: string[];

  // Insights
  insights: Insight[];
  headline: PersonalityHeadline;

  recapYear?: number;
  generatedAt: string;
  platformExtras?: Record<string, unknown>;
}

export interface ShareCardResult {
  shareId: string;
  platformId: string;
  platformName: string;
  title: string | null;
  createdAt: string;
  viewCount: number;
  expiresAt: string | null;
  personality: PersonalityStats;
}

export interface UploadResult {
  shareId: string;
  shareUrl: string;
  platformId: string;
  createdAt: string;
}

export type UploadStatus =
  | "idle"
  | "validating"
  | "uploading"
  | "processing"
  | "done"
  | "error";
