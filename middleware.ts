import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { verify, COOKIE_NAME } from "@/lib/auth";

export async function middleware(request: NextRequest) {
  const token = request.cookies.get(COOKIE_NAME)?.value;
  const { pathname } = request.nextUrl;

  // Protected routes
  if (pathname.startsWith("/apply")) {
    if (!token) {
      return NextResponse.redirect(new URL("/", request.url));
    }

    const payload = await verify(token);
    if (!payload) {
      return NextResponse.redirect(new URL("/", request.url));
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/apply/:path*"],
};
