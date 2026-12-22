import { Prisma } from "@/generated/prisma/client";
import { ConflictError, NotFoundError } from "@/lib/errors";
import { toMoney } from "@/lib/money";
import { prisma } from "@/lib/prisma";
import { AreaInput, AreaUpdateInput } from "@/lib/schemas/area";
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

export async function updateArea(id: number, data: AreaUpdateInput) {
  if (data.name) {
    const existing = await prisma.area.findFirst({
      where: {
        name: { equals: data.name, mode: "insensitive" },
        id: { not: id },
      },
    });
    if (existing) throw new ConflictError("Area already exists");
  }

  try {
    const area = await prisma.area.update({ where: { id }, data });
    return { ...area, deliveryFee: toMoney(area.deliveryFee) };
  } catch (error) {
    if (error instanceof Prisma.PrismaClientKnownRequestError) {
      if (error.code === "P2002")
        throw new ConflictError("Area already exists");
      if (error.code === "P2025") throw new NotFoundError("Area not found");
    }
    throw error;
  }
}

export async function deleteArea(id: number) {
  const area = await prisma.area.findUnique({
    where: { id },
    include: { _count: { select: { customers: true, shipments: true } } },
  });

  if (!area) throw new NotFoundError("Area not found");
  if (area._count.customers > 0) throw new ConflictError("Area has customers");
  if (area._count.shipments > 0) throw new ConflictError("Area has shipments");

  await prisma.area.delete({ where: { id } });
}