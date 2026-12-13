import { NextResponse, type NextRequest } from "next/server";

const locales = ["ru", "en"];

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  if (locales.some((l) => pathname === `/${l}` || pathname.startsWith(`/${l}/`))) return;
  const accept = request.headers.get("accept-language") ?? "";
  const lang = /^\s*en/i.test(accept) ? "en" : "ru";
  request.nextUrl.pathname = `/${lang}${pathname === "/" ? "" : pathname}`;
  return NextResponse.redirect(request.nextUrl);
}

export const config = {
  matcher: ["/((?!_next|api|images|icons|sw.js|swe-worker|manifest.webmanifest|favicon.ico|.*\..*).*)"],
};
