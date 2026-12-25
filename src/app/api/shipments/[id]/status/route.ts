import { requireUser } from "@/lib/auth";
import { handle, parseBody, parseId } from "@/lib/http";
import { shipmentStatusSchema } from "@/lib/schemas/shipment";
import {
  changeShipmentStatus,
  getShipment,
} from "@/services/shipments.service";

export const POST = handle(async (request, context) => {
  await requireUser();
  const { id } = await context.params;
  const shipmentId = parseId(id);
  const { status, reason } = await parseBody(request, shipmentStatusSchema);

  await changeShipmentStatus(shipmentId, status, reason);

  const shipment = await getShipment(shipmentId);
  return Response.json({ shipment });
});
