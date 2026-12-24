import { Prisma } from "@/generated/prisma/client";

export function toMoney(prismaDecimal: Prisma.Decimal): string {
  return prismaDecimal.toFixed(2);
}

export function sumDecimals(amounts: Prisma.Decimal[]): Prisma.Decimal {
  return amounts.reduce(
    (acc, amount) => acc.add(amount),
    new Prisma.Decimal(0),
  );
}

export function sumMoney(amounts: Prisma.Decimal[]): string {
  return toMoney(sumDecimals(amounts));
}
