import { handle, parseBody } from "@/lib/http";
import { loginSchema } from "@/lib/schemas/auth";

export const POST = handle(async (req) => {
  const { email, password } = await parseBody(req, loginSchema);

  return Response.json({ email, passwordLength: password.length });
});
