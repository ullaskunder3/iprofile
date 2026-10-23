import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import {
  defaultLocale,
  isLocale,
  matchLocaleFromHeader,
  matchLocaleFromCountry,
  Locale,
} from "./i18n/config";

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // Skip static assets, internal Next.js paths, favicons, images, and API routes
  if (
    pathname.startsWith("/_next") ||
    pathname.startsWith("/api") ||
    pathname.includes(".")
  ) {
    return NextResponse.next();
  }

  // 1. Check existing cookie preference
  let locale: Locale | null = null;
  const cookieLocale = request.cookies.get("NEXT_LOCALE")?.value;

  if (isLocale(cookieLocale)) {
    locale = cookieLocale;
  } else {
    // 2. Region / Geo-based auto-detection (Vercel, Cloudflare, standard headers)
    const country =
      request.headers.get("x-vercel-ip-country") ||
      request.headers.get("cf-ipcountry") ||
      request.headers.get("x-country-code");

    if (country) {
      locale = matchLocaleFromCountry(country);
    }

    // 3. Fallback to browser Accept-Language header
    if (!locale) {
      const acceptLanguage = request.headers.get("accept-language");
      locale = matchLocaleFromHeader(acceptLanguage);
    }

    // 4. Default fallback
    if (!locale) {
      locale = defaultLocale;
    }
  }

  // Clone headers and forward detected locale
  const requestHeaders = new Headers(request.headers);
  requestHeaders.set("x-locale", locale);

  const response = NextResponse.next({
    request: {
      headers: requestHeaders,
    },
  });

  // If cookie was not set or differed, set it non-blockingly (1 year lifespan)
  if (!cookieLocale || cookieLocale !== locale) {
    response.cookies.set("NEXT_LOCALE", locale, {
      path: "/",
      maxAge: 60 * 60 * 24 * 365,
      sameSite: "lax",
    });
  }

  return response;
}

export const config = {
  // Match all request paths except for files with extensions and _next
  matcher: ["/((?!api|_next/static|_next/image|favicon.ico).*)"],
};
