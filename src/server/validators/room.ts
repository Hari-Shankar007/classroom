import { z } from "zod";

export const roomSchema = z.object({
  batchId: z.string(),
  title: z.string().min(3),
  startsAt: z.coerce.date().optional()
});
