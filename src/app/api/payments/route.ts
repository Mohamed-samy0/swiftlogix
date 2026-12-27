import { requireUser } from "@/lib/auth";
import { PAYMENT_METHODS } from "@/lib/constants";
import { getPagination, handle, parseDate } from "@/lib/http";
import { listPayments } from "@/services/payments.service";

export const GET = handle(async (request) => {
  await requireUser();

  const { searchParams } = new URL(request.url);

  const method = PAYMENT_METHODS.find(
    (value) => value === searchParams.get("method"),
  );

  const from = parseDate(searchParams.get("from"));
  const before = parseDate(searchParams.get("before"));

  const { page, pageSize, skip, take } = getPagination(request);

  const { items, total, totalAmount } = await listPayments(skip, take, {
    method,
    from,
    before,
  });
  return Response.json({ items, total, totalAmount, page, pageSize });
});
