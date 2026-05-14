-- migrations/001_initial.sql
-- Run once to set up the cinewrap database schema.
-- psql $DATABASE_URL -f migrations/001_initial.sql

-- ─── Extensions ───────────────────────────────────────────────────────────────
CREATE EXTENSION IF NOT EXISTS "pgcrypto";

-- ─── share_results ────────────────────────────────────────────────────────────
-- The ONLY table we persist to.
-- Raw watch events are never stored — only the computed personality / analytics.
CREATE TABLE IF NOT EXISTS share_results (
  id            TEXT        PRIMARY KEY DEFAULT gen_random_uuid()::text,
  platform      TEXT        NOT NULL,          -- 'trakt' | 'letterboxd' | ...
  export_label  TEXT,                          -- e.g. username extracted from export
  analytics     JSONB       NOT NULL,          -- full AnalyticsResult blob
  created_at    TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Index for fast lookup by id (already PK, index is implicit)
-- Index created_at so we can prune old records if desired
CREATE INDEX IF NOT EXISTS idx_share_results_created_at
  ON share_results (created_at DESC);

-- Index platform for potential future filtering
CREATE INDEX IF NOT EXISTS idx_share_results_platform
  ON share_results (platform);
