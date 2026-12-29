import { requireUser } from "@/lib/auth";
import { handle } from "@/lib/http";
import { getSummary } from "@/services/reports.service";

export const GET = handle(async () => {
  await requireUser();
  const summary = await getSummary();
  return Response.json(summary);
});
