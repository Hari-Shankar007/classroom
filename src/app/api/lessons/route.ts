import { HttpError, created, handleError, ok, requireRole } from "@/server/http";
import { prisma } from "@/lib/prisma";
import { createLesson, listLessons } from "@/server/services/lessons";
import { lessonSchema } from "@/server/validators/lesson";

export async function GET() {
  try {
    await requireRole(["SUPER_ADMIN", "COACH", "STUDENT"]);
    return ok(await listLessons());
  } catch (error) {
    return handleError(error);
  }
}

export async function POST(request: Request) {
  try {
    const session = await requireRole(["SUPER_ADMIN", "COACH"]);
    const coach = await prisma.coachProfile.findUnique({ where: { userId: session.user.id } });
    if (!coach) throw new HttpError(403, "Coach profile required");
    return created(await createLesson(lessonSchema.parse(await request.json()), coach.id));
  } catch (error) {
    return handleError(error);
  }
}
