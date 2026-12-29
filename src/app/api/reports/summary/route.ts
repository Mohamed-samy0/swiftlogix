import { requireUser } from "@/lib/auth";
import { handle, parseDate } from "@/lib/http";
import { getSummary } from "@/services/reports.service";

export const GET = handle(async (request) => {
  await requireUser();

  const { searchParams } = new URL(request.url);

  const from = parseDate(searchParams.get("from"));
  const before = parseDate(searchParams.get("before"));

  const summary = await getSummary(from, before);
  return Response.json(summary);
});
