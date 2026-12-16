// src/app/api/health/route.ts
import { AppError } from "@/lib/errors";
import { prisma } from "@/lib/prisma";

export async function GET() {
  try {
    await prisma.$queryRaw`SELECT 1`;
    return Response.json({ status: "ok", database: "connected" });
  } catch (error) {
    console.error("Health check failed:", error);
    return Response.json(
      { status: "error", database: "unreachable" },
      { status: 503 },
    );
  }
}

const e = new AppError("test", 404);
console.log(e instanceof Error, e.statusCode, e.message);
