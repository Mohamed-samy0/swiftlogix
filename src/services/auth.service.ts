import { UnauthorizedError } from "@/lib/errors";
import { prisma } from "@/lib/prisma";
import type { LoginInput } from "@/lib/schemas/auth";
import bcrypt from "bcryptjs";

const INVALID_CREDENTIALS = "Invalid email or password";

export async function login({ email, password }: LoginInput) {
  const user = await prisma.user.findUnique({ where: { email } });

  if (!user) throw new UnauthorizedError(INVALID_CREDENTIALS);

  const isValid = await bcrypt.compare(password, user.passwordHash);
  if (!isValid) throw new UnauthorizedError(INVALID_CREDENTIALS);

  return { id: user.id, email: user.email, name: user.name };
}
