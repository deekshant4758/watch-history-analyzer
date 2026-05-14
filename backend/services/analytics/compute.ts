/**
 * Analytics Engine
 *
 * Fully platform-agnostic. Takes NormalizedWatchEvent[], NormalizedMovie[],
 * NormalizedShow[] and produces all computed stats.
 *
 * Every platform adapter feeds into this same engine.
 */

import {
  NormalizedWatchEvent,
  NormalizedMovie,
  NormalizedShow,
} from "@/types/platform";
import {
  MonthlyTrend,
  YearlyTrend,
  TopTitle,
  HourBucket,
  DayBucket,
  BingeStreak,
  DaySession,
  LateNightStats,
  Insight,
  TopGenre,
} from "@/types/personality";

// Estimated average runtimes in minutes
const AVG_MOVIE_RUNTIME = 105;
const AVG_EPISODE_RUNTIME = 42;

const DAY_LABELS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

function toDateStr(d: Date): string {
  return d.toISOString().slice(0, 10);
}

// ─── Overview stats ───────────────────────────────────────────────────────────
export function computeOverview(
  events: NormalizedWatchEvent[],
  movies: NormalizedMovie[],
  shows: NormalizedShow[]
) {
  const movieEvents = events.filter((e) => e.type === "movie");
  const episodeEvents = events.filter((e) => e.type === "episode");

  const totalRewatches = movies.reduce(
    (acc, m) => acc + Math.max(0, m.plays - 1),
    0
  );

  const estimatedMinutes =
    movieEvents.length * AVG_MOVIE_RUNTIME +
    episodeEvents.length * AVG_EPISODE_RUNTIME;

  return {
    totalWatchEvents: events.length,
    totalMovies: movieEvents.length,
    totalShows: new Set(episodeEvents.map((e) => e.showSlug)).size,
    totalEpisodes: episodeEvents.length,
    totalRewatches,
    estimatedMinutes,
    estimatedHours: Math.round(estimatedMinutes / 60),
    uniqueMovies: movies.length,
    uniqueShows: shows.length,
  };
}

// ─── Monthly trends ───────────────────────────────────────────────────────────
export function computeMonthlyTrends(events: NormalizedWatchEvent[]): MonthlyTrend[] {
  const map = new Map<string, MonthlyTrend>();
  for (const e of events) {
    const y = e.watchedAt.getUTCFullYear();
    const m = e.watchedAt.getUTCMonth() + 1;
    const label = `${y}-${String(m).padStart(2, "0")}`;
    if (!map.has(label)) {
      map.set(label, { year: y, month: m, label, count: 0, movies: 0, episodes: 0 });
    }
    const b = map.get(label)!;
    b.count++;
    if (e.type === "movie") b.movies++;
    else b.episodes++;
  }
  return Array.from(map.values()).sort((a, b) => a.label.localeCompare(b.label));
}

// ─── Yearly trends ────────────────────────────────────────────────────────────
export function computeYearlyTrends(events: NormalizedWatchEvent[]): YearlyTrend[] {
  const map = new Map<number, YearlyTrend>();
  for (const e of events) {
    const y = e.watchedAt.getUTCFullYear();
    if (!map.has(y)) map.set(y, { year: y, count: 0, movies: 0, episodes: 0 });
    const b = map.get(y)!;
    b.count++;
    if (e.type === "movie") b.movies++;
    else b.episodes++;
  }
  return Array.from(map.values()).sort((a, b) => a.year - b.year);
}

// ─── Top movies ───────────────────────────────────────────────────────────────
export function computeTopMovies(movies: NormalizedMovie[], limit = 20): TopTitle[] {
  return [...movies]
    .sort((a, b) => b.plays - a.plays)
    .slice(0, limit)
    .map((m) => ({
      title: m.title,
      plays: m.plays,
      slug: m.slug,
      tmdbId: m.tmdbId,
      year: m.year,
    }));
}

// ─── Top shows ────────────────────────────────────────────────────────────────
export function computeTopShows(shows: NormalizedShow[], limit = 20): TopTitle[] {
  return [...shows]
    .sort((a, b) => b.plays - a.plays)
    .slice(0, limit)
    .map((s) => ({
      title: s.title,
      plays: s.plays,
      slug: s.slug,
      tmdbId: s.tmdbId,
      year: s.year,
    }));
}

