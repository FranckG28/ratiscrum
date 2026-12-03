import { NextRequest, NextResponse } from "next/server";
import { isLocale, localeCookie, localePath, preferredLocale } from "./i18n/config";

// Only unprefixed URLs choose a language: a prefixed one already names its own.
export function middleware(request: NextRequest) {
  const slug = request.nextUrl.pathname.slice(1);

  if (isLocale(slug)) {
    return NextResponse.next();
  }

  const chosen = request.cookies.get(localeCookie)?.value;
  const locale =
    chosen && isLocale(chosen)
      ? chosen
      : preferredLocale(request.headers.get("accept-language"));
  const path = localePath(locale, slug);

  if (path === request.nextUrl.pathname) {
    return NextResponse.next();
  }

  const url = request.nextUrl.clone();
  url.pathname = path;
  return NextResponse.redirect(url);
}

// The root and single segments that are not files.
export const config = {
  matcher: ["/", "/:slug([^./]+)"],
};
