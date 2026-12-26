import { NextRequest, NextResponse } from "next/server";

export function proxy(req: NextRequest) {
  const hasSession = req.cookies.has("access_token");

  if (hasSession && req.nextUrl.pathname === "/login") {
    return NextResponse.redirect(new URL("/dashboard", req.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/((?!api|_next/static|_next/image|favicon.ico).*)"],
};
