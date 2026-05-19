import { z } from "zod";

export const attendanceSchema = z.object({
  sessionId: z.string(),
  records: z.array(
    z.object({
      studentId: z.string(),
      status: z.enum(["PRESENT", "ABSENT", "LATE"]),
      remarks: z.string().optional()
    })
  )
});
