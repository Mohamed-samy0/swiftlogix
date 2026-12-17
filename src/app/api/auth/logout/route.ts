import { clearSessionCookie } from "@/lib/auth";
import { handle } from "@/lib/http";

export const POST = handle(async () => {
  await clearSessionCookie();
  return new Response(null, { status: 204 });
});
