import { Prisma } from "@/generated/prisma/client";
import { ConflictError } from "@/lib/errors";
import { toMoney } from "@/lib/money";
import { prisma } from "@/lib/prisma";
import { AreaInput } from "@/lib/schemas/area";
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

export async function createArea(data: AreaInput) {
  const existing = await prisma.area.findFirst({
    where: { name: { equals: data.name, mode: "insensitive" } }, // 1
  });
  if (existing) {
    throw new ConflictError("Area already exists");
  }
  try {
    const area = await prisma.area.create({
      data: {
        name: data.name,
        city: data.city,
        deliveryFee: data.deliveryFee,
        isActive: data.isActive,
      },
    });
    return { ...area, deliveryFee: toMoney(area.deliveryFee) };
  } catch (error) {
    if (
      error instanceof Prisma.PrismaClientKnownRequestError &&
      error.code === "P2002"
    ) {
      throw new ConflictError("Area already exists");
    }
    throw error;
  }
}
