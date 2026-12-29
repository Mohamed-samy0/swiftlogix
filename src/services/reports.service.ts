import { Prisma } from "@/generated/prisma/client";
import { toMoney } from "@/lib/money";
import { prisma } from "@/lib/prisma";
import "server-only";

export async function getSummary(from?: Date, before?: Date) {
  const period = { gte: from, lt: before };
  const totalShipments = await prisma.shipment.count({
    where: { createdAt: period },
  });

  const deliveredShipments = await prisma.shipment.count({
    where: { status: "DELIVERED", createdAt: period },
  });

  const deliveredRate =
    totalShipments > 0
      ? Math.round((deliveredShipments / totalShipments) * 100)
      : 0;

  const payments = await prisma.payment.aggregate({
    where: { paidAt: period },
    _sum: {
      amount: true,
    },
  });
  const revenue = payments._sum.amount ? toMoney(payments._sum.amount) : "0.00";

  const activePrices = await prisma.shipment.aggregate({
    where: { status: { not: "CANCELLED" }, createdAt: period },
    _sum: { price: true },
  });

  const activePayments = await prisma.payment.aggregate({
    where: { shipment: { status: { not: "CANCELLED" }, createdAt: period } },
    _sum: { amount: true },
  });

  const outstanding = toMoney(
    new Prisma.Decimal(activePrices._sum.price ?? 0).minus(
      activePayments._sum.amount ?? 0,
    ),
  );

  return {
    totalShipments,
    deliveredShipments,
    deliveredRate,
    revenue,
    outstanding,
  };
}
