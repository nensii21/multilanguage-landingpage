import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { detectPreferredLocale } from "./lib/i18n/detect-locale";
import { normalizeLocale } from "./lib/i18n/config";

const LOCALE_COOKIE = "fc_locale";

/**
 * Middleware for automatic region and language detection.
 * 
 * Automatically detects user's region (country) and loads the page
 * in the native language of that region by default.
 * 
 * Detection priority:
 * 1. User's saved cookie preference (if manually selected)
 * 2. Country/region detection from IP geolocation
 * 3. Browser language preference (Accept-Language header)
 * 4. Fallback to English (US)
 */
export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // Ignore Next.js internals and static assets.
  if (
    pathname.startsWith("/_next") ||
    pathname.startsWith("/api") ||
    pathname.startsWith("/favicon") ||
    pathname.includes(".")
  ) {
    return NextResponse.next();
  }

  // If path already contains a locale segment (/en-us/...), continue.
  const segments = pathname.split("/").filter(Boolean);
  const firstSegment = segments[0];
  const existingLocale = normalizeLocale(firstSegment);

  if (existingLocale) {
    // Forward the route locale for Server Components such as not-found pages.
    const requestHeaders = new Headers(request.headers);
    requestHeaders.set("x-foodchow-locale", existingLocale);

    const response = NextResponse.next({
      request: {
        headers: requestHeaders
      }
    });

    // Ensure lang attribute cookie is in sync.
    response.cookies.set(LOCALE_COOKIE, existingLocale, {
      path: "/",
      maxAge: 60 * 60 * 24 * 365
    });
    return response;
  }

  // Determine preferred locale with priority:
  // 1. User's saved cookie preference (if they manually selected)
  // 2. Automatic region/country detection (native language of region)
  // 3. Browser language preference
  // 4. Fallback to English (US)
  const cookieLocale = normalizeLocale(request.cookies.get(LOCALE_COOKIE)?.value);

  // If no saved preference, automatically detect based on region and browser
  const detectedLocale = cookieLocale ||
    detectPreferredLocale({
      headers: request.headers,
      geo: {
        country: request.geo?.country
      }
    });

  const nextUrl = request.nextUrl.clone();
  nextUrl.pathname = `/${detectedLocale}${pathname === "/" ? "" : pathname}`;

  // Automatically redirect to the detected locale
  const response = NextResponse.redirect(nextUrl, 307);
  
  // Save the detected locale in cookie so it persists
  // This ensures the user's region-based language preference is remembered
  response.cookies.set(LOCALE_COOKIE, detectedLocale, {
    path: "/",
    maxAge: 60 * 60 * 24 * 365, // 1 year
    sameSite: "lax"
  });
  
  return response;
}

export const config = {
  matcher: ["/((?!_next|api|.*\\..*).*)"]
};


