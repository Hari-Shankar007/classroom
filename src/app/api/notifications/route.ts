import { handleError, ok, requireRole } from "@/server/http";
import { listNotifications } from "@/server/services/notifications";

export async function GET() {
  try {
    const session = await requireRole(["SUPER_ADMIN", "COACH", "STUDENT", "PARENT"]);
    return ok(await listNotifications(session.user.id));
  } catch (error) {
    return handleError(error);
  }
}
