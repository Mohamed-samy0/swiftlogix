import { requireUser } from "@/lib/auth";
import { getPagination, handle } from "@/lib/http";
import { listPayments } from "@/services/payments.service";

export const GET = handle(async (request) => {
  await requireUser();
  const { page, pageSize, skip, take } = getPagination(request);

  const { items, total } = await listPayments(skip, take);
  return Response.json({ items, total, page, pageSize });
});
