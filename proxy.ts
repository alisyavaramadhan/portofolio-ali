import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { locales } from "./lib/i18n";

const hasLocale = new RegExp(`^/(${locales.join("|")})(/|$)`);

export function proxy(request: NextRequest) {
  const { pathname, search } = request.nextUrl;
  const requestHeaders = new Headers(request.headers);
  requestHeaders.set("x-pathname", pathname);

  if (hasLocale.test(pathname)) {
    return NextResponse.next({ request: { headers: requestHeaders } });
  }

  const target = pathname === "/" ? "/en" : `/en${pathname}`;
  return NextResponse.redirect(new URL(`${target}${search}`, request.url));
}

export const config = {
  matcher: [
    "/((?!api|admin|_next/static|_next/image|favicon.ico|icon.svg|sitemap.xml|robots.txt|.*\\..*).*)",
  ],
};
