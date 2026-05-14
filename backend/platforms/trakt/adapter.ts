/**
 * Trakt Platform Adapter
 *
 * Current auth method: zip_upload
 * Future: switch to "oauth" by updating authMethod + implementing
 *         the OAuth branch in parse(). The rest of the pipeline is unchanged.
 */

import JSZip from "jszip";
import {
  PlatformAdapter,
  PlatformInput,
  ZipUploadInput,
  OAuthInput,
  ParsedPlatformData,
  ValidationResult,
  NormalizedWatchEvent,
  NormalizedMovie,
  NormalizedShow,
} from "@/types/platform";
import {
  TraktHistoryEntry,
  TraktWatchedMovie,
  TraktWatchedShow,
} from "@/types/trakt";

const HISTORY_FILES = [
  "watched-history-1.json",
  "watched-history-2.json",
  "watched-history-3.json",
];
const MOVIES_FILE = "watched-movies.json";
const SHOWS_FILE = "watched-shows.json";

function findInZip(zip: JSZip, name: string): JSZip.JSZipObject | null {
  const direct = zip.file(name);
  if (direct) return direct;
  const nested = zip.file(new RegExp(`(^|/)${name}$`));
  return nested.length > 0 ? nested[0] : null;
}

async function readJson<T>(zip: JSZip, name: string, required = true): Promise<T | null> {
  const entry = findInZip(zip, name);
  if (!entry) {
    if (required) throw new Error(`Required file not found in ZIP: ${name}`);
    return null;
  }
  const text = await entry.async("string");
  return JSON.parse(text) as T;
}

function normalizeHistory(entries: TraktHistoryEntry[]): NormalizedWatchEvent[] {
  const seen = new Set<number>();
  const out: NormalizedWatchEvent[] = [];

  for (const r of entries) {
    if (seen.has(r.id)) continue;
    seen.add(r.id);

    const base: NormalizedWatchEvent = {
      id: String(r.id),
      watchedAt: new Date(r.watched_at),
      type: r.type === "movie" ? "movie" : "episode",
      plays: 1,
    };

    if (r.type === "episode" && r.episode && r.show) {
      base.showTitle = r.show.title;
      base.showYear = r.show.year;
      base.showSlug = r.show.ids.slug ?? undefined;
      base.showTmdbId = r.show.ids.tmdb ?? undefined;
      base.showImdbId = r.show.ids.imdb ?? undefined;
      base.episodeSeason = r.episode.season;
      base.episodeNumber = r.episode.number;
      base.episodeTitle = r.episode.title;
    }

    if (r.type === "movie" && r.movie) {
      base.movieTitle = r.movie.title;
      base.movieYear = r.movie.year;
      base.movieSlug = r.movie.ids.slug ?? undefined;
      base.movieTmdbId = r.movie.ids.tmdb ?? undefined;
      base.movieImdbId = r.movie.ids.imdb ?? undefined;
    }

    out.push(base);
  }

  return out;
}

function normalizeMovies(raw: TraktWatchedMovie[]): NormalizedMovie[] {
  return raw.map((m) => ({
    title: m.movie.title,
    year: m.movie.year,
    slug: m.movie.ids.slug ?? undefined,
    imdbId: m.movie.ids.imdb ?? undefined,
    tmdbId: m.movie.ids.tmdb ?? undefined,
    plays: m.plays,
    lastWatchedAt: m.last_watched_at ? new Date(m.last_watched_at) : undefined,
  }));
}

function normalizeShows(raw: TraktWatchedShow[]): NormalizedShow[] {
  return raw.map((s) => {
    const totalEpisodes = s.seasons.reduce(
      (acc, season) => acc + season.episodes.reduce((a, ep) => a + ep.plays, 0),
      0
    );
    return {
      title: s.show.title,
      year: s.show.year,
      slug: s.show.ids.slug ?? undefined,
      imdbId: s.show.ids.imdb ?? undefined,
      tmdbId: s.show.ids.tmdb ?? undefined,
      plays: s.plays,
      totalEpisodesWatched: totalEpisodes,
      lastWatchedAt: s.last_watched_at ? new Date(s.last_watched_at) : undefined,
    };
  });
}

export class TraktAdapter implements PlatformAdapter {
  readonly platformId = "trakt";
  readonly displayName = "Trakt";
  readonly authMethod = "zip_upload" as const;

  async validate(input: PlatformInput): Promise<ValidationResult> {
    if (input.method === "zip_upload") return this.validateZip((input as ZipUploadInput).buffer);
    if (input.method === "oauth") return this.validateOAuth((input as OAuthInput).accessToken);
    return { valid: false, errors: ["Unsupported auth method for Trakt"] };
  }

  private async validateZip(buffer: Buffer): Promise<ValidationResult> {
    let zip: JSZip;
    try {
      zip = await JSZip.loadAsync(buffer);
    } catch {
      return { valid: false, errors: ["File is not a valid ZIP archive"] };
    }

    const errors: string[] = [];
    const warnings: string[] = [];

    const hasAnyHistory = HISTORY_FILES.some((f) => findInZip(zip, f) !== null);
    if (!hasAnyHistory) errors.push("No watched-history-*.json files found in ZIP");
    if (!findInZip(zip, MOVIES_FILE)) warnings.push(`${MOVIES_FILE} not found — movie stats will be limited`);
    if (!findInZip(zip, SHOWS_FILE)) warnings.push(`${SHOWS_FILE} not found — show stats will be limited`);

    return { valid: errors.length === 0, errors, warnings };
  }

  // Stub: implement when Trakt OAuth is ready
  private async validateOAuth(token: string): Promise<ValidationResult> {
    if (!token) return { valid: false, errors: ["Access token is required"] };
    // TODO: GET https://api.trakt.tv/users/me to verify token
    return { valid: true, errors: [], warnings: ["Trakt OAuth not yet fully implemented"] };
  }

  async parse(input: PlatformInput): Promise<ParsedPlatformData> {
    if (input.method === "zip_upload") return this.parseZip((input as ZipUploadInput).buffer);
    if (input.method === "oauth") return this.parseOAuth((input as OAuthInput).accessToken);
    throw new Error("Unsupported input method for Trakt adapter");
  }

  private async parseZip(buffer: Buffer): Promise<ParsedPlatformData> {
    const zip = await JSZip.loadAsync(buffer);

    const allHistory: TraktHistoryEntry[] = [];
    for (const filename of HISTORY_FILES) {
      const entries = await readJson<TraktHistoryEntry[]>(zip, filename, false);
      if (entries) allHistory.push(...entries);
    }

    const rawMovies = (await readJson<TraktWatchedMovie[]>(zip, MOVIES_FILE, false)) ?? [];
    const rawShows = (await readJson<TraktWatchedShow[]>(zip, SHOWS_FILE, false)) ?? [];

    return {
      events: normalizeHistory(allHistory),
      movies: normalizeMovies(rawMovies),
      shows: normalizeShows(rawShows),
      meta: {
        historyFileCount: HISTORY_FILES.filter((f) => findInZip(zip, f) !== null).length,
        rawEventCount: allHistory.length,
      },
    };
  }

  // Stub: implement when switching to OAuth
  private async parseOAuth(_token: string): Promise<ParsedPlatformData> {
    // TODO: paginate GET /sync/history, /sync/watched/movies, /sync/watched/shows
    throw new Error("Trakt OAuth parsing not yet implemented");
  }
}
