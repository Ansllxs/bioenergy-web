import createMiddleware from "next-intl/middleware";
import { NextRequest, NextResponse } from "next/server";
import { routing } from "./i18n/routing";

const handleI18n = createMiddleware(routing);

export default function proxy(request: NextRequest) {
  if (request.headers.get("x-next-intl-locale")) return NextResponse.next();
  return handleI18n(request);
}

export const config = {
  matcher: ["/", "/((?!api|_next|_vercel|admin|.*\\..*).*)"],
};
