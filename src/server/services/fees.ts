import { prisma } from "@/lib/prisma";
import type { feeSchema, paymentSchema } from "@/server/validators/fee";
import type { z } from "zod";

export async function listFees(studentIds?: string[]) {
  return prisma.feeRecord.findMany({
    where: studentIds ? { studentId: { in: studentIds } } : undefined,
    orderBy: [{ year: "desc" }, { month: "desc" }],
    include: { student: { include: { user: true } }, payments: true }
  });
}

export async function upsertFee(input: z.infer<typeof feeSchema>) {
  return prisma.feeRecord.upsert({
    where: { studentId_month_year: { studentId: input.studentId, month: input.month, year: input.year } },
    create: input,
    update: input
  });
}

export async function recordPayment(input: z.infer<typeof paymentSchema>, recordedById: string) {
  return prisma.$transaction(async (tx) => {
    const payment = await tx.payment.create({ data: { ...input, recordedById } });
    const fee = await tx.feeRecord.findUniqueOrThrow({ where: { id: input.feeRecordId } });
    const amountPaid = Number(fee.amountPaid) + input.amount;
    const status = amountPaid >= Number(fee.amountDue) ? "PAID" : "PARTIAL";
    await tx.feeRecord.update({
      where: { id: input.feeRecordId },
      data: { amountPaid, status }
    });
    return payment;
  });
}
