import { requireUser } from "@/lib/auth";
import { SHIPMENT_STATUSES } from "@/lib/constants";
import {
  getPagination,
  handle,
  parseBody,
  parseDate,
  parseId,
} from "@/lib/http";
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
  const { searchParams } = new URL(request.url);
  const status = SHIPMENT_STATUSES.find(
    (value) => value === searchParams.get("status"),
  );
  const areaIdParam = searchParams.get("areaId");
  const areaId = areaIdParam ? parseId(areaIdParam) : undefined;

  const search = searchParams.get("search")?.trim() || "";
  const from = parseDate(searchParams.get("from"));
  const before = parseDate(searchParams.get("before"));

  const { page, pageSize, skip, take } = getPagination(request);
  const { items, total } = await listShipments(skip, take, {
    search,
    status,
    areaId,
    from,
    before,
  });
  return Response.json({ items, total, page, pageSize });
});
