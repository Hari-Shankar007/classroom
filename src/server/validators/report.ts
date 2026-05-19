import { z } from "zod";

export const reportSchema = z.object({
  studentId: z.string(),
  coachId: z.string(),
  month: z.coerce.number().int().min(1).max(12),
  year: z.coerce.number().int().min(2020),
  rating: z.coerce.number().int(),
  attendancePercent: z.coerce.number().min(0).max(100),
  homeworkPercent: z.coerce.number().min(0).max(100),
  worksheetsCompleted: z.coerce.number().int().default(0),
  tournamentsPlayed: z.coerce.number().int().default(0),
  strengths: z.string().min(2),
  weakAreas: z.string().min(2),
  coachRemarks: z.string().min(2),
  parentSummary: z.string().min(2)
});
