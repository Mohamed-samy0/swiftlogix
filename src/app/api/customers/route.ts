import { requireUser } from "@/lib/auth";
import { getPagination, handle } from "@/lib/http";
import { listCustomers } from "@/services/customers.service";

export const GET = handle(async (request) => {
  await requireUser();

  const { page, pageSize, skip, take } = getPagination(request);
  const { items, total } = await listCustomers(skip, take);

  return Response.json({ items, total, page, pageSize });
});
