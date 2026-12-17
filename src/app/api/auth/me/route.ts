import { getCurrentUser } from "@/lib/auth";
import { UnauthorizedError } from "@/lib/errors";
import { handle } from "@/lib/http";

export const GET = handle(async () => {
  const user = await getCurrentUser();
  if (!user) {
    throw new UnauthorizedError();
  }
  return Response.json({ user });
});
