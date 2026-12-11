import createMiddleware from "next-intl/middleware";
import { NextRequest, NextResponse } from "next/server";
import { routing } from "./i18n/routing";

const handleI18n = createMiddleware(routing);
const CANONICAL_HOST = "www.bioenergysol.com";

export default function proxy(request: NextRequest) {
  const host = request.headers.get("host")?.split(":")[0]?.toLowerCase();
  if (host === "bioenergysol.com") {
    const url = request.nextUrl.clone();
    url.protocol = "https:";
    url.host = CANONICAL_HOST;
    return NextResponse.redirect(url, 308);
  }

  const path = request.nextUrl.pathname;
  if (path === "/servicios" || path === "/es/servicios") {
    const url = request.nextUrl.clone();
    url.pathname = "/";
    return NextResponse.redirect(url, 308);
  }
  if (path === "/en/servicios") {
    const url = request.nextUrl.clone();
    url.pathname = "/en";
    return NextResponse.redirect(url, 308);
  }

  if (request.headers.get("x-next-intl-locale")) return NextResponse.next();
  return handleI18n(request);
}

export const config = {
  matcher: ["/", "/((?!api|_next|_vercel|admin|.*\\..*).*)"],
};
