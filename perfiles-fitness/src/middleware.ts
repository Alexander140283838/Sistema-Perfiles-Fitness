// src/middleware.ts
import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

export function middleware(req: NextRequest) {
  const usuario = req.cookies.get("usuario")?.value;
  const rol = req.cookies.get("rol")?.value; // 👈 CLAVE
  const path = req.nextUrl.pathname;

  const isAuthRoute =
    path.startsWith("/inicio") ||
    path.startsWith("/buscar") ||
    path.startsWith("/mibiblioteca") ||
    path.startsWith("/crearlista") ||
    path.startsWith("/canciones") ||
    path.startsWith("/perfil") ||
    path.startsWith("/admin");

  // 🔒 No logueado → login
  if (!usuario && isAuthRoute) {
    return NextResponse.redirect(new URL("/login", req.url));
  }

  // 🔐 Admin ONLY
  if (path.startsWith("/admin")) {
    if (rol !== "admin") {
      return NextResponse.redirect(new URL("/inicio", req.url));
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    "/inicio/:path*",
    "/buscar/:path*",
    "/mibiblioteca/:path*",
    "/crearlista/:path*",
    "/canciones/:path*",
    "/perfil/:path*",
    "/admin/:path*",
  ],
};
