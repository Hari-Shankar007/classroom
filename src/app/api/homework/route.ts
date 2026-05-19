import { created, handleError, ok, requireRole } from "@/server/http";
import { createHomework, listHomework, submitHomework } from "@/server/services/homework";
import { homeworkSchema, homeworkSubmissionSchema } from "@/server/validators/homework";
import { prisma } from "@/lib/prisma";

export async function GET() {
  try {
    await requireRole(["SUPER_ADMIN", "COACH", "STUDENT", "PARENT"]);
    return ok(await listHomework());
  } catch (error) {
    return handleError(error);
  }
}

export async function POST(request: Request) {
  try {
    const session = await requireRole(["SUPER_ADMIN", "COACH"]);
    return created(await createHomework(homeworkSchema.parse(await request.json()), session.user.id));
  } catch (error) {
    return handleError(error);
  }
}

export async function PUT(request: Request) {
  try {
    const session = await requireRole(["STUDENT"]);
    const student = await prisma.studentProfile.findUniqueOrThrow({ where: { userId: session.user.id } });
    return ok(await submitHomework(homeworkSubmissionSchema.parse(await request.json()), student.id));
  } catch (error) {
    return handleError(error);
  }
}
