/**
 * GET /api/platforms
 *
 * Returns all registered, active platforms.
 * Frontend uses this to show "Connect your accounts" or "Upload data" UI
 * dynamically — adding a new platform only requires registering its adapter.
 *
 * Response: { success: true, data: PlatformInfo[] }
 */

import { NextResponse } from "next/server";
import { listAdapters } from "@/lib/platformRegistry";
import { ApiResponse, PlatformInfo } from "@/types/api";

export const runtime = "nodejs";
export const revalidate = 3600; // platforms list rarely changes

export async function GET(): Promise<NextResponse<ApiResponse<PlatformInfo[]>>> {
  try {
    const adapters = listAdapters();

    const platforms: PlatformInfo[] = adapters.map((a) => ({
      id:          a.platformId,
      displayName: a.displayName,
      authMethod:  a.authMethod,
      // Fetch description + icon from DB if available; fallback to defaults
      description: getPlatformDescription(a.platformId),
      iconUrl:     null,   // served from /public/icons/<platformId>.svg on frontend
      isActive:    true,
    }));

    return NextResponse.json({ success: true, data: platforms }, { status: 200 });
  } catch (error) {
    console.error("[GET /api/platforms]", error);
    return NextResponse.json(
      { success: false, error: "Failed to load platforms" },
      { status: 500 }
    );
  }
}

// Static descriptions — move to DB when the list grows
function getPlatformDescription(platformId: string): string {
  const descriptions: Record<string, string> = {
    trakt:
      "Upload your Trakt data export ZIP to generate your watch personality card.",
    letterboxd:
      "Upload your Letterboxd data export ZIP (coming soon).",
    imdb:
      "Upload your IMDb ratings CSV export (coming soon).",
    simkl:
      "Connect your Simkl account via OAuth (coming soon).",
  };
  return descriptions[platformId] ?? "Connect your account to get started.";
}
