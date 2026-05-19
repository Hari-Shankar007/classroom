import { prisma } from "@/lib/prisma";
import type { reportSchema } from "@/server/validators/report";
import type { z } from "zod";

export async function listReports(studentIds?: string[]) {
  return prisma.studentReport.findMany({
    where: studentIds ? { studentId: { in: studentIds } } : undefined,
    orderBy: [{ year: "desc" }, { month: "desc" }],
    include: { student: { include: { user: true } }, coach: { include: { user: true } } }
  });
}

export async function upsertReport(input: z.infer<typeof reportSchema>) {
  return prisma.studentReport.upsert({
    where: { studentId_month_year: { studentId: input.studentId, month: input.month, year: input.year } },
    create: input,
    update: input
  });
}
