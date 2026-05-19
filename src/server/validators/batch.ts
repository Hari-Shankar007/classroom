import { z } from "zod";

export const batchSchema = z.object({
  name: z.string().min(2),
  description: z.string().optional(),
  level: z.enum(["BEGINNER", "INTERMEDIATE", "ADVANCED"]),
  schedule: z.string().min(2),
  maxStudents: z.coerce.number().int().positive().max(200).default(20),
  coachIds: z.array(z.string()).default([])
});
