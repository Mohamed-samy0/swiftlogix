import { TooManyRequestsError, UnauthorizedError } from "@/lib/errors";
import { prisma } from "@/lib/prisma";
import type { LoginInput } from "@/lib/schemas/auth";
import bcrypt from "bcryptjs";
import { subMinutes } from "date-fns";

const INVALID_CREDENTIALS = "Invalid email or password";
const MAX_ATTEMPTS = 5;
const LOCK_MINUTES = 15;

export async function login({ email, password }: LoginInput, ip: string) {
  const attempts = await prisma.loginAttempt.count({
    where: {
      email,
      ip,
      createdAt: { gte: subMinutes(new Date(), LOCK_MINUTES) },
    },
  });

  if (attempts >= MAX_ATTEMPTS) {
    throw new TooManyRequestsError(
      `Too many attempts. Try again in ${LOCK_MINUTES} minutes.`,
    );
  }

  const user = await prisma.user.findUnique({ where: { email } });
  const isValid =
    user !== null && (await bcrypt.compare(password, user.passwordHash));

  if (!isValid) {
    await prisma.loginAttempt.create({ data: { email, ip } });
    throw new UnauthorizedError(INVALID_CREDENTIALS);
  }

  await prisma.loginAttempt.deleteMany({ where: { email, ip } });

  return { id: user.id, email: user.email, name: user.name };
}
