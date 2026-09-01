import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import type { UserRole } from "@prisma/client";

import { SESSION_COOKIE } from "@/lib/constants";
import { db } from "@/lib/db";
import { signSessionToken, verifySessionToken } from "@/lib/session";

export const ADMIN_ROLES: UserRole[] = ["ADMIN", "SUPER_ADMIN", "CONTENT_EDITOR", "MODERATOR"];

export function isAdminRole(role: UserRole) {
  return ADMIN_ROLES.includes(role);
}

export function getSessionCookieOptions() {
  return {
    httpOnly: true,
    sameSite: "lax" as const,
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 60 * 60 * 24 * 14,
  };
}

export async function createSession(userId: string, role: UserRole) {
  const token = await signSessionToken({ userId, role });
  const cookieStore = await cookies();
  cookieStore.set(SESSION_COOKIE, token, getSessionCookieOptions());
}

export async function clearSession() {
  const cookieStore = await cookies();
  cookieStore.delete(SESSION_COOKIE);
}

export async function getSessionPayload() {
  const cookieStore = await cookies();
  const token = cookieStore.get(SESSION_COOKIE)?.value;

  if (!token) return null;

  try {
    return await verifySessionToken(token);
  } catch {
    return null;
  }
}

export async function getCurrentUser() {
  const payload = await getSessionPayload();
  if (!payload) return null;

  return db.user.findUnique({
    where: { id: payload.userId },
    include: {
      profile: true,
      notifications: {
        take: 5,
        orderBy: { createdAt: "desc" },
      },
    },
  });
}

export async function requireUser() {
  const payload = await getSessionPayload();
  const user = await getCurrentUser();

  if (!user || !user.isActive || user.isBanned) {
    if (payload) {
      await clearSession();
    }
    redirect("/oturum/misafir?next=/dashboard");
  }

  return user;
}

export async function requireAdmin() {
  const user = await requireUser();
  if (!isAdminRole(user.role)) {
    redirect("/yonetim-giris?next=/yonetim");
  }
  return user;
}
