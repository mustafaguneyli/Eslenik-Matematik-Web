import type { UserRole } from "@prisma/client";
import { SignJWT, jwtVerify } from "jose";

export type SessionPayload = {
  userId: string;
  role: UserRole;
};

const secret = new TextEncoder().encode(process.env.AUTH_SECRET ?? "mathflow-dev-secret");

export async function signSessionToken(payload: SessionPayload) {
  return new SignJWT(payload)
    .setProtectedHeader({ alg: "HS256" })
    .setIssuedAt()
    .setExpirationTime("14d")
    .sign(secret);
}

export async function verifySessionToken(token: string) {
  const { payload } = await jwtVerify(token, secret);
  return payload as unknown as SessionPayload;
}
