// koneksi Prisma ke Prisma Postgres. hanya boleh dipakai di server.
import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient } from "@/generated/prisma/client";

function createClient(): PrismaClient {
  // Be tolerant of .env files whose POOLED/DIRECT variables were reversed.
  const databaseUrl = process.env.DATABASE_URL ?? "";
  const directUrl = process.env.DIRECT_URL ?? "";
  const pooledUrl = [databaseUrl, directUrl].find((value) => {
    try {
      return new URL(value).hostname.startsWith("pooled.");
    } catch {
      return false;
    }
  });
  if (!pooledUrl) throw new Error("DATABASE_URL atau DIRECT_URL harus berisi connection string pooled Prisma Postgres.");

  const url = new URL(pooledUrl);
  // jaga-jaga: parameter pgbouncer (dari connection string lama) tidak dikenal driver pg
  url.searchParams.delete("pgbouncer");
  return new PrismaClient({ adapter: new PrismaPg({ connectionString: url.toString() }) });
}

// disimpan di globalThis supaya hot reload di mode dev tidak membuka koneksi baru terus-menerus
const globalForPrisma = globalThis as unknown as { prisma?: PrismaClient };

export const prisma = globalForPrisma.prisma ?? createClient();

if (process.env.NODE_ENV !== "production") globalForPrisma.prisma = prisma;
