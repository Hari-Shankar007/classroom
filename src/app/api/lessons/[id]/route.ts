import { handleError, ok, requireRole } from "@/server/http";
import { getLesson } from "@/server/services/lessons";

export async function GET(_: Request, { params }: { params: Promise<{ id: string }> }) {
  try {
    await requireRole(["SUPER_ADMIN", "COACH", "STUDENT"]);
    return ok(await getLesson((await params).id));
  } catch (error) {
    return handleError(error);
  }
}
