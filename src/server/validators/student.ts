import { z } from "zod";

export const studentCreateSchema = z.object({
  name: z.string().min(2),
  email: z.string().email(),
  password: z.string().min(8),
  age: z.coerce.number().int().positive().optional(),
  rating: z.coerce.number().int().min(100).default(800),
  school: z.string().optional(),
  phone: z.string().optional(),
  parentName: z.string().optional(),
  parentPhone: z.string().optional(),
  notes: z.string().optional(),
  batchId: z.string().optional()
});

export const studentUpdateSchema = studentCreateSchema
  .omit({ password: true })
  .partial()
  .extend({ archived: z.boolean().optional() });
