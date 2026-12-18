import "server-only";
import { cookies } from "next/headers";
import { prisma } from "./prisma";
import { UnauthorizedError } from "./errors";
import { SESSION_COOKIE, verifyToken } from "./session";
import type { SessionUser } from "@/types/auth";

export { createToken, SESSION_COOKIE } from "./session";

const ONE_DAY_IN_SECONDS = 60 * 60 * 24;

export async function setSessionCookie(token: string) {
  const cookieStore = await cookies();

  cookieStore.set(SESSION_COOKIE, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: ONE_DAY_IN_SECONDS,
  });
}

export async function getCurrentUser(): Promise<SessionUser | null> {
  const cookiesStore = await cookies();
  const token = cookiesStore.get(SESSION_COOKIE)?.value;
  if (!token) return null;

  const userId = await verifyToken(token);
  if (!userId) return null;

  return prisma.user.findUnique({
    where: { id: userId },
    select: { id: true, email: true, name: true },
  });
}

export async function requireUser(): Promise<SessionUser> {
  const user = await getCurrentUser();

  if (!user) {
    throw new UnauthorizedError("You need to log in");
  }
  return user;
}

export async function clearSessionCookie() {
  const cookieStore = await cookies();
  cookieStore.delete(SESSION_COOKIE);
}
