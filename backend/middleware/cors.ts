import { NextRequest, NextResponse } from "next/server";

const ALLOWED_ORIGINS = (process.env.ALLOWED_ORIGINS ?? "http://localhost:3000")
  .split(",")
  .map((o) => o.trim());

export function middleware(req: NextRequest) {
  const origin  = req.headers.get("origin") ?? "";
  const allowed = ALLOWED_ORIGINS.includes(origin) || ALLOWED_ORIGINS.includes("*");

  // Handle preflight
  if (req.method === "OPTIONS") {
    return new NextResponse(null, {
      status: 204,
      headers: corsHeaders(allowed ? origin : ""),
    });
  }

  const res = NextResponse.next();

  // Attach CORS headers to all API responses
  const cors = corsHeaders(allowed ? origin : "");
  Object.entries(cors).forEach(([k, v]) => res.headers.set(k, v));

  return res;
}

function corsHeaders(origin: string): Record<string, string> {
  return {
    "Access-Control-Allow-Origin":      origin || "",
    "Access-Control-Allow-Methods":     "GET, POST, DELETE, OPTIONS",
    "Access-Control-Allow-Headers":     "Content-Type, Authorization",
    "Access-Control-Allow-Credentials": "false",
    "X-Content-Type-Options":           "nosniff",
    "X-Frame-Options":                  "DENY",
    "Referrer-Policy":                  "strict-origin-when-cross-origin",
  };
}

export const config = {
  matcher: "/api/:path*",
};
