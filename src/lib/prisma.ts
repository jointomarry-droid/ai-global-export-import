import { PrismaClient } from "@prisma/client";

const globalForPrisma = globalThis as unknown as { prisma?: PrismaClient };

function createSafeProxy(): PrismaClient {
  const noop = async () => [];
  const noopUnique = async () => null;
  const noopCount = async () => ({ _count: 0 });

  return new Proxy({} as PrismaClient, {
    get(_target, prop) {
      if (prop === Symbol.toStringTag) return "PrismaClient";
      if (prop === Symbol.iterator) return undefined;
      if (typeof prop === "symbol") return undefined;

      const name = prop as string;

      if (name === "$connect" || name === "$disconnect" || name === "$on" || name === "$use") {
        return () => Promise.resolve();
      }

      if (name === "$transaction") {
        return (fns: unknown[]) => Promise.all(fns);
      }

      return new Proxy({}, {
        get(_modelTarget, method) {
          if (typeof method === "symbol") return undefined;
          const methodName = method as string;

          if (methodName === "findMany" || methodName === "findManyOrThrow") return noop;
          if (methodName === "findFirst" || methodName === "findFirstOrThrow") return noopUnique;
          if (methodName === "findUnique" || methodName === "findUniqueOrThrow") return noopUnique;
          if (methodName === "count") return async () => 0;
          if (methodName === "aggregate") return async () => ({ _sum: {}, _avg: {}, _min: {}, _max: {}, _count: {} });
          if (methodName === "groupBy") return noop;
          if (methodName === "create" || methodName === "createMany") return async (args: unknown) => args;
          if (methodName === "update" || methodName === "updateMany") return async (args: unknown) => args;
          if (methodName === "upsert") return async (args: unknown) => args;
          if (methodName === "delete" || methodName === "deleteMany") return async () => ({ count: 0 });
          if (methodName === "findFirstOrThrow") return noopUnique;

          return noop;
        },
      });
    },
  });
}

let prismaClient: PrismaClient;

if (process.env.DATABASE_URL) {
  prismaClient = globalForPrisma.prisma ?? new PrismaClient();
  if (process.env.NODE_ENV !== "production") globalForPrisma.prisma = prismaClient;
} else {
  prismaClient = createSafeProxy();
}

export const prisma = prismaClient;
