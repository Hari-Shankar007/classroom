import { handleError, ok, requireRole, type Role } from "@/server/http";
import { listReports, upsertReport } from "@/server/services/reports";
import { reportSchema } from "@/server/validators/report";
import { studentScope } from "@/server/visibility";

export async function GET() {
  try {
    const session = await requireRole(["SUPER_ADMIN", "COACH", "STUDENT", "PARENT"]);
    const allowed = await studentScope(session.user.id, session.user.role as Role);
    return ok(await listReports(allowed));
  } catch (error) {
    return handleError(error);
  }
}

export async function POST(request: Request) {
  try {
    await requireRole(["SUPER_ADMIN", "COACH"]);
    return ok(await upsertReport(reportSchema.parse(await request.json())));
  } catch (error) {
    return handleError(error);
  }
}
