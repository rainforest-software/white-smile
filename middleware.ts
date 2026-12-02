import { NextRequest, NextResponse } from "next/server";
import createMiddleware from "next-intl/middleware";
import { routing } from "./i18n/routing";

const handleI18n = createMiddleware(routing);

function slashRedirect(request: NextRequest) {
  const target = new URL(request.url);
  target.pathname = `${target.pathname.replace(/\/+$/, "")}/`;
  const location = target.toString();
  const response = NextResponse.redirect(location, 308);
  response.headers.set("Location", location);
  return response;
}

export default function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const last = pathname.split("/").pop() ?? "";
  const isMirror = last.endsWith(".md");

  if (isMirror && !pathname.endsWith("/")) {
    return slashRedirect(request);
  }

  if (!isMirror && !last.includes(".") && pathname !== "/" && !pathname.endsWith("/")) {
    return slashRedirect(request);
  }

  return handleI18n(request);
}

export const config = {
  matcher: ["/", "/(fr|he|en)", "/(fr|he|en)/:path*"],
};
