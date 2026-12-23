import { requireUser } from "@/lib/auth";
import { handle, parseBody, parseId } from "@/lib/http";
import { customerUpdateSchema } from "@/lib/schemas/customer";
import {
  deleteCustomer,
  getCustomer,
  updateCustomer,
} from "@/services/customers.service";

export const GET = handle(async (request, context) => {
  await requireUser();
  const { id } = await context.params;
  const customer = await getCustomer(parseId(id));
  return Response.json({ customer });
});

export const PATCH = handle(async (request, context) => {
  await requireUser();
  const { id } = await context.params;
  const data = await parseBody(request, customerUpdateSchema);
  const customer = await updateCustomer(parseId(id), data);
  return Response.json({ customer });
});

export const DELETE = handle(async (request, context) => {
  await requireUser();
  const { id } = await context.params;
  await deleteCustomer(parseId(id));
  return new Response(null, { status: 204 });
});
