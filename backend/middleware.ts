import { NextRequest, NextResponse } from "next/server";

const ALLOWED_ORIGINS = (process.env.ALLOWED_ORIGINS ?? "http://localhost:3000")
  .split(",")
  .map((o) => o.trim());

export function middleware(req: NextRequest) {
  const origin    = req.headers.get("origin") ?? "";
  const isAllowed = ALLOWED_ORIGINS.includes("*") || ALLOWED_ORIGINS.includes(origin);

  if (req.method === "OPTIONS") {
    return new NextResponse(null, {
      status: 204,
      headers: buildCorsHeaders(isAllowed ? origin : ""),
    });
  }

  const res     = NextResponse.next();
  const headers = buildCorsHeaders(isAllowed ? origin : "");
  Object.entries(headers).forEach(([k, v]) => res.headers.set(k, v));
  return res;
}

function buildCorsHeaders(origin: string): Record<string, string> {
  return {
    "Access-Control-Allow-Origin":  origin,
    "Access-Control-Allow-Methods": "GET, POST, DELETE, OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type, Authorization",
    "X-Content-Type-Options":       "nosniff",
    "X-Frame-Options":              "DENY",
  };
}

export const config = { matcher: "/api/:path*" };
