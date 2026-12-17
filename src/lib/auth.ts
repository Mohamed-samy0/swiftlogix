import "server-only";
import { SignJWT } from "jose";
import { cookies } from "next/headers";

const SESSION_COOKIE = "session";
const ONE_DAY_IN_SECONDS = 60 * 60 * 24;

const jwtSecret = process.env.JWT_SECRET;
if (!jwtSecret) throw new Error("JWT_SECRET environment variable is not set");
const secretKey = new TextEncoder().encode(jwtSecret);

export async function createToken(userId: number): Promise<string> {
  return new SignJWT({ sub: userId.toString() })
    .setProtectedHeader({
      alg: "HS256",
      typ: "JWT",
    })
    .setIssuedAt()
    .setExpirationTime("1d")
    .sign(secretKey);
}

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
