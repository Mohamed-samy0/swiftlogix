import { Prisma } from "@/generated/prisma/client";
import type { ShipmentStatus } from "@/lib/constants";
import { ConflictError, NotFoundError, ValidationError } from "@/lib/errors";
import { sumDecimals, toMoney } from "@/lib/money";
import { prisma } from "@/lib/prisma";
import type {
  ShipmentInput,
  ShipmentUpdateInput,
} from "@/lib/schemas/shipment";
import {
  getPaymentStatus,
  parseTrackingNumber,
  toTrackingNumber,
} from "@/lib/shipment";
import { canTransition } from "@/lib/shipment-status";
import "server-only";

type ShipmentFilters = {
  search: string;
  status?: ShipmentStatus;
  areaId?: number;
  from?: Date;
  before?: Date;
};

async function checkCustomer(customerId: number) {
  const customer = await prisma.customer.findUnique({
    where: { id: customerId },
  });

  if (!customer) {
    throw new ValidationError(
      { customerId: ["Choose a customer"] },
      "Invalid request body",
    );
  }
}

async function checkArea(areaId: number) {
  const area = await prisma.area.findUnique({
    where: { id: areaId },
  });

  if (!area || !area.isActive) {
    throw new ValidationError(
      { areaId: ["Choose an active area"] },
      "Invalid request body",
    );
  }
}

export async function createShipment(data: ShipmentInput) {
  await checkCustomer(data.customerId);
  await checkArea(data.areaId);

  return prisma.shipment.create({
    data: {
      ...data,
      statusHistory: { create: { status: "PENDING" } },
    },
  });
}

export async function listShipments(
  skip: number,
  take: number,
  filters: ShipmentFilters,
) {
  const where: Prisma.ShipmentWhereInput = {
    status: filters.status,
    areaId: filters.areaId,
    createdAt: { gte: filters.from, lt: filters.before },
    OR: [
      { customer: { name: { contains: filters.search, mode: "insensitive" } } },
      { number: parseTrackingNumber(filters.search) },
    ],
  };

  const [shipments, total] = await Promise.all([
    prisma.shipment.findMany({
      where,
      skip,
      take,
      orderBy: [{ createdAt: "desc" }, { id: "desc" }],
      include: {
        customer: { select: { name: true, phone: true } },
        area: { select: { name: true } },
        payments: { select: { amount: true } },
      },
    }),
    prisma.shipment.count({ where }),
  ]);

  const items = shipments.map((shipment) => {
    const paid = sumDecimals(
      shipment.payments.map((payment) => payment.amount),
    );
    return {
      id: shipment.id,
      trackingNumber: toTrackingNumber(shipment.number),
      customerName: shipment.customer.name,
      customerPhone: shipment.customer.phone,
      areaName: shipment.area.name,
      status: shipment.status,
      price: toMoney(shipment.price),
      paymentStatus: getPaymentStatus(shipment.price, paid),
      createdAt: shipment.createdAt,
    };
  });

  return { items, total };
}

export async function getShipment(id: number) {
  const shipment = await prisma.shipment.findUnique({
    where: { id },
    include: {
      customer: {
        select: { id: true, name: true, phone: true, address: true },
      },
      area: { select: { name: true } },
      statusHistory: { orderBy: { changedAt: "asc" } },
      payments: { orderBy: { paidAt: "asc" } },
    },
  });

  if (!shipment) throw new NotFoundError("Shipment");

  const paid = sumDecimals(shipment.payments.map((payment) => payment.amount));

  return {
    id: shipment.id,
    trackingNumber: toTrackingNumber(shipment.number),
    status: shipment.status,
    description: shipment.description,
    weightKg: shipment.weightKg.toFixed(2),
    createdAt: shipment.createdAt,
    customer: shipment.customer,
    areaId: shipment.areaId,
    areaName: shipment.area.name,
    statusHistory: shipment.statusHistory,
    price: toMoney(shipment.price),
    paid: toMoney(paid),
    remaining: toMoney(shipment.price.minus(paid)),
    paymentStatus: getPaymentStatus(shipment.price, paid),
    payments: shipment.payments.map((payment) => ({
      ...payment,
      amount: toMoney(payment.amount),
    })),
  };
}

export async function changeShipmentStatus(
  id: number,
  status: ShipmentStatus,
  reason?: string,
) {
  const shipment = await prisma.shipment.findUnique({ where: { id } });
  if (!shipment) throw new NotFoundError("Shipment");

  if (!canTransition(shipment.status, status)) {
    throw new ConflictError(
      status === "CANCELLED"
        ? "Only pending or picked-up shipments can be cancelled"
        : "This status change is not allowed",
    );
  }
  try {
    await prisma.shipment.update({
      where: { id, status: shipment.status },
      data: {
        status,
        statusHistory: { create: { status, reason } },
      },
    });
  } catch (error) {
    if (
      error instanceof Prisma.PrismaClientKnownRequestError &&
      error.code === "P2025"
    ) {
      throw new ConflictError(
        "This shipment changed. Reload to see its current status.",
      );
    }
    throw error;
  }
}

export async function deleteShipment(id: number) {
  const shipment = await prisma.shipment.findUnique({
    where: { id },
    include: { _count: { select: { payments: true } } },
  });

  if (!shipment) throw new NotFoundError("Shipment");

  if (shipment.status !== "PENDING") {
    throw new ConflictError("Only pending shipments can be deleted");
  }

  if (shipment._count.payments > 0) {
    throw new ConflictError("Shipment has payments");
  }

  try {
    await prisma.shipment.delete({ where: { id, status: "PENDING" } });
  } catch (error) {
    if (
      error instanceof Prisma.PrismaClientKnownRequestError &&
      error.code === "P2025"
    ) {
      throw new ConflictError(
        "This shipment changed. Reload to see its current status.",
      );
    }
    throw error;
  }
}

export async function updateShipment(id: number, data: ShipmentUpdateInput) {
  const shipment = await prisma.shipment.findUnique({
    where: { id },
  });

  if (!shipment) throw new NotFoundError("Shipment");

  if (shipment.status !== "PENDING") {
    throw new ConflictError("Only pending shipments can be edited");
  }

  if (data.customerId) await checkCustomer(data.customerId);

  if (data.areaId && data.areaId !== shipment.areaId) {
    await checkArea(data.areaId);
  }

  try {
    await prisma.$transaction(async (tx) => {
      await tx.$queryRaw`SELECT 1 FROM "Shipment" WHERE id = ${id} FOR UPDATE`;

      const payments = await tx.payment.findMany({ where: { shipmentId: id } });
      const paid = sumDecimals(payments.map((payment) => payment.amount));

      if (data.price !== undefined && paid.greaterThan(data.price)) {
        throw new ValidationError(
          { price: ["Price can't be less than the amount already paid"] },
          "Invalid request body",
        );
      }

      await tx.shipment.update({
        where: { id, status: "PENDING" },
        data,
      });
    });
  } catch (error) {
    if (
      error instanceof Prisma.PrismaClientKnownRequestError &&
      error.code === "P2025"
    ) {
      throw new ConflictError(
        "This shipment changed. Reload to see its current status.",
      );
    }
    throw error;
  }
}
