import { PrismaClient } from "@prisma/client";
const prisma = new PrismaClient();

export const getAllJobs = async () => {
  return await prisma.job.findMany();
};
