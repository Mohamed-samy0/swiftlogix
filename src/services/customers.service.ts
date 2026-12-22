import "server-only";
import { Prisma } from "@/generated/prisma/client";
import { prisma } from "@/lib/prisma";

export async function listCustomers(
  skip: number,
  take: number,
  search = "",
  areaId?: number,
) {
  const where: Prisma.CustomerWhereInput = {
    areaId,
    OR: [
      { name: { contains: search, mode: "insensitive" } },
      { phone: { contains: search.replace(/\s/g, "") } },
      { email: { contains: search, mode: "insensitive" } },
    ],
  };

  const [customers, total] = await Promise.all([
    prisma.customer.findMany({
      where,
      skip,
      take,
      orderBy: [{ createdAt: "desc" }, { id: "desc" }],
      include: {
        area: { select: { name: true } },
        _count: { select: { shipments: true } },
      },
    }),
    prisma.customer.count({ where }),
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
    total,
  };
}
