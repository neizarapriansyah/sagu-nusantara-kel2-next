// konfigurasi Prisma CLI (migrate, generate, seed)
import "dotenv/config";
import { defineConfig } from "prisma/config";

export default defineConfig({
  schema: "prisma/schema.prisma",
  migrations: {
    path: "prisma/migrations",
    seed: "tsx prisma/seed.ts",
  },
  datasource: {
    url: [process.env.DIRECT_URL, process.env.DATABASE_URL].find((value) => {
      if (!value) return false;
      try {
        return new URL(value).hostname === "db.prisma.io";
      } catch {
        return false;
      }
    }) ?? process.env.DIRECT_URL ?? process.env.DATABASE_URL ?? "",
  },
});
