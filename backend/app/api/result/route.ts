/**
 * GET /api/result?id=<shareId>
 *
 * Returns the full personality card for a given shareId.
 * This is the public endpoint the frontend hits to render /result?id=xyz.
 *
 * Response: { success: true, data: ShareCardResult }
 */

import { NextRequest, NextResponse } from "next/server";
import { getCard } from "@/services/share/cardService";
import { ApiResponse, ShareCardResult } from "@/types/api";
import { StoredPersonality } from "@/types/personality";

export const runtime = "nodejs";

// Cache: public cards can be cached at CDN level for 60s
export const revalidate = 60;

export async function GET(req: NextRequest): Promise<NextResponse<ApiResponse<ShareCardResult>>> {
  const { searchParams } = new URL(req.url);
  const shareId = searchParams.get("id");

  if (!shareId || shareId.trim() === "") {
    return NextResponse.json(
      { success: false, error: "Missing required query param: id" },
      { status: 400 }
    );
  }

  const card = await getCard(shareId).catch((err) => {
    console.error("[GET /api/result]", err);
    return null;
  });

  if (!card) {
    return NextResponse.json(
      { success: false, error: "Card not found or has expired" },
      { status: 404 }
    );
  }

  const result: ShareCardResult = {
    shareId:      card.shareId,
    platformId:   card.platformId,
    platformName: card.platform.displayName,
    title:        card.title,
    createdAt:    card.createdAt.toISOString(),
    viewCount:    card.viewCount,
    expiresAt:    card.expiresAt?.toISOString() ?? null,
    personality:  card.personality as unknown as StoredPersonality,
  };

  return NextResponse.json(
    { success: true, data: result },
    {
      status: 200,
      headers: {
        // Allow browsers + CDN to cache public share pages
        "Cache-Control": "public, s-maxage=60, stale-while-revalidate=300",
      },
    }
  );
}
