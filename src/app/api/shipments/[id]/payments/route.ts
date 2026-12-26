import { requireUser } from "@/lib/auth";
import { handle, parseBody, parseId } from "@/lib/http";
import { paymentSchema } from "@/lib/schemas/payment";
import { addPayment } from "@/services/payments.service";
import { getShipment } from "@/services/shipments.service";

export const POST = handle(async (request, context) => {
  await requireUser();
  const { id } = await context.params;
  const shipmentId = parseId(id);
  const data = await parseBody(request, paymentSchema);

  await addPayment(shipmentId, data);

  const shipment = await getShipment(shipmentId);
  return Response.json({ shipment }, { status: 201 });
});
