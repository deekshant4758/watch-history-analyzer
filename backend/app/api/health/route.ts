/**
 * GET /api/health
 * Returns server status + DB connectivity check.
 */

import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export const runtime = "nodejs";
export const dynamic  = "force-dynamic";

export async function GET() {
  let dbStatus = "ok";

  try {
    await prisma.$queryRaw`SELECT 1`;
  } catch {
    dbStatus = "error";
  }

  const status = dbStatus === "ok" ? 200 : 503;

  return NextResponse.json(
    {
      status:    dbStatus === "ok" ? "healthy" : "degraded",
      db:        dbStatus,
      timestamp: new Date().toISOString(),
      version:   process.env.npm_package_version ?? "unknown",
    },
    { status }
  );
}
