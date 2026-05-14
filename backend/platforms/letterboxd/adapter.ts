/**
 * Letterboxd Platform Adapter — STUB
 *
 * Letterboxd exports a ZIP containing:
 *   - diary.csv       — watch diary with dates, ratings, rewatches
 *   - films.csv       — all films watched
 *   - ratings.csv     — ratings given
 *   - reviews.csv     — written reviews
 *   - watchlist.csv   — watchlist
 *
 * To activate:
 *   1. Implement the TODO sections below
 *   2. Uncomment LetterboxdAdapter in /lib/platformRegistry.ts
 *   3. Add seed row: { id: "letterboxd", authMethod: "zip_upload", ... }
 */

import {
  PlatformAdapter,
  PlatformInput,
  ParsedPlatformData,
  ValidationResult,
} from "@/types/platform";

export class LetterboxdAdapter implements PlatformAdapter {
  readonly platformId = "letterboxd";
  readonly displayName = "Letterboxd";
  readonly authMethod = "zip_upload" as const;

  async validate(_input: PlatformInput): Promise<ValidationResult> {
    // TODO: check ZIP contains diary.csv + films.csv
    return { valid: false, errors: ["Letterboxd integration coming soon"] };
  }

  async parse(_input: PlatformInput): Promise<ParsedPlatformData> {
    // TODO:
    // 1. JSZip load buffer
    // 2. Parse diary.csv → NormalizedWatchEvent[]
    //    - "Date" → watchedAt, "Name" → movieTitle, "Year" → movieYear
    //    - "Rating" → rating (Letterboxd 0.5-5 scale → multiply × 2 for 1-10)
    //    - "Rewatch" = "Yes" → plays > 1
    // 3. Parse films.csv → NormalizedMovie[]
    // 4. Shows = [] (Letterboxd is movies-only)
    throw new Error("Letterboxd adapter not yet implemented");
  }
}
