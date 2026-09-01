import { randomUUID } from "node:crypto";

import { hash } from "bcryptjs";
import { ExamType, UserRole } from "@prisma/client";
import type { NextRequest } from "next/server";
import { NextResponse } from "next/server";

import { getSessionCookieOptions } from "@/lib/auth";
import { SESSION_COOKIE } from "@/lib/constants";
import { db } from "@/lib/db";
import { signSessionToken, verifySessionToken } from "@/lib/session";

const FALLBACK_PATH = "/dashboard";

function getSafeNextPath(value: string | null) {
  if (!value || !value.startsWith("/") || value.startsWith("//")) {
    return FALLBACK_PATH;
  }

  return value;
}

export async function GET(request: NextRequest) {
  const nextPath = getSafeNextPath(request.nextUrl.searchParams.get("next"));
  const existingToken = request.cookies.get(SESSION_COOKIE)?.value;

  if (existingToken) {
    try {
      const payload = await verifySessionToken(existingToken);
      const existingUser = await db.user.findUnique({
        where: { id: payload.userId },
        select: { id: true, isActive: true, isBanned: true },
      });

      if (existingUser?.isActive && !existingUser.isBanned) {
        return NextResponse.redirect(new URL(nextPath, request.url));
      }
    } catch {
      // Ignore invalid cookies and issue a fresh guest session.
    }
  }

  const guestSeed = randomUUID().replace(/-/g, "").slice(0, 12);
  const user = await db.user.create({
    data: {
      email: `guest-${guestSeed}@guest.mathflow.local`,
      passwordHash: await hash(randomUUID(), 10),
      role: UserRole.STUDENT,
      isGuest: true,
      profile: {
        create: {
          username: `misafir-${guestSeed.slice(0, 6)}`,
          displayName: "Misafir Öğrenci",
          examType: ExamType.TYT,
        },
      },
    },
  });

  const response = NextResponse.redirect(new URL(nextPath, request.url));
  response.cookies.delete(SESSION_COOKIE);
  response.cookies.set(
    SESSION_COOKIE,
    await signSessionToken({ userId: user.id, role: user.role }),
    getSessionCookieOptions(),
  );

  return response;
}
