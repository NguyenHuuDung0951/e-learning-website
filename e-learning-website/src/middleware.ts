import { NextRequest, NextResponse } from "next/server";

export function middleware(request: NextRequest) {
  const token = request.cookies.get("token")?.value;
  const role = request.cookies.get("role")?.value;
  const paid = request.cookies.get("paid")?.value;
  const { pathname } = request.nextUrl;

  if (pathname.startsWith("/learning") && (!token || paid !== "true")) {
    return NextResponse.redirect(new URL("/login", request.url));
  }

  if (pathname.startsWith("/dashboard") && role !== "ADMIN") {
    return NextResponse.redirect(new URL("/login", request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/learning/:path*", "/dashboard/:path*"]
};
