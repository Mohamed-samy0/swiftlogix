import { expect, test } from "vitest";
import { Prisma } from "@/generated/prisma/client";
import { getPaymentStatus, parseTrackingNumber } from "@/lib/shipment";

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

test("reads the number from a tracking number", () => {
  expect(parseTrackingNumber("SL-000133")).toBe(133);
});

test("accepts the number alone", () => {
  expect(parseTrackingNumber("133")).toBe(133);
});

test("a name is not a tracking number", () => {
  expect(parseTrackingNumber("omar")).toBe(undefined);
});
