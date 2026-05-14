/**
 * Personality Engine
 *
 * Takes computed analytics and derives:
 *  - A personality type label (e.g. "The Binge Monster")
 *  - A tagline
 *  - Human-readable insights
 *  - A shareable headline
 */

import {
  NormalizedWatchEvent,
  NormalizedMovie,
  NormalizedShow,
} from "@/types/platform";
import {
  Insight,
  PersonalityHeadline,
  BingeStreak,
  DayBucket,
  HourBucket,
  TopTitle,
  TopGenre,
  MonthlyTrend,
  YearlyTrend,
  DaySession,
  LateNightStats,
} from "@/types/personality";

// ─── Personality type matrix ──────────────────────────────────────────────────
interface PersonalityProfile {
  type: string;
  tagline: string;
}

function derivePersonalityType(
  totalHours: number,
  moviePct: number,
  longestStreak: number,
  lateNightPct: number,
  uniqueShows: number,
  uniqueMovies: number
): PersonalityProfile {
  if (longestStreak >= 14 && moviePct < 40) {
    return { type: "The Binge Monster", tagline: "Sleep is optional. The next episode is not." };
  }
  if (moviePct >= 70 && uniqueMovies >= 100) {
    return { type: "The Cinephile", tagline: "Every frame a painting. Every watch a journey." };
  }
  if (lateNightPct >= 40) {
    return { type: "The Night Owl", tagline: "The world sleeps. You watch." };
  }
  if (moviePct < 30 && uniqueShows >= 20) {
    return { type: "The Series Devotee", tagline: "Characters feel like family. Seasons feel too short." };
  }
  if (uniqueMovies >= 50 && uniqueShows >= 15) {
    return { type: "The Explorer", tagline: "From arthouse to blockbuster. Nothing is off limits." };
  }
  if (totalHours < 100) {
    return { type: "The Selective Viewer", tagline: "Quality over quantity. Every watch is deliberate." };
  }
  if (totalHours >= 500) {
    return { type: "The Marathon Runner", tagline: "Why stop at one when you can watch twenty?" };
  }
  return { type: "The Well-Rounded Watcher", tagline: "Movies, shows, late nights — you do it all." };
}

