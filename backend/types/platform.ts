/**
 * Platform Adapter Interface
 *
 * Every platform (Trakt, Letterboxd, IMDb, Simkl, etc.) must implement
 * this interface. The rest of the system is platform-agnostic.
 *
 * Auth methods supported:
 *   "zip_upload" — user uploads an exported ZIP file (current Trakt method)
 *   "oauth"      — OAuth 2.0 flow (future Trakt v2, Letterboxd, etc.)
 *   "api_key"    — Direct API key auth (future integrations)
 */

// ─── Normalised watch event — platform-agnostic ─────────────────────────────
export interface NormalizedWatchEvent {
  /** Unique ID within the platform export */
  id: string;
  watchedAt: Date;
  type: "movie" | "episode" | "short";

  // Movie
  movieTitle?: string;
  movieYear?: number;
  movieImdbId?: string;
  movieTmdbId?: number;
  movieSlug?: string;

  // Episode / Show
  showTitle?: string;
  showYear?: number;
  showImdbId?: string;
  showTmdbId?: number;
  showSlug?: string;
  episodeSeason?: number;
  episodeNumber?: number;
  episodeTitle?: string;

  // Engagement
  plays?: number;       // >1 = rewatch
  rating?: number;      // 1-10 if platform provides ratings
  liked?: boolean;      // Letterboxd heart etc.
}

// ─── Normalised catalog entries ─────────────────────────────────────────────
export interface NormalizedMovie {
  title: string;
  year?: number;
  slug?: string;
  imdbId?: string;
  tmdbId?: number;
  plays: number;
  lastWatchedAt?: Date;
  rating?: number;
}

export interface NormalizedShow {
  title: string;
  year?: number;
  slug?: string;
  imdbId?: string;
  tmdbId?: number;
  totalEpisodesWatched: number;
  plays: number;
  lastWatchedAt?: Date;
}

// ─── What a platform adapter produces after parsing ─────────────────────────
export interface ParsedPlatformData {
  events: NormalizedWatchEvent[];
  movies: NormalizedMovie[];
  shows: NormalizedShow[];
  /** Platform-specific raw metadata for debugging / future use */
  meta?: Record<string, unknown>;
}

// ─── Input types per auth method ────────────────────────────────────────────
export interface ZipUploadInput {
  method: "zip_upload";
  buffer: Buffer;
  filename: string;
}

export interface OAuthInput {
  method: "oauth";
  accessToken: string;
  refreshToken?: string;
  userId?: string;
}

export interface ApiKeyInput {
  method: "api_key";
  apiKey: string;
  userId?: string;
}

export type PlatformInput = ZipUploadInput | OAuthInput | ApiKeyInput;

// ─── Validation result ───────────────────────────────────────────────────────
export interface ValidationResult {
  valid: boolean;
  errors: string[];
  warnings?: string[];
}

// ─── The adapter contract ────────────────────────────────────────────────────
export interface PlatformAdapter {
  /** Unique identifier — must match Platform.id in DB */
  readonly platformId: string;

  /** Human-readable name */
  readonly displayName: string;

  /** Which auth / input method this adapter uses */
  readonly authMethod: "zip_upload" | "oauth" | "api_key";

  /**
   * Validate the input before parsing.
   * For zip_upload: checks ZIP structure and required files.
   * For oauth: validates token scopes.
   */
  validate(input: PlatformInput): Promise<ValidationResult>;

  /**
   * Parse the platform input into a normalised data set.
   * This is the heavy-lifting step — runs server-side.
   */
  parse(input: PlatformInput): Promise<ParsedPlatformData>;
}

// ─── Platform registry map type ─────────────────────────────────────────────
export type PlatformRegistry = Map<string, PlatformAdapter>;
