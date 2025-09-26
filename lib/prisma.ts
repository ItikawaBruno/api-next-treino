// lib/db.ts
import { PrismaClient } from "../app/generated/prisma"; // caminho para onde o Prisma Client foi gerado

// Para evitar múltiplas instâncias no development
const globalForPrisma = global as unknown as { prisma?: PrismaClient };

export const prisma =
  globalForPrisma.prisma ||
  new PrismaClient({
    log: ["query"], // opcional: mostra queries no terminal
  });

if (process.env.NODE_ENV !== "production") globalForPrisma.prisma = prisma;