// ─── Insights generator ───────────────────────────────────────────────────────
export function computeInsights(params: {
  events: NormalizedWatchEvent[];
  movies: NormalizedMovie[];
  shows: NormalizedShow[];
  totalHours: number;
  totalEpisodes: number;
  totalMovies: number;
  longestStreak: BingeStreak | null;
  lateNightPct: number;
  lateNightTopTitles: string[];
  peakDay: DayBucket;
  peakHour: HourBucket;
  topMovies: TopTitle[];
  topShows: TopTitle[];
}): Insight[] {
  const {
    movies, shows, totalHours, totalEpisodes, totalMovies,
    longestStreak, lateNightPct, lateNightTopTitles,
    peakDay, peakHour, topMovies, topShows,
  } = params;

  const insights: Insight[] = [];

  insights.push({
    type: "milestone",
    title: "Total Watch Time",
    description: `You spent ${totalHours.toLocaleString()} hours watching content — that's ${Math.round(totalHours / 24)} full days immersed in other worlds.`,
    value: `${totalHours}h`,
    icon: "clock",
  });

  const total = totalMovies + totalEpisodes;
  const moviePct = total > 0 ? Math.round((totalMovies / total) * 100) : 0;
  const showPct = 100 - moviePct;
  insights.push({
    type: "personality",
    title: moviePct >= showPct ? "Movie Lover" : "Series Devotee",
    description: moviePct >= showPct
      ? `${moviePct}% of your watches are movies. You prefer self-contained stories with a beginning, middle, and end.`
      : `${showPct}% of your watches are TV episodes. You love deep characters and long-form storytelling.`,
    value: moviePct >= showPct ? `${moviePct}% movies` : `${showPct}% episodes`,
    icon: moviePct >= showPct ? "film" : "tv",
  });

  if (longestStreak && longestStreak.days >= 3) {
    insights.push({
      type: "binge",
      title: "Longest Watch Streak",
      description: `You watched for ${longestStreak.days} consecutive days between ${longestStreak.startDate} and ${longestStreak.endDate}, powering through ${longestStreak.count} titles.`,
      value: `${longestStreak.days} days`,
      icon: "fire",
    });
  }

  if (lateNightPct >= 25) {
    insights.push({
      type: "habit",
      title: "Night Owl",
      description: `${lateNightPct}% of your watching happens after 10 PM.${lateNightTopTitles[0] ? ` Your late-night companion: "${lateNightTopTitles[0]}".` : ""}`,
      value: `${lateNightPct}% after 10pm`,
      icon: "moon",
    });
  } else {
    insights.push({
      type: "habit",
      title: "Peak Viewing Hour",
      description: `You're most active around ${peakHour.hour}:00 — ${
        peakHour.hour < 12 ? "an early bird viewer" : peakHour.hour < 18 ? "an afternoon watcher" : "an evening viewer"
      }.`,
      value: `${peakHour.hour}:00`,
      icon: "sun",
    });
  }

  insights.push({
    type: "habit",
    title: "Favourite Watch Day",
    description: `${peakDay.label}s are your most active viewing day with ${peakDay.count.toLocaleString()} watches.`,
    value: peakDay.label,
    icon: "calendar",
  });

  const topRewatch = [...movies].sort((a, b) => b.plays - a.plays)[0];
  if (topRewatch && topRewatch.plays > 1) {
    insights.push({
      type: "habit",
      title: "Comfort Movie",
      description: `"${topRewatch.title}" is your comfort pick — you've returned to it ${topRewatch.plays} times.`,
      value: `${topRewatch.plays}×`,
      icon: "heart",
    });
  }

  if (topShows[0]) {
    insights.push({
      type: "binge",
      title: "Most Binged Show",
      description: `"${topShows[0].title}" dominates your watch history with ${topShows[0].plays} episode watches.`,
      value: `${topShows[0].plays} eps`,
      icon: "tv",
    });
  }

  if (totalEpisodes >= 500) {
    insights.push({
      type: "milestone",
      title: "Episode Marathon",
      description: `You've watched ${totalEpisodes.toLocaleString()} episodes. That's serious dedication to serialised storytelling.`,
      value: `${totalEpisodes.toLocaleString()} eps`,
      icon: "trophy",
    });
  }

  if (movies.length >= 200) {
    insights.push({
      type: "milestone",
      title: "Prolific Movie Watcher",
      description: `${movies.length.toLocaleString()} unique films in your library. You've seen more than most people ever will.`,
      value: `${movies.length} films`,
      icon: "star",
    });
  }

  return insights;
}

// ─── Input type for buildPersonality ─────────────────────────────────────────
export interface BuildPersonalityInput {
  events: NormalizedWatchEvent[];
  movies: NormalizedMovie[];
  shows: NormalizedShow[];
  overview: {
    totalWatchEvents: number;
    totalMovies: number;
    totalShows: number;
    totalEpisodes: number;
    totalRewatches: number;
    estimatedMinutes: number;
    estimatedHours: number;
    uniqueMovies: number;
    uniqueShows: number;
  };
  monthlyTrends: MonthlyTrend[];
  yearlyTrends: YearlyTrend[];
  topMovies: TopTitle[];
  topShows: TopTitle[];
  topGenres: TopGenre[];
  byHour: HourBucket[];
  byDay: DayBucket[];
  bingeStreaks: BingeStreak[];
  longestSessions: DaySession[];
  lateNight: LateNightStats;
  platformId: string;
  platformName: string;
  recapYear?: number;
  platformExtras?: Record<string, unknown>;
}

