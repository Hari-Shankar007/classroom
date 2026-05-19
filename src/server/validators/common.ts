import { z } from "zod";

export const idSchema = z.object({ id: z.string().min(1) });

export const listQuerySchema = z.object({
  search: z.string().optional(),
  status: z.string().optional(),
  page: z.coerce.number().int().positive().default(1),
  pageSize: z.coerce.number().int().positive().max(100).default(20)
});
