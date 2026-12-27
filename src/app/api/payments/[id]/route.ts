import { requireUser } from "@/lib/auth";
import { handle, parseId } from "@/lib/http";
import { deletePayment } from "@/services/payments.service";

export const DELETE = handle(async (request, context) => {
  await requireUser();
  const { id } = await context.params;
  await deletePayment(parseId(id));
  return new Response(null, { status: 204 });
});
