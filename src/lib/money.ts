import { Prisma } from "@/generated/prisma/client";

export function toMoney(prismaDecimal: Prisma.Decimal): string {
  return prismaDecimal.toFixed(2);
}
