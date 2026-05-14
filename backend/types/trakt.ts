// ─── Raw shapes from Trakt ZIP export ───────────────────────────────────────

export interface TraktIds {
  trakt: number;
  slug?: string | null;
  tvdb?: number | null;
  imdb?: string | null;
  tmdb?: number | null;
  tvrage?: number | null;
  plex?: { guid: string; slug: string } | null;
}

export interface TraktEpisodeRef {
  season: number;
  number: number;
  title: string;
  ids: {
    trakt: number;
    tvdb?: number | null;
    imdb?: string | null;
    tmdb?: number | null;
    tvrage?: number | null;
  };
}

export interface TraktShowRef {
  title: string;
  year: number;
  ids: TraktIds;
  aired_episodes?: number;
}

export interface TraktMovieRef {
  title: string;
  year: number;
  ids: TraktIds;
}

// watched-history-*.json entries
export interface TraktHistoryEntry {
  id: number;
  watched_at: string;
  action: string;
  type: "episode" | "movie";
  episode?: TraktEpisodeRef;
  show?: TraktShowRef;
  movie?: TraktMovieRef;
}

// watched-movies.json entries
export interface TraktWatchedMovie {
  last_updated_at: string;
  last_watched_at: string;
  movie: TraktMovieRef;
  plays: number;
  total_count?: number;
}

// watched-shows.json entries
export interface TraktWatchedShowEpisode {
  number: number;
  plays: number;
  last_watched_at: string;
}

export interface TraktWatchedShowSeason {
  number: number;
  episodes: TraktWatchedShowEpisode[];
}

export interface TraktWatchedShow {
  plays: number;
  last_watched_at: string;
  last_updated_at: string;
  reset_at: string | null;
  show: TraktShowRef;
  seasons: TraktWatchedShowSeason[];
}
