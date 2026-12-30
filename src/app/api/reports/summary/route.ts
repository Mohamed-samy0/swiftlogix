import { requireUser } from "@/lib/auth";
import { ValidationError } from "@/lib/errors";
import { handle, parseDate } from "@/lib/http";
import { getSummary } from "@/services/reports.service";

export const GET = handle(async (request) => {
  await requireUser();

  const { searchParams } = new URL(request.url);

  const from = parseDate(searchParams.get("from"));
  const before = parseDate(searchParams.get("before"));

  if (from && before && from >= before) {
    const message = "Start date must be before the end date";
    throw new ValidationError({ from: [message] }, message);
  }

  const summary = await getSummary(from, before);
  return Response.json(summary);
});
