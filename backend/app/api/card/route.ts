/**
 * DELETE /api/card?id=<shareId>
 *
 * Allows a user to delete their own share card.
 * No auth required — shareId knowledge is treated as ownership proof
 * (the shareId is only ever shown to the person who uploaded the data).
 */

import { NextRequest, NextResponse } from "next/server";
import { deleteCard } from "@/services/share/cardService";
import { ApiResponse } from "@/types/api";

export const runtime = "nodejs";

export async function DELETE(req: NextRequest): Promise<NextResponse<ApiResponse<{ deleted: boolean }>>> {
  const { searchParams } = new URL(req.url);
  const shareId = searchParams.get("id");

  if (!shareId?.trim()) {
    return NextResponse.json(
      { success: false, error: "Missing required query param: id" },
      { status: 400 }
    );
  }

  const deleted = await deleteCard(shareId).catch(() => false);

  if (!deleted) {
    return NextResponse.json(
      { success: false, error: "Card not found" },
      { status: 404 }
    );
  }

  return NextResponse.json({ success: true, data: { deleted: true } }, { status: 200 });
}
