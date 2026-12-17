import { handle, parseBody } from "@/lib/http";
import { loginSchema } from "@/lib/schemas/auth";
import { login } from "@/services/auth.service";

export const POST = handle(async (req) => {
  const { email, password } = await parseBody(req, loginSchema);

  const user = await login({ email, password });

  return Response.json(user);
});
