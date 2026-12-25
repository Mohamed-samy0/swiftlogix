import { Prisma } from "@/generated/prisma/client";
import type { PaymentStatus } from "./constants";

export function getPaymentStatus(
  price: Prisma.Decimal,
  paid: Prisma.Decimal,
): PaymentStatus {
  if (paid.greaterThanOrEqualTo(price)) return "PAID";
  if (paid.isZero()) return "UNPAID";
  return "PARTIAL";
}

export function toTrackingNumber(number: number): string {
  const str = number.toString();
  return `SL-${str.padStart(6, "0")}`;
}

export function parseTrackingNumber(text: string): number | undefined {
  const match = text.trim().match(/^(?:SL-)?(\d{1,9})$/i);
  return match ? Number(match[1]) : undefined;
}
