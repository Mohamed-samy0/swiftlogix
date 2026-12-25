import { requireUser } from "@/lib/auth";
import { handle, parseId } from "@/lib/http";
import { deleteShipment, getShipment } from "@/services/shipments.service";

export const GET = handle(async (request, context) => {
  await requireUser();
  const { id } = await context.params;
  const shipment = await getShipment(parseId(id));
  return Response.json({ shipment });
});

export const DELETE = handle(async (request, context) => {
  await requireUser();
  const { id } = await context.params;
  await deleteShipment(parseId(id));
  return new Response(null, { status: 204 });
});
