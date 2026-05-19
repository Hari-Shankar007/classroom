import { prisma } from "@/lib/prisma";
import type { homeworkSchema, homeworkSubmissionSchema } from "@/server/validators/homework";
import type { z } from "zod";

export async function listHomework() {
  return prisma.homework.findMany({
    orderBy: { dueAt: "asc" },
    include: { batch: true, submissions: true, targets: true }
  });
}

export async function createHomework(input: z.infer<typeof homeworkSchema>, createdById: string) {
  return prisma.homework.create({
    data: {
      batchId: input.batchId,
      title: input.title,
      description: input.description,
      type: input.type,
      dueAt: input.dueAt,
      fen: input.fen,
      pgn: input.pgn,
      attachmentKey: input.attachmentKey,
      createdById,
      targets: { create: input.studentIds.map((studentId) => ({ studentId })) }
    }
  });
}

export async function submitHomework(input: z.infer<typeof homeworkSubmissionSchema>, studentId: string) {
  return prisma.homeworkSubmission.upsert({
    where: { homeworkId_studentId: { homeworkId: input.homeworkId, studentId } },
    create: { ...input, studentId },
    update: { answerText: input.answerText, fileKey: input.fileKey, submittedAt: new Date() }
  });
}
