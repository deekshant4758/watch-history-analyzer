/**
 * IMDb Platform Adapter — STUB
 *
 * IMDb exports a ZIP or CSV containing:
 *   - ratings.csv     — user ratings (not watch history per se)
 *   - watchlist.csv   — watchlist items
 *
 * Note: IMDb does not export full watch history/dates, only ratings.
 * This adapter maps rated items as "watched" events.
 *
 * To activate:
 *   1. Implement the TODO sections below
 *   2. Uncomment ImdbAdapter in /lib/platformRegistry.ts
 *   3. Add seed row: { id: "imdb", authMethod: "zip_upload", ... }
 */

import {
  PlatformAdapter,
  PlatformInput,
  ParsedPlatformData,
  ValidationResult,
} from "@/types/platform";

export class ImdbAdapter implements PlatformAdapter {
  readonly platformId = "imdb";
  readonly displayName = "IMDb";
  readonly authMethod = "zip_upload" as const;

  async validate(_input: PlatformInput): Promise<ValidationResult> {
    // TODO: check ZIP/CSV contains ratings.csv
    return { valid: false, errors: ["IMDb integration coming soon"] };
  }

  async parse(_input: PlatformInput): Promise<ParsedPlatformData> {
    // TODO:
    // 1. Parse ratings.csv → NormalizedWatchEvent[]
    //    - "Date Rated" → watchedAt
    //    - "Title" → movieTitle or showTitle based on "Title Type"
    //    - "Your Rating" → rating (IMDb 1-10 already matches our scale)
    //    - "Title Type" = "movie" | "tvSeries" | "tvEpisode"
    //    - "IMDb ID" → imdbId
    //    - "Year" → year
    // 2. No rewatch data available from IMDb export
    throw new Error("IMDb adapter not yet implemented");
  }
}
