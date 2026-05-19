import bcrypt from "bcryptjs";
import { prisma } from "@/lib/prisma";
import { studentCode } from "@/lib/utils";
import { HttpError } from "@/server/http";
import type { studentCreateSchema, studentUpdateSchema } from "@/server/validators/student";
import type { z } from "zod";

export async function listStudents(query: { search?: string; skip: number; take: number }) {
  const where = query.search
    ? {
        OR: [
          { user: { name: { contains: query.search, mode: "insensitive" as const } } },
          { studentCode: { contains: query.search, mode: "insensitive" as const } },
          { school: { contains: query.search, mode: "insensitive" as const } }
        ]
      }
    : {};

  const [items, total] = await prisma.$transaction([
    prisma.studentProfile.findMany({
      where,
      skip: query.skip,
      take: query.take,
      orderBy: { createdAt: "desc" },
      include: { user: true, memberships: { include: { batch: true } } }
    }),
    prisma.studentProfile.count({ where })
  ]);

  return { items, total };
}

export async function getStudent(id: string) {
  const student = await prisma.studentProfile.findUnique({
    where: { id },
    include: {
      user: true,
      memberships: { include: { batch: true } },
      attendance: { include: { session: true }, orderBy: { createdAt: "desc" }, take: 20 },
      reports: { orderBy: [{ year: "desc" }, { month: "desc" }] },
      feeRecords: { orderBy: [{ year: "desc" }, { month: "desc" }] },
      games: { orderBy: { playedAt: "desc" }, take: 10 }
    }
  });
  if (!student) throw new HttpError(404, "Student not found");
  return student;
}

export async function createStudent(input: z.infer<typeof studentCreateSchema>) {
  const count = await prisma.studentProfile.count();
  const passwordHash = await bcrypt.hash(input.password, 12);

  return prisma.$transaction(async (tx) => {
    const user = await tx.user.create({
      data: {
        name: input.name,
        email: input.email,
        passwordHash,
        role: "STUDENT",
        phone: input.phone
      }
    });

    const student = await tx.studentProfile.create({
      data: {
        userId: user.id,
        studentCode: studentCode(count + 1),
        age: input.age,
        rating: input.rating,
        school: input.school,
        phone: input.phone,
        parentName: input.parentName,
        parentPhone: input.parentPhone,
        notes: input.notes
      }
    });

    if (input.batchId) {
      await tx.batchMembership.create({ data: { batchId: input.batchId, studentId: student.id } });
    }

    return student;
  });
}

export async function updateStudent(id: string, input: z.infer<typeof studentUpdateSchema>) {
  await getStudent(id);
  return prisma.studentProfile.update({
    where: { id },
    data: {
      age: input.age,
      rating: input.rating,
      school: input.school,
      phone: input.phone,
      parentName: input.parentName,
      parentPhone: input.parentPhone,
      notes: input.notes,
      archivedAt: input.archived === true ? new Date() : input.archived === false ? null : undefined,
      user: {
        update: {
          name: input.name,
          email: input.email,
          phone: input.phone
        }
      }
    },
    include: { user: true }
  });
}
