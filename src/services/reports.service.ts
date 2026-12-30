import { Prisma } from "@/generated/prisma/client";
import { SHIPMENT_STATUSES } from "@/lib/constants";
import { toMoney } from "@/lib/money";
import { prisma } from "@/lib/prisma";
import "server-only";

export async function getSummary(from?: Date, before?: Date) {
  const period = { gte: from, lt: before };

  const [
    totalShipments,
    deliveredShipments,
    payments,
    activePrices,
    activePayments,
    statusGroups,
    areaGroups,
    dailyRevenue,
  ] = await Promise.all([
    prisma.shipment.count({ where: { createdAt: period } }),
    prisma.shipment.count({
      where: { status: "DELIVERED", createdAt: period },
    }),
    prisma.payment.aggregate({
      where: { paidAt: period },
      _sum: { amount: true },
    }),
    prisma.shipment.aggregate({
      where: { status: { not: "CANCELLED" }, createdAt: period },
      _sum: { price: true },
    }),
    prisma.payment.aggregate({
      where: { shipment: { status: { not: "CANCELLED" }, createdAt: period } },
      _sum: { amount: true },
    }),
    prisma.shipment.groupBy({
      by: ["status"],
      where: { createdAt: period },
      _count: true,
    }),
    prisma.shipment.groupBy({
      by: ["areaId"],
      where: { createdAt: period },
      _count: true,
      orderBy: [{ _count: { areaId: "desc" } }, { areaId: "asc" }],
      take: 5,
    }),
    prisma.$queryRaw<{ day: string; total: Prisma.Decimal }[]>`
      SELECT
        to_char("paidAt" AT TIME ZONE 'UTC' AT TIME ZONE 'Africa/Cairo', 'YYYY-MM-DD') AS day,
        SUM("amount") AS total
      FROM "Payment"
      WHERE "paidAt" >= ${from ?? new Date(0)}
        AND "paidAt" < ${before ?? new Date()}
      GROUP BY day
      ORDER BY day
    `,
  ]);

  const deliveredRate =
    totalShipments > 0
      ? Math.round((deliveredShipments / totalShipments) * 100)
      : 0;

  const revenue = payments._sum.amount ? toMoney(payments._sum.amount) : "0.00";

  const outstanding = toMoney(
    new Prisma.Decimal(activePrices._sum.price ?? 0).minus(
      activePayments._sum.amount ?? 0,
    ),
  );

  const statusCounts = SHIPMENT_STATUSES.map((status) => {
    const group = statusGroups.find((item) => item.status === status);
    return { status, count: group ? group._count : 0 };
  });

  const topAreas = await Promise.all(
    areaGroups.map(async (group) => {
      const [area, areaPayments] = await Promise.all([
        prisma.area.findUniqueOrThrow({ where: { id: group.areaId } }),
        prisma.payment.aggregate({
          where: { paidAt: period, shipment: { areaId: group.areaId } },
          _sum: { amount: true },
        }),
      ]);

      return {
        id: area.id,
        name: area.name,
        shipmentCount: group._count,
        revenue: areaPayments._sum.amount
          ? toMoney(areaPayments._sum.amount)
          : "0.00",
      };
    }),
  );

  return {
    totalShipments,
    deliveredShipments,
    deliveredRate,
    revenue,
    outstanding,
    statusCounts,
    topAreas,
    dailyRevenue,
  };
}
