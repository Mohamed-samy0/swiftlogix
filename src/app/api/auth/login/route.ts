import { createToken, setSessionCookie } from "@/lib/auth";
import { handle, parseBody } from "@/lib/http";
import { loginSchema } from "@/lib/schemas/auth";
import { login } from "@/services/auth.service";

export const POST = handle(async (request) => {
  const { email, password } = await parseBody(request, loginSchema);

  const forwardedFor = request.headers.get("x-forwarded-for");
  const ip = forwardedFor?.split(",")[0].trim() || "unknown";

  const user = await login({ email, password }, ip);

  const token = await createToken(user.id);
  await setSessionCookie(token);

  return Response.json({ user });
});
