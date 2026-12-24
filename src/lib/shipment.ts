import { Prisma } from "@/generated/prisma/client";
import type { PaymentStatus } from "./constants";

export function getPaymentStatus(
  price: Prisma.Decimal,
  paid: Prisma.Decimal,
): PaymentStatus {
  if (paid.isZero()) return "UNPAID";
  if (paid.lessThan(price)) return "PARTIAL";
  return "PAID";
}

export function toTrackingNumber(number: number): string {
  const str = number.toString();
  return `SL-${str.padStart(6, "0")}`;
}
