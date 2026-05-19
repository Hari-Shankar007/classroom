import { prisma } from "@/lib/prisma";
import { HttpError } from "@/server/http";
import type { lessonSchema } from "@/server/validators/lesson";
import type { z } from "zod";

export async function listLessons() {
  return prisma.lesson.findMany({
    orderBy: { createdAt: "desc" },
    include: { batch: true, coach: { include: { user: true } }, attachments: true }
  });
}

export async function getLesson(id: string) {
  const lesson = await prisma.lesson.findUnique({
    where: { id },
    include: { batch: true, coach: { include: { user: true } }, attachments: true }
  });
  if (!lesson) throw new HttpError(404, "Lesson not found");
  return lesson;
}

export async function createLesson(input: z.infer<typeof lessonSchema>, coachId: string) {
  return prisma.lesson.create({
    data: {
      ...input,
      coachId,
      publishedAt: input.published ? new Date() : null
    }
  });
}
