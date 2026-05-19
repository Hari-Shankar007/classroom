import { handleError, ok, requireRole } from "@/server/http";
import { attendanceDashboard, markAttendance } from "@/server/services/attendance";
import { attendanceSchema } from "@/server/validators/attendance";

export async function GET() {
  try {
    await requireRole(["SUPER_ADMIN", "COACH", "STUDENT", "PARENT"]);
    return ok(await attendanceDashboard());
  } catch (error) {
    return handleError(error);
  }
}

export async function POST(request: Request) {
  try {
    const session = await requireRole(["SUPER_ADMIN", "COACH"]);
    return ok(await markAttendance(attendanceSchema.parse(await request.json()), session.user.id));
  } catch (error) {
    return handleError(error);
  }
}
