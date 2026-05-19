import { randomBytes } from "crypto";
import { prisma } from "@/lib/prisma";
import type { roomSchema } from "@/server/validators/room";
import type { z } from "zod";

export function inviteCode() {
  return randomBytes(4).toString("hex").toUpperCase();
}

export async function listRooms() {
  return prisma.classroomRoom.findMany({
    orderBy: { createdAt: "desc" },
    include: { batch: true, messages: { take: 5, orderBy: { createdAt: "desc" } } }
  });
}

export async function createRoom(input: z.infer<typeof roomSchema>) {
  return prisma.classroomRoom.create({
    data: {
      batchId: input.batchId,
      title: input.title,
      startsAt: input.startsAt,
      code: inviteCode()
    }
  });
}
