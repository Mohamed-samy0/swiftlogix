import "server-only";
import { ConflictError, NotFoundError } from "@/lib/errors";
import { prisma } from "@/lib/prisma";
import type { PaymentInput } from "@/lib/schemas/payment";
import { sumDecimals, toMoney } from "@/lib/money";
import { toTrackingNumber } from "@/lib/shipment";
import { PaymentMethod } from "@/lib/constants";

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
      const message = `Only ${toMoney(remaining)} EGP remaining`;
      throw new ConflictError(message, { amount: [message] });
    }

    await tx.payment.create({ data: { ...data, shipmentId } });
  });
}

type PaymentFilters = {
  method?: PaymentMethod;
  from?: Date;
  before?: Date;
};

export async function listPayments(
  skip: number,
  take: number,
  filters: PaymentFilters,
) {
  const where = {
    method: filters.method,
    paidAt: { gte: filters.from, lt: filters.before },
  };

  const [payments, total, sum] = await Promise.all([
    prisma.payment.findMany({
      where,
      skip,
      take,
      orderBy: [{ paidAt: "desc" }, { id: "desc" }],
      include: {
        shipment: {
          select: { number: true, customer: { select: { name: true } } },
        },
      },
    }),
    prisma.payment.count({ where }),
    prisma.payment.aggregate({
      where,
      _sum: { amount: true },
    }),
  ]);
  const items = payments.map((payment) => ({
    id: payment.id,
    shipmentId: payment.shipmentId,
    trackingNumber: toTrackingNumber(payment.shipment.number),
    customerName: payment.shipment.customer.name,
    method: payment.method,
    amount: toMoney(payment.amount),
    paidAt: payment.paidAt,
  }));

  const totalAmount = sum._sum.amount ? toMoney(sum._sum.amount) : "0.00";

  return { items, total, totalAmount };
}

export async function deletePayment(id: number) {
  const { count } = await prisma.payment.deleteMany({ where: { id } });

  if (count === 0) {
    throw new NotFoundError("Payment");
  }
}
