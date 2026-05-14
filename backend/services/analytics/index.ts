/**
 * Analytics Orchestrator
 *
 * Single entry point: feed it ParsedPlatformData → get back a
 * StoredPersonality ready to write into WatchCard.personality.
 */

import { ParsedPlatformData } from "@/types/platform";
import { StoredPersonality } from "@/types/personality";
import {
  computeOverview,
  computeMonthlyTrends,
  computeYearlyTrends,
  computeTopMovies,
  computeTopShows,
  computeTopGenres,
  computeWatchByHour,
  computeWatchByDay,
  computeBingeStreaks,
  computeLongestSessions,
  computeLateNight,
} from "./compute";
import { buildPersonality } from "../personality/builder";

export function runAnalytics(
  data: ParsedPlatformData,
  platformId: string,
  platformName: string,
  recapYear?: number
): StoredPersonality {
  const { events, movies, shows, meta } = data;

  // Filter to a specific year if requested
  const filteredEvents = recapYear
    ? events.filter((e) => e.watchedAt.getUTCFullYear() === recapYear)
    : events;
  const filteredMovies = recapYear
    ? movies.filter(
        (m) => m.lastWatchedAt?.getUTCFullYear() === recapYear
      )
    : movies;
  const filteredShows = recapYear
    ? shows.filter(
        (s) => s.lastWatchedAt?.getUTCFullYear() === recapYear
      )
    : shows;

  // Run all compute functions
  const overview       = computeOverview(filteredEvents, filteredMovies, filteredShows);
  const monthlyTrends  = computeMonthlyTrends(filteredEvents);
  const yearlyTrends   = computeYearlyTrends(filteredEvents);
  const topMovies      = computeTopMovies(filteredMovies);
  const topShows       = computeTopShows(filteredShows);
  const topGenres      = computeTopGenres(filteredEvents, filteredMovies, filteredShows);
  const byHour         = computeWatchByHour(filteredEvents);
  const byDay          = computeWatchByDay(filteredEvents);
  const bingeStreaks   = computeBingeStreaks(filteredEvents);
  const longestSessions = computeLongestSessions(filteredEvents);
  const lateNight      = computeLateNight(filteredEvents);

  // Build personality card
  return buildPersonality({
    events: filteredEvents,
    movies: filteredMovies,
    shows: filteredShows,
    overview,
    monthlyTrends,
    yearlyTrends,
    topMovies,
    topShows,
    topGenres,
    byHour,
    byDay,
    bingeStreaks,
    longestSessions,
    lateNight,
    platformId,
    platformName,
    recapYear,
    platformExtras: meta,
  }) as StoredPersonality;
}
