/**
 * Platform Registry
 *
 * Register adapters here. Adding a new platform = 3 steps:
 *   1. Create /platforms/<id>/adapter.ts  implementing PlatformAdapter
 *   2. Import it below and add to REGISTRY
 *   3. Add a row to the platforms DB table (seed or migration)
 *
 * Nothing else in the codebase needs to change.
 */

import { PlatformAdapter, PlatformRegistry } from "@/types/platform";
import { TraktAdapter } from "@/platforms/trakt/adapter";

// ─── Register all active adapters ────────────────────────────────────────────
const adapters: PlatformAdapter[] = [
  new TraktAdapter(),

  // Future — uncomment when implemented:
  // new LetterboxdAdapter(),
  // new ImdbAdapter(),
  // new SimklAdapter(),
  // new PlexAdapter(),
];

// ─── Build registry map ───────────────────────────────────────────────────────
export const platformRegistry: PlatformRegistry = new Map(
  adapters.map((a) => [a.platformId, a])
);

// ─── Helper: get adapter or throw ────────────────────────────────────────────
export function getAdapter(platformId: string): PlatformAdapter {
  const adapter = platformRegistry.get(platformId);
  if (!adapter) {
    throw new Error(
      `No adapter registered for platform "${platformId}". ` +
        `Available: ${Array.from(platformRegistry.keys()).join(", ")}`
    );
  }
  return adapter;
}

// ─── Helper: list all adapters (for /api/platforms endpoint) ─────────────────
export function listAdapters(): PlatformAdapter[] {
  return adapters;
}
