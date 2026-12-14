// prisma/seed.ts
import "dotenv/config";
import bcrypt from "bcryptjs";
import { PrismaNeon } from "@prisma/adapter-neon";
import { PrismaClient } from "../src/generated/prisma/client";
import {
  SEED_AREAS,
  SEED_CUSTOMERS,
  SEED_USER,
  SHIPMENT_DESCRIPTIONS,
  SHIPMENTS_COUNT,
} from "./seed-data";

// ---------- Types ----------
const FLOW = ["PENDING", "PICKED_UP", "IN_TRANSIT", "DELIVERED"] as const;
type FlowStatus = (typeof FLOW)[number];
type Status = FlowStatus | "CANCELLED";
type Method = "CASH" | "CARD" | "TRANSFER";

type HistoryEntry = { status: Status; changedAt: Date; reason?: string };
type PaymentEntry = { amount: string; method: Method; paidAt: Date };
type Area = Awaited<ReturnType<typeof seedAreas>>[number];
type Customer = Awaited<ReturnType<typeof seedCustomers>>[number];

// ---------- Client ----------
function createPrismaClient() {
  const connectionString = process.env.DATABASE_URL;
  if (!connectionString) {
    throw new Error("DATABASE_URL is missing in .env");
  }
  return new PrismaClient({ adapter: new PrismaNeon({ connectionString }) });
}

const prisma = createPrismaClient();

// ---------- Date helpers ----------
const HOUR = 60 * 60 * 1000;
const DAY = 24 * HOUR;

const daysAgo = (days: number) => new Date(Date.now() - days * DAY);
const addHours = (date: Date, hours: number) =>
  new Date(date.getTime() + hours * HOUR);

// ---------- Seed steps ----------
async function clearDatabase() {
  // Children first, because parents use onDelete: Restrict
  await prisma.payment.deleteMany();
  await prisma.statusHistory.deleteMany();
  await prisma.shipment.deleteMany();
  await prisma.customer.deleteMany();
  await prisma.area.deleteMany();
  await prisma.user.deleteMany();
}

async function seedUser() {
  const passwordHash = await bcrypt.hash(SEED_USER.password, 10);
  return prisma.user.create({
    data: { name: SEED_USER.name, email: SEED_USER.email, passwordHash },
  });
}

async function seedAreas() {
  return Promise.all(SEED_AREAS.map((data) => prisma.area.create({ data })));
}

async function seedCustomers(areas: Area[]) {
  const activeAreas = areas.filter((area) => area.isActive);

  return Promise.all(
    SEED_CUSTOMERS.map((customer, i) =>
      prisma.customer.create({
        data: {
          ...customer,
          address: `Street ${i + 3}, Building ${i * 2 + 4}, Apt ${(i % 9) + 1}`,
          areaId: activeAreas[i % activeAreas.length].id,
        },
      }),
    ),
  );
}

async function seedShipments(areas: Area[], customers: Customer[]) {
  for (let i = 0; i < SHIPMENTS_COUNT; i++) {
    const customer = customers[i % customers.length];
    const area = areas.find((a) => a.id === customer.areaId)!;
    const status = pickStatus(i);
    const price = Number(area.deliveryFee) + 50 + (i % 4) * 10;
    const createdAt = daysAgo(SHIPMENTS_COUNT - 1 - i);
    const history = buildHistory(status, createdAt);
    const lastChange = history[history.length - 1].changedAt;

    await prisma.shipment.create({
      data: {
        customerId: customer.id,
        areaId: area.id,
        description: SHIPMENT_DESCRIPTIONS[i % SHIPMENT_DESCRIPTIONS.length],
        weightKg: (1 + ((i * 7) % 90) / 10).toFixed(2),
        price: price.toFixed(2),
        status,
        createdAt,
        statusHistory: { create: history },
        payments: { create: buildPayments(i, status, price, lastChange) },
      },
    });
  }
}

// ---------- Shipment rules ----------
/** Older shipments are delivered, newer ones are still on the way. */
function pickStatus(index: number): Status {
  if (index === 5 || index === 12) return "CANCELLED";
  if (index < 17) return "DELIVERED";
  if (index < 22) return "IN_TRANSIT";
  if (index < 26) return "PICKED_UP";
  return "PENDING";
}

/** One history row for every step the shipment reached, 6 hours apart. */
function buildHistory(status: Status, createdAt: Date): HistoryEntry[] {
  if (status === "CANCELLED") {
    return [
      { status: "PENDING", changedAt: createdAt },
      {
        status: "CANCELLED",
        changedAt: addHours(createdAt, 5),
        reason: "Customer refused the parcel",
      },
    ];
  }

  const steps = FLOW.slice(0, FLOW.indexOf(status) + 1);
  return steps.map((step, k) => ({
    status: step,
    changedAt: addHours(createdAt, k * 6),
  }));
}

/** Delivered: mostly paid in full. Some delivered and in transit: half paid. */
function buildPayments(
  index: number,
  status: Status,
  price: number,
  paidAt: Date,
): PaymentEntry[] {
  const isFullyPaid = status === "DELIVERED" && index % 5 !== 0;
  const isHalfPaid =
    (status === "DELIVERED" && index % 5 === 0) ||
    (status === "IN_TRANSIT" && index % 2 === 0);

  if (isFullyPaid)
    return [{ amount: price.toFixed(2), method: "CASH", paidAt }];
  if (isHalfPaid)
    return [{ amount: (price / 2).toFixed(2), method: "TRANSFER", paidAt }];
  return [];
}

// ---------- Main ----------
async function main() {
  await clearDatabase();
  await seedUser();
  const areas = await seedAreas();
  const customers = await seedCustomers(areas);
  await seedShipments(areas, customers);

  console.log(
    `Seed done: 1 user, ${areas.length} areas, ${customers.length} customers, ${SHIPMENTS_COUNT} shipments`,
  );
}

main()
  .catch((error) => {
    console.error(error);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());
