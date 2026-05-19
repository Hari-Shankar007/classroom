import { prisma } from "@/lib/prisma";
import type { attendanceSchema } from "@/server/validators/attendance";
import type { z } from "zod";

export async function attendanceDashboard() {
  const records = await prisma.attendance.groupBy({
    by: ["status"],
    _count: { status: true }
  });
  return records.map((record) => ({ status: record.status, count: record._count.status }));
}

export async function markAttendance(input: z.infer<typeof attendanceSchema>, markedById?: string) {
  return prisma.$transaction(
    input.records.map((record) =>
      prisma.attendance.upsert({
        where: { sessionId_studentId: { sessionId: input.sessionId, studentId: record.studentId } },
        create: { ...record, sessionId: input.sessionId, markedById },
        update: { status: record.status, remarks: record.remarks, markedById }
      })
    )
  );
}
