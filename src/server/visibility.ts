import { prisma } from "@/lib/prisma";
import { HttpError, type Role } from "@/server/http";

export async function studentScope(userId: string, role: Role) {
  if (role === "SUPER_ADMIN" || role === "COACH") return undefined;

  if (role === "STUDENT") {
    const student = await prisma.studentProfile.findUnique({ where: { userId }, select: { id: true } });
    if (!student) throw new HttpError(403, "Student profile required");
    return [student.id];
  }

  const parent = await prisma.parentProfile.findUnique({
    where: { userId },
    include: { students: { select: { studentId: true } } }
  });
  if (!parent) throw new HttpError(403, "Parent profile required");
  return parent.students.map((link) => link.studentId);
}

export function assertCanReadStudent(studentId: string, allowedStudentIds?: string[]) {
  if (allowedStudentIds && !allowedStudentIds.includes(studentId)) {
    throw new HttpError(403, "You can only access assigned student records");
  }
}
