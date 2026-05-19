import { randomBytes } from "crypto";
import { prisma } from "@/lib/prisma";
import { HttpError } from "@/server/http";
import type { batchSchema } from "@/server/validators/batch";
import type { z } from "zod";

function code() {
  return randomBytes(3).toString("hex").toUpperCase();
}

export async function listBatches() {
  return prisma.batch.findMany({
    orderBy: { createdAt: "desc" },
    include: {
      coaches: { include: { coach: { include: { user: true } } } },
      memberships: true,
      sessions: { orderBy: { startsAt: "asc" }, take: 1 }
    }
  });
}

export async function getBatch(id: string) {
  const batch = await prisma.batch.findUnique({
    where: { id },
    include: {
      coaches: { include: { coach: { include: { user: true } } } },
      memberships: { include: { student: { include: { user: true } } } },
      lessons: { orderBy: { createdAt: "desc" }, take: 8 },
      homework: { orderBy: { dueAt: "asc" }, take: 8 },
      sessions: { orderBy: { startsAt: "desc" }, take: 8 },
      rooms: { orderBy: { createdAt: "desc" }, take: 3 }
    }
  });
  if (!batch) throw new HttpError(404, "Batch not found");
  return batch;
}

export async function createBatch(input: z.infer<typeof batchSchema>) {
  return prisma.batch.create({
    data: {
      name: input.name,
      description: input.description,
      level: input.level,
      schedule: input.schedule,
      maxStudents: input.maxStudents,
      code: code(),
      coaches: {
        create: input.coachIds.map((coachId) => ({ coachId }))
      }
    }
  });
}
