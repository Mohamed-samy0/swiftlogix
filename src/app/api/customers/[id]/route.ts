import { requireUser } from "@/lib/auth";
import { handle, parseBody, parseId } from "@/lib/http";
import { customerUpdateSchema } from "@/lib/schemas/customer";
import { updateCustomer } from "@/services/customers.service";

export const PATCH = handle(async (request, context) => {
  await requireUser();
  const { id } = await context.params;
  const data = await parseBody(request, customerUpdateSchema);
  const customer = await updateCustomer(parseId(id), data);
  return Response.json({ customer });
});
