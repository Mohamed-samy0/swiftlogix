import { createToken, setSessionCookie } from "@/lib/auth";
import { handle, parseBody } from "@/lib/http";
import { loginSchema } from "@/lib/schemas/auth";
import { login } from "@/services/auth.service";

export const POST = handle(async (request) => {
  const { email, password } = await parseBody(request, loginSchema);

  const user = await login({ email, password });

  const token = await createToken(user.id);
  await setSessionCookie(token);

  return Response.json({ user });
});
