import { NextRequest, NextResponse } from "next/server";

export function middleware(request: NextRequest) {
  if (process.env.NODE_ENV !== "production") return NextResponse.next();

  const pathname = request.nextUrl.pathname.replace(/\/$/, "");
  if (request.method === "GET" && pathname === "/api/cms/team") {
    return NextResponse.next();
  }

  return NextResponse.json({ error: "The local CMS is unavailable in production." }, { status: 404 });
}

export const config = {
  matcher: ["/admin/:path*", "/api/cms/:path*"],
};
