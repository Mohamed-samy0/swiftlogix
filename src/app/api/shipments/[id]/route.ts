import { requireUser } from "@/lib/auth";
import { handle, parseBody, parseId } from "@/lib/http";
import { shipmentUpdateSchema } from "@/lib/schemas/shipment";
import {
  deleteShipment,
  getShipment,
  updateShipment,
} from "@/services/shipments.service";

export const GET = handle(async (request, context) => {
  await requireUser();
  const { id } = await context.params;
  const shipment = await getShipment(parseId(id));
  return Response.json({ shipment });
});

export const PATCH = handle(async (request, context) => {
  await requireUser();
  const { id } = await context.params;
  const shipmentId = parseId(id);
  const data = await parseBody(request, shipmentUpdateSchema);
  await updateShipment(shipmentId, data);
  const shipment = await getShipment(shipmentId);
  return Response.json({ shipment });
});

export const DELETE = handle(async (request, context) => {
  await requireUser();
  const { id } = await context.params;
  await deleteShipment(parseId(id));
  return new Response(null, { status: 204 });
});
