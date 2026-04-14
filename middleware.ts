// middleware.ts
import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const referer = request.headers.get("referer");
  const host = request.headers.get("host");

  if (pathname.startsWith("/play")) {
    if (!referer || !referer.includes(`://${host}/`)) {
      return NextResponse.redirect(new URL("/", request.url));
    }
  }

  if (pathname.startsWith("/result")) {
    if (!referer || !referer.includes("/play")) {
      return NextResponse.redirect(new URL("/", request.url));
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/play/:path*", "/result/:path*"],
};