// ─── Top genres (inferred from title clusters — enrichable via TMDB later) ────
export function computeTopGenres(
  events: NormalizedWatchEvent[],
  movies: NormalizedMovie[],
  shows: NormalizedShow[]
): TopGenre[] {
  // Placeholder until TMDB enrichment is added.
  // Returns a split: movies vs episodes as genre proxy for now.
  // When TMDB enrichment runs, replace this with real genre data.
  const movieCount = events.filter((e) => e.type === "movie").length;
  const showCount = events.filter((e) => e.type === "episode").length;
  const total = events.length || 1;

  const genres: TopGenre[] = [];

  if (movieCount > 0) {
    genres.push({
      genre: "Movies",
      count: movieCount,
      percentage: Math.round((movieCount / total) * 100),
    });
  }
  if (showCount > 0) {
    genres.push({
      genre: "TV Series",
      count: showCount,
      percentage: Math.round((showCount / total) * 100),
    });
  }

  // Top shows/movies contribute inferred genre labels
  const topShow = [...shows].sort((a, b) => b.plays - a.plays)[0];
  if (topShow) {
    genres.push({ genre: `${topShow.title} Fan`, count: topShow.plays, percentage: 0 });
  }

  return genres.slice(0, 5);
}

// ─── Watch by hour ────────────────────────────────────────────────────────────
export function computeWatchByHour(events: NormalizedWatchEvent[]): HourBucket[] {
  const hours: HourBucket[] = Array.from({ length: 24 }, (_, h) => ({ hour: h, count: 0 }));
  for (const e of events) {
    hours[e.watchedAt.getUTCHours()].count++;
  }
  return hours;
}

// ─── Watch by day of week ─────────────────────────────────────────────────────
export function computeWatchByDay(events: NormalizedWatchEvent[]): DayBucket[] {
  const days: DayBucket[] = Array.from({ length: 7 }, (_, d) => ({
    day: d,
    label: DAY_LABELS[d],
    count: 0,
  }));
  for (const e of events) {
    days[e.watchedAt.getUTCDay()].count++;
  }
  return days;
}

// ─── Binge streaks (consecutive calendar days with watches) ──────────────────
export function computeBingeStreaks(events: NormalizedWatchEvent[]): BingeStreak[] {
  const dates = [...new Set(events.map((e) => toDateStr(e.watchedAt)))].sort();
  if (dates.length === 0) return [];

  const streaks: BingeStreak[] = [];
  let start = dates[0];
  let prev = dates[0];
  let len = 1;

  for (let i = 1; i < dates.length; i++) {
    const curr = dates[i];
    const diffMs = new Date(curr).getTime() - new Date(prev).getTime();
    const diffDays = diffMs / 86_400_000;

    if (diffDays === 1) {
      len++;
    } else {
      if (len >= 2) {
        const count = events.filter((e) => {
          const d = toDateStr(e.watchedAt);
          return d >= start && d <= prev;
        }).length;
        streaks.push({ startDate: start, endDate: prev, days: len, count });
      }
      start = curr;
      len = 1;
    }
    prev = curr;
  }

  if (len >= 2) {
    const count = events.filter((e) => {
      const d = toDateStr(e.watchedAt);
      return d >= start && d <= prev;
    }).length;
    streaks.push({ startDate: start, endDate: prev, days: len, count });
  }

  return streaks.sort((a, b) => b.days - a.days).slice(0, 10);
}

// ─── Longest single-day sessions ─────────────────────────────────────────────
export function computeLongestSessions(
  events: NormalizedWatchEvent[],
  limit = 10
): DaySession[] {
  const byDate = new Map<string, NormalizedWatchEvent[]>();
  for (const e of events) {
    const d = toDateStr(e.watchedAt);
    if (!byDate.has(d)) byDate.set(d, []);
    byDate.get(d)!.push(e);
  }

  return [...byDate.entries()]
    .map(([date, evs]) => ({
      date,
      count: evs.length,
      titles: [...new Set(evs.map((e) => e.showTitle ?? e.movieTitle ?? "Unknown"))].slice(0, 5),
    }))
    .sort((a, b) => b.count - a.count)
    .slice(0, limit);
}

// ─── Late-night stats (22:00 – 03:59 UTC) ────────────────────────────────────
export function computeLateNight(events: NormalizedWatchEvent[]): LateNightStats {
  const late = events.filter((e) => {
    const h = e.watchedAt.getUTCHours();
    return h >= 22 || h <= 3;
  });

  const titleMap = new Map<string, number>();
  for (const e of late) {
    const t = e.showTitle ?? e.movieTitle ?? "Unknown";
    titleMap.set(t, (titleMap.get(t) ?? 0) + 1);
  }

  return {
    lateNightCount: late.length,
    lateNightPercentage:
      events.length > 0 ? Math.round((late.length / events.length) * 100) : 0,
    lateNightTopTitles: [...titleMap.entries()]
      .sort((a, b) => b[1] - a[1])
      .slice(0, 5)
      .map(([t]) => t),
  };
}

// ─── Peak month label ─────────────────────────────────────────────────────────
function getPeakMonth(monthly: MonthlyTrend[]): string {
  if (monthly.length === 0) return "N/A";
  const peak = [...monthly].sort((a, b) => b.count - a.count)[0];
  const monthNames = [
    "January","February","March","April","May","June",
    "July","August","September","October","November","December",
  ];
  return `${monthNames[peak.month - 1]} ${peak.year}`;
}
