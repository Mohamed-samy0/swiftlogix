import { requireUser } from "@/lib/auth";
import { getPagination, handle, parseId } from "@/lib/http";
import { listCustomers } from "@/services/customers.service";

export const GET = handle(async (request) => {
  await requireUser();

  const { searchParams } = new URL(request.url);
  const search = searchParams.get("search")?.trim() ?? "";
  const areaIdParam = searchParams.get("areaId");
  const areaId = areaIdParam ? parseId(areaIdParam) : undefined;

  const { page, pageSize, skip, take } = getPagination(request);
  const { items, total } = await listCustomers(skip, take, search, areaId);

  return Response.json({ items, total, page, pageSize });
});
