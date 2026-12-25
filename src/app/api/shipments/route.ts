import { requireUser } from "@/lib/auth";
import { getPagination, handle, parseBody } from "@/lib/http";
import { shipmentSchema } from "@/lib/schemas/shipment";
import { createShipment, listShipments } from "@/services/shipments.service";

export const POST = handle(async (request) => {
  await requireUser();
  const data = await parseBody(request, shipmentSchema);
  const shipment = await createShipment(data);
  return Response.json({ shipment }, { status: 201 });
});

export const GET = handle(async (request) => {
  await requireUser();
  const { page, pageSize, skip, take } = getPagination(request);
  const { items, total } = await listShipments(skip, take);
  return Response.json({ items, total, page, pageSize });
});
