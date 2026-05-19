import { z } from "zod";

export const feeSchema = z.object({
  studentId: z.string(),
  month: z.coerce.number().int().min(1).max(12),
  year: z.coerce.number().int().min(2020),
  amountDue: z.coerce.number().positive(),
  amountPaid: z.coerce.number().min(0).default(0),
  status: z.enum(["PAID", "PARTIAL", "PENDING"]),
  dueAt: z.coerce.date()
});

export const paymentSchema = z.object({
  feeRecordId: z.string(),
  amount: z.coerce.number().positive(),
  method: z.string().min(2),
  reference: z.string().optional()
});
