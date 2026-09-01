import type { NextRequest } from "next/server";
import { NextResponse } from "next/server";

import { SESSION_COOKIE } from "@/lib/constants";
import { db } from "@/lib/db";
import { verifySessionToken } from "@/lib/session";

const adminRoles = new Set(["ADMIN", "SUPER_ADMIN", "CONTENT_EDITOR", "MODERATOR"]);

const studentRoutes = [
  "/dashboard",
  "/question-bank",
  "/pdfs",
  "/dagilim",
  "/question-mode",
  "/daily-question",
  "/flashcards",
  "/leaderboard",
  "/progress",
  "/wrong-questions",
  "/favorites",
  "/profile",
  "/settings",
  "/net-calculator",
  "/mock-exams",
  "/onboarding",
];

const legacyAuthRoutes = ["/login", "/register"];

function isAllowedPath(pathname: string) {
  return pathname.startsWith("/") && !pathname.startsWith("//");
}

function mapAdminPath(pathname: string) {
  if (pathname === "/admin") return "/yonetim";
  if (pathname.startsWith("/admin/")) return pathname.replace("/admin", "/yonetim");
  return pathname;
}

export async function proxy(request: NextRequest) {
  const pathname = request.nextUrl.pathname;
  const search = request.nextUrl.search;
  const token = request.cookies.get(SESSION_COOKIE)?.value;

  let session: Awaited<ReturnType<typeof verifySessionToken>> | null = null;
  if (token) {
    try {
      session = await verifySessionToken(token);
    } catch {
      session = null;
    }
  }

  const isStudentRoute = studentRoutes.some((route) => pathname.startsWith(route));
  const isLegacyAuthRoute = legacyAuthRoutes.some((route) => pathname.startsWith(route));
  const isAdminLoginRoute = pathname.startsWith("/yonetim-giris");
  const isLegacyAdminRoute = pathname === "/admin" || pathname.startsWith("/admin/");
  const isAdminRoute = pathname === "/yonetim" || pathname.startsWith("/yonetim/") || isLegacyAdminRoute;
  const nextPath = `${pathname}${search}`;

  if (isLegacyAuthRoute) {
    return NextResponse.redirect(new URL("/", request.url));
  }

  if (isStudentRoute && !session) {
    const url = new URL("/oturum/misafir", request.url);
    url.searchParams.set("next", nextPath);
    return NextResponse.redirect(url);
  }

  if (isStudentRoute && session) {
    const user = await db.user.findUnique({
      where: { id: session.userId },
      select: { id: true, isActive: true, isBanned: true },
    });

    if (!user || !user.isActive || user.isBanned) {
      const url = new URL("/oturum/misafir", request.url);
      url.searchParams.set("next", nextPath);
      const response = NextResponse.redirect(url);
      response.cookies.delete(SESSION_COOKIE);
      return response;
    }
  }

  if (isAdminLoginRoute && session && adminRoles.has(session.role)) {
    return NextResponse.redirect(new URL("/yonetim", request.url));
  }

  if (isAdminRoute && !session) {
    const url = new URL("/yonetim-giris", request.url);
    url.searchParams.set("next", isAllowedPath(mapAdminPath(nextPath)) ? mapAdminPath(nextPath) : "/yonetim");
    return NextResponse.redirect(url);
  }

  if (isAdminRoute && session && !adminRoles.has(session.role)) {
    const url = new URL("/yonetim-giris", request.url);
    url.searchParams.set("next", isAllowedPath(mapAdminPath(nextPath)) ? mapAdminPath(nextPath) : "/yonetim");
    return NextResponse.redirect(url);
  }

  if (isLegacyAdminRoute) {
    const target = new URL(mapAdminPath(pathname), request.url);
    target.search = search;
    return NextResponse.redirect(target);
  }

  if (pathname === "/yonetim" || pathname.startsWith("/yonetim/")) {
    const rewriteUrl = request.nextUrl.clone();
    rewriteUrl.pathname = pathname.replace("/yonetim", "/admin");
    return NextResponse.rewrite(rewriteUrl);
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico).*)"],
};
