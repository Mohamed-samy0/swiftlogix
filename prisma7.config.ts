// Prisma CLI config (migrate, studio, generate). Docs: https://pris.ly/prisma-config
// The CLI uses DIRECT_URL (Neon direct connection) so migrations bypass the pooler.
// The app itself connects at runtime with DATABASE_URL (Neon pooled) through @prisma/adapter-neon.
import "dotenv/config";
import { defineConfig, env } from "prisma/config";

export default defineConfig({
  schema: "prisma/schema.prisma",
  migrations: {
    path: "prisma/migrations",
    seed: "tsx prisma/seed.ts",
  },
  datasource: {
    url: env("DIRECT_URL"),
  },
});
