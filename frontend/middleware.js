
import { NextResponse } from "next/server";

export default function middleware(request) {
  const token = request.cookies.get("token")?.value;
  const role = request.cookies.get("role")?.value;
  const pathname = request.nextUrl.pathname;

  // لو مفيش توكن وعايز يدخل صفحات محمية
  if (!token && (pathname.startsWith("/students") || pathname.startsWith("/teacher"))) {
    return NextResponse.redirect(new URL("/login", request.url));
  }

  // لو فيه توكن
  if (token) {
    // لو بيحاول يدخل login/register يرجعه حسب الـ role
    if (pathname === "/" || pathname.startsWith("/login") || pathname.startsWith("/register")) {
      if (role === "admin") {
        return NextResponse.redirect(new URL("/teacher", request.url));
      }
      if (role === "user") {
        return NextResponse.redirect(new URL("/students", request.url));
      }
    }

    // حماية المسارات الخاصة بكل دور
    if (role === "admin" && pathname.startsWith("/students")) {
      return NextResponse.redirect(new URL("/teacher", request.url));
    }

    if (role === "user" && pathname.startsWith("/teacher")) {
      return NextResponse.redirect(new URL("/students", request.url));
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/", "/students/:path*", "/login", "/register", "/teacher/:path*"],
};
