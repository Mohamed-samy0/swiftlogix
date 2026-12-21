import { toMoney } from "@/lib/money";
import { prisma } from "@/lib/prisma";
import "server-only";

export async function listAreas(search = "") {
  const areas = await prisma.area.findMany({
    where: { name: { contains: search, mode: "insensitive" } },
    orderBy: { name: "asc" },
    include: { _count: { select: { customers: true } } },
  });

  return areas.map((area) => ({
    id: area.id,
    name: area.name,
    city: area.city,
    deliveryFee: toMoney(area.deliveryFee),
    isActive: area.isActive,
    customerCount: area._count.customers,
  }));
}
