import "server-only";
import { ConflictError, NotFoundError, ValidationError } from "@/lib/errors";
import { prisma } from "@/lib/prisma";
import type { PaymentInput } from "@/lib/schemas/payment";
import { sumDecimals, toMoney } from "@/lib/money";

export async function addPayment(shipmentId: number, data: PaymentInput) {
  await prisma.$transaction(async (tx) => {
    await tx.$queryRaw`SELECT 1 FROM "Shipment" WHERE id = ${shipmentId} FOR UPDATE`;
    const shipment = await tx.shipment.findUnique({
      where: { id: shipmentId },
      include: { payments: { select: { amount: true } } },
    });

    if (!shipment) {
      throw new NotFoundError("Shipment");
    }

    if (shipment.status === "CANCELLED") {
      throw new ConflictError("Cancelled shipments can't take payments");
    }

    const paid = sumDecimals(
      shipment.payments.map((payment) => payment.amount),
    );
    const remaining = shipment.price.minus(paid);

    if (remaining.lessThan(data.amount)) {
      throw new ValidationError({
        amount: [`Only ${toMoney(remaining)} EGP remaining`],
      });
    }

    await tx.payment.create({ data: { ...data, shipmentId } });
  });
}
