import "server-only";
import { Prisma } from "@/generated/prisma/client";
import { prisma } from "@/lib/prisma";
import { sumDecimals, sumMoney, toMoney } from "@/lib/money";
import type {
  CustomerInput,
  CustomerUpdateInput,
} from "@/lib/schemas/customer";
import { ConflictError, NotFoundError, ValidationError } from "@/lib/errors";
import { getPaymentStatus, toTrackingNumber } from "@/lib/shipment";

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
        shipments: { select: { payments: { select: { amount: true } } } },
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
      totalPaid: sumMoney(
        customer.shipments.flatMap((shipment) =>
          shipment.payments.map((payment) => payment.amount),
        ),
      ),
      createdAt: customer.createdAt,
    })),
    total,
  };
}

export async function createCustomer(data: CustomerInput) {
  const area = await prisma.area.findUnique({
    where: { id: data.areaId },
  });

  if (!area || !area.isActive) {
    throw new ValidationError(
      { areaId: ["This area is not active. Choose another one."] },
      "Invalid request body",
    );
  }

  const existing = await prisma.customer.findUnique({
    where: { phone: data.phone },
  });

  if (existing) {
    const message = `${existing.name} already uses this number`;
    throw new ConflictError(message, { phone: [message] });
  }

  try {
    return await prisma.customer.create({
      data: {
        name: data.name,
        phone: data.phone,
        email: data.email ?? null,
        address: data.address,
        areaId: data.areaId,
      },
    });
  } catch (error) {
    if (
      error instanceof Prisma.PrismaClientKnownRequestError &&
      error.code === "P2002"
    ) {
      const message = "This number is already used";
      throw new ConflictError(message, { phone: [message] });
    }
    throw error;
  }
}

export async function updateCustomer(id: number, data: CustomerUpdateInput) {
  const customer = await prisma.customer.findUnique({ where: { id } });
  if (!customer) throw new NotFoundError("Customer");
  if (data.phone) {
    const existing = await prisma.customer.findFirst({
      where: {
        phone: data.phone,
        id: { not: id },
      },
    });
    if (existing) {
      const message = `${existing.name} already uses this number`;
      throw new ConflictError(message, { phone: [message] });
    }
  }

  if (data.areaId && data.areaId !== customer.areaId) {
    const area = await prisma.area.findUnique({
      where: { id: data.areaId },
    });

    if (!area || !area.isActive) {
      throw new ValidationError(
        { areaId: ["This area is not active. Choose another one."] },
        "Invalid request body",
      );
    }
  }

  try {
    return await prisma.customer.update({
      where: { id },
      data,
    });
  } catch (error) {
    if (
      error instanceof Prisma.PrismaClientKnownRequestError &&
      error.code === "P2002"
    ) {
      const message = "This number is already used";
      throw new ConflictError(message, { phone: [message] });
    }
    throw error;
  }
}

export async function deleteCustomer(id: number) {
  const customer = await prisma.customer.findUnique({
    where: { id },
    include: { _count: { select: { shipments: true } } },
  });

  if (!customer) throw new NotFoundError("Customer");
  if (customer._count.shipments > 0) {
    throw new ConflictError("Customer has shipments");
  }

  await prisma.customer.delete({ where: { id } });
}

export async function getCustomer(id: number) {
  const customer = await prisma.customer.findUnique({
    where: { id },
    include: {
      area: { select: { name: true } },
      shipments: {
        orderBy: { createdAt: "desc" },
        include: { payments: { select: { amount: true } } },
      },
    },
  });
  if (!customer) throw new NotFoundError("Customer");

  const shipments = customer.shipments.map((shipment) => {
    const paid = sumDecimals(
      shipment.payments.map((payment) => payment.amount),
    );
    return {
      id: shipment.id,
      trackingNumber: toTrackingNumber(shipment.number),
      description: shipment.description,
      status: shipment.status,
      createdAt: shipment.createdAt,
      price: toMoney(shipment.price),
      paymentStatus: getPaymentStatus(shipment.price, paid),
      paid: toMoney(paid),
    };
  });

  const activeShipments = customer.shipments.filter(
    (shipment) => shipment.status !== "CANCELLED",
  );

  const paid = sumDecimals(
    activeShipments.flatMap((shipment) =>
      shipment.payments.map((payment) => payment.amount),
    ),
  );

  const totalPrice = sumDecimals(
    activeShipments.map((shipment) => shipment.price),
  );

  const stillOwed = totalPrice.minus(paid);
  const totalPaid = sumMoney(
    customer.shipments.flatMap((shipment) =>
      shipment.payments.map((payment) => payment.amount),
    ),
  );

  return {
    ...customer,
    areaName: customer.area.name,
    shipmentCount: customer.shipments.length,
    shipments,
    totalPaid,
    stillOwed: toMoney(stillOwed),
  };
}
