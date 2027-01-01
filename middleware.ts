import { type NextRequest, NextResponse } from "next/server";
import { CHAT_ORIGIN } from "./lib/chat-url";

/**
 * www.bedda.ai only presents bedda chat; the chat itself is on chat.bedda.ai (31 Dec 2026).
 * The old app's code is still in this repository but nothing here leads to it. To undo: revert this file.
 */
const PAGES = new Set([
  "/home",
  "/pricing",
  "/refund",
  "/acceptable-use",
  "/contact",
  "/help",
  "/unsubscribed",
]);

/** Addresses that machines or old emails still call. */
const KEPT_API = [
  "/api/webhooks",
  "/api/health",
  "/api/unsubscribe",
  "/api/verify-email",
];

export function middleware(request: NextRequest) {
  const { pathname, search } = request.nextUrl;

  if (pathname === "/") {
    return NextResponse.rewrite(new URL("/home", request.url));
  }
  if (PAGES.has(pathname)) {
    return NextResponse.next();
  }
  if (pathname.startsWith("/api/")) {
    if (KEPT_API.some((p) => pathname === p || pathname.startsWith(`${p}/`))) {
      return NextResponse.next();
    }
    return NextResponse.json(
      { error: "The chat moved to https://chat.bedda.ai" },
      { status: 410 }
    );
  }
  if (pathname === "/terms" || pathname === "/privacy") {
    return NextResponse.redirect(`${CHAT_ORIGIN}${pathname}`);
  }
  if (
    ["/login", "/register", "/forgot-password", "/reset-password"].includes(
      pathname
    )
  ) {
    return NextResponse.redirect(`${CHAT_ORIGIN}/sign-in${search}`);
  }
  // Old articles and comparison pages stay on this site's home, as before.
  if (
    /^\/(blog|roadmap|models|teams|developers|for|compare)(\/|$)/.test(pathname)
  ) {
    return NextResponse.redirect(new URL("/", request.url));
  }
  // Everything else was a screen of the old app.
  return NextResponse.redirect(`${CHAT_ORIGIN}/`);
}

export const config = {
  matcher: [
    "/((?!_next/static|_next/image|_vercel|favicon.ico|sitemap.xml|robots.txt|manifest.webmanifest|sw.js|star.js|images|a/script\\.js|a/api/send|monitoring).*)",
  ],
};
