import "server-only";
import { prisma } from "@/lib/prisma";

export async function listCustomers(skip: number, take: number) {
  const [customers, total] = await Promise.all([
    prisma.customer.findMany({
      skip: skip,
      take: take,
      orderBy: [{ createdAt: "desc" }, { id: "desc" }],
      include: {
        area: { select: { name: true } },
        _count: { select: { shipments: true } },
      },
    }),
    prisma.customer.count(),
  ]);

  return {
    items: customers.map((customer) => ({
      id: customer.id,
      name: customer.name,
      phone: customer.phone,
      email: customer.email,
      address: customer.address,
      areaId: customer.areaId,
      areaName: customer.area.name,
      shipmentCount: customer._count.shipments,
      createdAt: customer.createdAt,
    })),
    total: total,
  };
}
