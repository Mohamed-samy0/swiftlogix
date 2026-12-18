import { jwtVerify, SignJWT } from "jose";

export const SESSION_COOKIE = "session";

const jwtSecret = process.env.JWT_SECRET;
if (!jwtSecret) throw new Error("JWT_SECRET environment variable is not set");
const secretKey = new TextEncoder().encode(jwtSecret);

export async function createToken(userId: number): Promise<string> {
  return new SignJWT({ sub: userId.toString() })
    .setProtectedHeader({ alg: "HS256", typ: "JWT" })
    .setIssuedAt()
    .setExpirationTime("1d")
    .sign(secretKey);
}

export async function verifyToken(token: string): Promise<number | null> {
  try {
    const { payload } = await jwtVerify(token, secretKey);
    if (!payload.sub || typeof payload.sub !== "string") {
      return null;
    }
    const userId = Number(payload.sub);
    if (!Number.isInteger(userId) || userId < 1) {
      return null;
    }
    return userId;
  } catch {
    return null;
  }
}
