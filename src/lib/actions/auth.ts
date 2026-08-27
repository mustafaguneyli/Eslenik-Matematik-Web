"use server";

import { compare, hash } from "bcryptjs";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { ExamType, UserRole } from "@prisma/client";
import { z } from "zod";

import { clearSession, createSession, isAdminRole, requireUser } from "@/lib/auth";
import { db } from "@/lib/db";
import { assertRateLimit } from "@/lib/rate-limit";
import { toSlug } from "@/lib/utils";

const registerSchema = z.object({
  email: z.email(),
  username: z.string().min(3).max(24),
  password: z.string().min(6),
  examType: z.enum(["LGS", "TYT", "AYT"]),
});

const loginSchema = z.object({
  email: z.email(),
  password: z.string().min(6),
});

function getSafeAdminRedirectPath(value: FormDataEntryValue | null) {
  const path = String(value ?? "");
  if (path.startsWith("/yonetim") && !path.startsWith("//")) {
    return path;
  }

  return "/yonetim";
}

export async function registerAction(formData: FormData) {
  const parsed = registerSchema.parse({
    email: String(formData.get("email") ?? ""),
    username: String(formData.get("username") ?? ""),
    password: String(formData.get("password") ?? ""),
    examType: String(formData.get("examType") ?? ""),
  });

  assertRateLimit(`register:${parsed.email}`, 5, 60_000);

  const existing = await db.user.findFirst({
    where: {
      OR: [{ email: parsed.email }, { profile: { is: { username: parsed.username } } }],
    },
  });

  if (existing) {
    throw new Error("Bu e-posta veya rumuz zaten kullanılıyor.");
  }

  const user = await db.user.create({
    data: {
      email: parsed.email,
      passwordHash: await hash(parsed.password, 10),
      role: UserRole.STUDENT,
      profile: {
        create: {
          username: toSlug(parsed.username) || parsed.username,
          displayName: parsed.username,
          examType: parsed.examType as ExamType,
        },
      },
    },
  });

  await createSession(user.id, user.role);
  revalidatePath("/");
  redirect("/dashboard");
}

export async function loginAction(formData: FormData) {
  const parsed = loginSchema.parse({
    email: String(formData.get("email") ?? ""),
    password: String(formData.get("password") ?? ""),
  });

  assertRateLimit(`login:${parsed.email}`, 10, 60_000);

  const user = await db.user.findUnique({
    where: { email: parsed.email },
  });

  if (!user || user.isGuest || !isAdminRole(user.role) || !(await compare(parsed.password, user.passwordHash))) {
    throw new Error("Yönetici bilgileri hatalı.");
  }

  await createSession(user.id, user.role);
  redirect(getSafeAdminRedirectPath(formData.get("next")));
}

export async function adminLoginAction(formData: FormData) {
  return loginAction(formData);
}

export async function logoutAction() {
  await clearSession();
  redirect("/");
}

export async function updateExamPreferenceAction(formData: FormData) {
  const user = await requireUser();
  const examType = String(formData.get("examType") ?? "") as ExamType;

  await db.profile.update({
    where: { userId: user.id },
    data: { examType },
  });

  revalidatePath("/dashboard");
  revalidatePath("/onboarding");
}
