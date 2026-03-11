import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

/**
 * Demo-safe middleware:
 * keep routes accessible even when auth providers are not installed in local env.
 */
export default function middleware(_req: NextRequest) {
  return NextResponse.next();
}

export const config = {
  matcher: ["/dashboard/:path*", "/api/admin/:path*"],
};
