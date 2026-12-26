import "server-only";
import { NotFoundError } from "@/lib/errors";
import { prisma } from "@/lib/prisma";
import type { PaymentInput } from "@/lib/schemas/payment";

export async function addPayment(shipmentId: number, data: PaymentInput) {
  const shipment = await prisma.shipment.findUnique({
    where: { id: shipmentId },
  });

  if (!shipment) {
    throw new NotFoundError("Shipment");
  }

  await prisma.payment.create({ data: { ...data, shipmentId } });
}
