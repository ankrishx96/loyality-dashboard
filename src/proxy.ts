import type { NextRequest } from "next/server";
import { NextResponse } from "next/server";

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const faToken = request.cookies.get("fa_token")?.value;
  const faUser = request.cookies.get("fa_user")?.value;

  let parsedFaUser = null;
  try {
    parsedFaUser = faUser ? JSON.parse(faUser) : null;
  } catch (error) {
    const response = NextResponse.redirect(new URL("/login", request.url));
    response.cookies.delete("fa_user");
    response.cookies.delete("fa_token");
    return response;
  }

  /** --------------------
   * AUTH CHECK
   ---------------------*/

  const loggedInPathnames = ["/login"];
  if (loggedInPathnames.includes(pathname)) {
    if (faToken && parsedFaUser?.id) {
      return NextResponse.redirect(new URL("/", request.url));
    }
  } else {
    const hasValidAuth = faToken && parsedFaUser?.phoneNumber;

    if (!hasValidAuth) {
      const response = NextResponse.redirect(new URL("/login", request.url));
      response.cookies.delete("fa_user");
      response.cookies.delete("fa_token");
      return response;
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    /*
     * Match all request paths except for the ones starting with:
     * - api (API routes)
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - signin-oidc (OIDC auth callback)
     * - auth/callback (app token exchange callback)
     * - Static file extensions (images, icons, etc.)
     */
    "/((?!api|_next/static|_next/image|signin-oidc|auth/callback|.*\\.(?:ico|svg|png|jpg|jpeg|gif|webp|css|js|woff|woff2|ttf|eot)).*)",
  ],
};
