import { requireUser } from "@/lib/auth";
import { handle, parseBody } from "@/lib/http";
import { shipmentSchema } from "@/lib/schemas/shipment";
import { createShipment } from "@/services/shipments.service";

export const POST = handle(async (request) => {
  await requireUser();
  const data = await parseBody(request, shipmentSchema);
  const shipment = await createShipment(data);
  return Response.json({ shipment }, { status: 201 });
});
