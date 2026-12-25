import { ValidationError } from "@/lib/errors";
import { prisma } from "@/lib/prisma";
import type { ShipmentInput } from "@/lib/schemas/shipment";
import "server-only";

export async function createShipment(data: ShipmentInput) {
  const customer = await prisma.customer.findUnique({
    where: { id: data.customerId },
  });

  if (!customer) {
    throw new ValidationError(
      { customerId: ["Choose a customer"] },
      "Invalid request body",
    );
  }

  const area = await prisma.area.findUnique({
    where: { id: data.areaId },
  });

  if (!area || !area.isActive) {
    throw new ValidationError(
      { areaId: ["This area is not active. Choose another one."] },
      "Invalid request body",
    );
  }

  return prisma.shipment.create({
    data: {
      ...data,
      statusHistory: { create: { status: "PENDING" } },
    },
  });
}
