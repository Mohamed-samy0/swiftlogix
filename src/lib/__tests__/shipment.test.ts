import { expect, test } from "vitest";
import { Prisma } from "@/generated/prisma/client";
import { getPaymentStatus } from "@/lib/shipment";

function statusOf(price: number, paid: number) {
  return getPaymentStatus(new Prisma.Decimal(price), new Prisma.Decimal(paid));
}

test("a free shipment is paid", () => {
  expect(statusOf(0, 0)).toBe("PAID");
});

test("nothing paid yet is unpaid", () => {
  expect(statusOf(100, 0)).toBe("UNPAID");
});

test("part of the price is partial", () => {
  expect(statusOf(100, 50)).toBe("PARTIAL");
});

test("the full price is paid", () => {
  expect(statusOf(100, 100)).toBe("PAID");
});