// ─── Master personality builder ───────────────────────────────────────────────
export function buildPersonality(params: BuildPersonalityInput) {
  const {
    events, movies, shows, overview, monthlyTrends, yearlyTrends,
    topMovies, topShows, topGenres, byHour, byDay,
    bingeStreaks, longestSessions, lateNight,
    platformId, platformName, recapYear, platformExtras,
  } = params;

  const moviePct =
    overview.totalWatchEvents > 0
      ? Math.round((overview.totalMovies / overview.totalWatchEvents) * 100)
      : 0;

  const longestStreak = bingeStreaks[0] ?? null;

  const profile = derivePersonalityType(
    overview.estimatedHours,
    moviePct,
    longestStreak?.days ?? 0,
    lateNight.lateNightPercentage,
    overview.uniqueShows,
    overview.uniqueMovies
  );

  const peakHour = [...byHour].sort((a, b) => b.count - a.count)[0] ?? { hour: 20, count: 0 };
  const peakDay  = [...byDay].sort((a, b) => b.count - a.count)[0]  ?? { day: 5, label: "Fri", count: 0 };

  const monthNames = ["January","February","March","April","May","June","July","August","September","October","November","December"];
  const peakMonthlyTrend = [...monthlyTrends].sort((a, b) => b.count - a.count)[0];
  const peakMonth = peakMonthlyTrend
    ? `${monthNames[peakMonthlyTrend.month - 1]} ${peakMonthlyTrend.year}`
    : "N/A";
  const peakYear = yearlyTrends.length > 0
    ? [...yearlyTrends].sort((a, b) => b.count - a.count)[0].year
    : new Date().getFullYear();

  const topTitle = topMovies[0]?.title ?? topShows[0]?.title ?? "various titles";
  const topGenre = topGenres[0]?.genre ?? "Movies";

  const insights = computeInsights({
    events, movies, shows,
    totalHours: overview.estimatedHours,
    totalEpisodes: overview.totalEpisodes,
    totalMovies: overview.totalMovies,
    longestStreak,
    lateNightPct: lateNight.lateNightPercentage,
    lateNightTopTitles: lateNight.lateNightTopTitles,
    peakDay,
    peakHour,
    topMovies,
    topShows,
  });

  const shareText = `I'm "${profile.type}" on ${platformName} Wrapped! 🎬 ${overview.estimatedHours}h watched, obsessed with "${topTitle}". What's your watch personality?`;

  const headline: PersonalityHeadline = {
    hoursWatched: overview.estimatedHours,
    topTitle,
    topGenre,
    personalityType: profile.type,
    shareText,
  };

  return {
    totalWatchEvents:  overview.totalWatchEvents,
    totalMovies:       overview.totalMovies,
    totalShows:        overview.totalShows,
    totalEpisodes:     overview.totalEpisodes,
    totalRewatches:    overview.totalRewatches,
    estimatedMinutes:  overview.estimatedMinutes,
    estimatedHours:    overview.estimatedHours,
    uniqueMovies:      overview.uniqueMovies,
    uniqueShows:       overview.uniqueShows,
    personalityType:   profile.type,
    personalityTagline: profile.tagline,
    topMovies,
    topShows,
    topGenres,
    watchByHour:       byHour,
    watchByDayOfWeek:  byDay,
    peakHour:          peakHour.hour,
    peakDay:           peakDay.label,
    isNightOwl:        lateNight.lateNightPercentage >= 30,
    monthlyTrends,
    yearlyTrends,
    peakMonth,
    peakYear,
    longestBingeStreak:       longestStreak,
    bingeStreaks,
    longestSingleDaySession:  longestSessions[0] ?? null,
    topSessions:              longestSessions,
    lateNightCount:           lateNight.lateNightCount,
    lateNightPercentage:      lateNight.lateNightPercentage,
    lateNightTopTitles:       lateNight.lateNightTopTitles,
    insights,
    headline,
    platformExtras,
    recapYear,
    generatedAt: new Date().toISOString(),
  };
}
