import { PrismaClient } from "@prisma/client";

declare global {
  var prisma: PrismaClient | undefined;
}

const prisma = global.prisma || new PrismaClient();

if (process.env.NODE_ENV === "development") global.prisma = prisma;

export default prisma;




export const createPrisma = ({ url }) => {
  const opts = {
    datasources: {
      db: {
        url,
      },
    },
  }
  const prisma = new PrismaClient(opts)
  return prisma
}