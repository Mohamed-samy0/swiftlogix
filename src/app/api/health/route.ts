import { prisma } from "@/lib/prisma";
import { handle } from "@/lib/http";

export const GET = handle(async () => {
  await prisma.$queryRaw`SELECT 1`;
  return Response.json({ status: "ok", database: "connected" });
});
