import { NextRequest, NextResponse } from "next/server";

export function authGuard(request: NextRequest) {
  // Allow access to static files, API routes, and the root path
  if (
    request.nextUrl.pathname === "/" ||
    request.nextUrl.pathname.startsWith("/_next") ||
    request.nextUrl.pathname.startsWith("/api") ||
    request.nextUrl.pathname.startsWith("/favicon.ico")
  ) {
    return NextResponse.next();
  }

  // Check for fa_token cookie
  const faToken = request.cookies.get("fa_token");

  if (!faToken) {
    // Not authenticated, redirect to login page
    return NextResponse.redirect(`${request.nextUrl.origin}/`);
  }

  // Authenticated, allow access
  return NextResponse.next();
}
