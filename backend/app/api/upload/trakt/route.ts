/**
 * POST /api/upload/trakt
 *
 * Accepts a Trakt ZIP export (multipart/form-data, field: "file").
 * Validates → Parses → Computes personality → Saves card → Returns shareId.
 *
 * Query params:
 *   ?year=2024   — optional, scope analytics to a single year
 *   ?theme=dark  — optional, card theme (dark | light | neon)
 *
 * Response: { success: true, data: { shareId, shareUrl, platformId, createdAt } }
 */

import { NextRequest, NextResponse } from "next/server";
import { getAdapter } from "@/lib/platformRegistry";
import { runAnalytics } from "@/services/analytics";
import { saveCard } from "@/services/share/cardService";
import { ApiResponse, UploadResult } from "@/types/api";

export const runtime = "nodejs";           // need Buffer / JSZip
export const maxDuration = 60;             // allow up to 60s for large ZIPs

const MAX_FILE_SIZE_MB = 50;
const MAX_BYTES = MAX_FILE_SIZE_MB * 1024 * 1024;

export async function POST(req: NextRequest): Promise<NextResponse<ApiResponse<UploadResult>>> {
  try {
    // ── Parse multipart form ───────────────────────────────────────────────
    const formData = await req.formData().catch(() => null);
    if (!formData) {
      return err("Invalid request: expected multipart/form-data");
    }

    const file = formData.get("file");
    if (!file || !(file instanceof File)) {
      return err("No file provided. Send the ZIP as field 'file'.");
    }

    if (file.size > MAX_BYTES) {
      return err(`File too large. Maximum size is ${MAX_FILE_SIZE_MB}MB.`);
    }

    // ── Query params ───────────────────────────────────────────────────────
    const { searchParams } = new URL(req.url);
    const yearParam = searchParams.get("year");
    const recapYear = yearParam ? parseInt(yearParam, 10) : undefined;
    const cardTheme = searchParams.get("theme") ?? "dark";

    if (recapYear && (recapYear < 2000 || recapYear > new Date().getFullYear())) {
      return err(`Invalid year: ${recapYear}`);
    }

    // ── Get Trakt adapter ──────────────────────────────────────────────────
    const adapter = getAdapter("trakt");
    const buffer  = Buffer.from(await file.arrayBuffer());

    const input = {
      method:   "zip_upload" as const,
      buffer,
      filename: file.name,
    };

    // ── Validate ZIP ───────────────────────────────────────────────────────
    const validation = await adapter.validate(input);
    if (!validation.valid) {
      return NextResponse.json(
        { success: false, error: "ZIP validation failed", details: validation.errors },
        { status: 422 }
      );
    }

    // ── Parse ──────────────────────────────────────────────────────────────
    const parsed = await adapter.parse(input);

    if (parsed.events.length === 0) {
      return err("No watch events found in the uploaded file.");
    }

    // ── Compute personality ────────────────────────────────────────────────
    const baseUrl = getBaseUrl(req);
    const personality = runAnalytics(parsed, "trakt", adapter.displayName, recapYear);

    // ── Save card ──────────────────────────────────────────────────────────
    const { shareId, shareUrl } = await saveCard({
      platformId: "trakt",
      personality,
      recapYear,
      cardTheme,
      baseUrl,
    });

    // ── Return ─────────────────────────────────────────────────────────────
    const result: UploadResult = {
      shareId,
      shareUrl,
      platformId: "trakt",
      createdAt:  new Date().toISOString(),
    };

    return NextResponse.json({ success: true, data: result }, { status: 201 });

  } catch (error) {
    console.error("[POST /api/upload/trakt]", error);
    const msg = error instanceof Error ? error.message : "Internal server error";
    return NextResponse.json({ success: false, error: msg }, { status: 500 });
  }
}

// ─── Helpers ─────────────────────────────────────────────────────────────────

function err(message: string, status = 400): NextResponse<ApiResponse<never>> {
  return NextResponse.json({ success: false, error: message }, { status });
}

function getBaseUrl(req: NextRequest): string {
  const proto = req.headers.get("x-forwarded-proto") ?? "http";
  const host  = req.headers.get("x-forwarded-host") ?? req.headers.get("host") ?? "localhost:5000";
  return `${proto}://${host}`;
}
