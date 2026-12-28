import { type NextRequest, NextResponse } from "next/server";
import { getToken } from "next-auth/jwt";
import { guestRegex, isDevelopmentEnvironment } from "./lib/constants";
import {
  GUEST_MODE_ENABLED,
  LEGACY_MARKETING_ENABLED,
  STUDIO_ENABLED,
} from "./lib/flags";

export async function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  /*
   * Playwright starts the dev server and requires a 200 status to
   * begin the tests, so this ensures that the tests can start
   */
  if (pathname.startsWith("/ping")) {
    return new Response("pong", { status: 200 });
  }

  // Studio is hidden unless NEXT_PUBLIC_STUDIO_ENABLED=true: 404 before any auth redirect.
  if (
    !STUDIO_ENABLED &&
    (pathname === "/studio" || pathname.startsWith("/studio/"))
  ) {
    return NextResponse.rewrite(new URL("/studio-disabled-404", request.url), {
      status: 404,
    });
  }

  // Old pages promise things we do not sell. Temporary redirects until they are rewritten.
  if (!LEGACY_MARKETING_ENABLED) {
    if (pathname.startsWith("/join/")) {
      const url = new URL("/register", request.url);
      url.searchParams.set("ref", pathname.split("/")[2] ?? "");
      return NextResponse.redirect(url);
    }
    if (
      ["/blog", "/roadmap", "/models", "/teams", "/developers", "/for"].some(
        (p) => pathname === p || pathname.startsWith(`${p}/`)
      ) ||
      pathname.startsWith("/compare/")
    ) {
      return NextResponse.redirect(new URL("/home", request.url));
    }
  }

  // The no-account trial page only works with guest sessions.
  if (!GUEST_MODE_ENABLED && pathname === "/try") {
    return NextResponse.redirect(new URL("/register", request.url));
  }

  // Routes that bypass auth entirely (webhooks, API keys, public marketing/legal content)
  if (
    pathname.startsWith("/api/auth") ||
    pathname.startsWith("/api/webhooks") ||
    pathname.startsWith("/api/models") ||
    pathname.startsWith("/api/health") ||
    pathname.startsWith("/api/v1") ||
    pathname.startsWith("/api/slack") ||
    pathname.startsWith("/api/discord") ||
    pathname.startsWith("/api/github") ||
    pathname.startsWith("/api/telegram") ||
    pathname.startsWith("/api/ms-teams") ||
    pathname.startsWith("/api/whatsapp") ||
    pathname.startsWith("/api/cron/") ||
    pathname.startsWith("/api/unsubscribe") ||
    pathname.startsWith("/api/verify-email") || // Self-authenticating HMAC link from the confirmation email
    pathname.startsWith("/compare/") || // SEO comparison pages — must be crawlable
    pathname === "/blog" ||
    pathname.startsWith("/blog/") || // SEO blog — must be crawlable
    pathname.startsWith("/join/") || // Referral landing pages
    [
      "/home",
      "/pricing",
      "/roadmap",
      "/privacy",
      "/terms",
      "/refund",
      "/acceptable-use",
      "/contact",
      "/unsubscribed",
    ].includes(pathname)
  ) {
    return NextResponse.next();
  }

  const token = await getToken({
    req: request,
    secret: process.env.AUTH_SECRET,
    secureCookie: !isDevelopmentEnvironment,
  });

  const isGuest = guestRegex.test(token?.email ?? "");

  // Auth pages: redirect authenticated (non-guest) users to the app; otherwise pass through
  if (
    ["/login", "/register", "/forgot-password", "/reset-password"].includes(
      pathname
    )
  ) {
    if (token && !isGuest) {
      return NextResponse.redirect(new URL("/", request.url));
    }
    return NextResponse.next();
  }

  // Guest mode off: a guest cookie issued before the switch no longer works.
  if (token && isGuest && !GUEST_MODE_ENABLED) {
    if (pathname.startsWith("/api/")) {
      return NextResponse.json(
        { error: "Sign in to continue." },
        { status: 401 }
      );
    }
    return NextResponse.redirect(new URL("/login", request.url));
  }

  if (!token) {
    // For the root homepage, send unauthenticated visitors to the marketing homepage.
    // This prevents an infinite guest-auth redirect loop that breaks SEO crawlers,
    // since crawlers have no cookies and can't complete the guest session flow.
    if (pathname === "/") {
      return NextResponse.redirect(new URL("/home", request.url));
    }

    if (!GUEST_MODE_ENABLED) {
      return NextResponse.redirect(new URL("/login", request.url));
    }

    const redirectUrl = encodeURIComponent(request.url);
    return NextResponse.redirect(
      new URL(`/api/auth/guest?redirectUrl=${redirectUrl}`, request.url)
    );
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    "/",
    "/chat/:id",
    "/api/:path*",
    "/login",
    "/register",

    /*
     * Match all request paths except for the ones starting with:
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico, sitemap.xml, robots.txt (metadata files)
     * - images (static image assets and favicons)
     */
    "/((?!_next/static|_next/image|favicon.ico|sitemap.xml|robots.txt|images|a/script\\.js|a/api/send).*)",
  ],
};
