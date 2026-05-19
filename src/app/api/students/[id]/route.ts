import { handleError, ok, requireRole, type Role } from "@/server/http";
import { getStudent, updateStudent } from "@/server/services/students";
import { studentUpdateSchema } from "@/server/validators/student";
import { assertCanReadStudent, studentScope } from "@/server/visibility";

export async function GET(_: Request, { params }: { params: Promise<{ id: string }> }) {
  try {
    const session = await requireRole(["SUPER_ADMIN", "COACH", "STUDENT", "PARENT"]);
    const student = await getStudent((await params).id);
    const allowed = await studentScope(session.user.id, session.user.role as Role);
    assertCanReadStudent(student.id, allowed);
    return ok(student);
  } catch (error) {
    return handleError(error);
  }
}

export async function PATCH(request: Request, { params }: { params: Promise<{ id: string }> }) {
  try {
    await requireRole(["SUPER_ADMIN", "COACH"]);
    const input = studentUpdateSchema.parse(await request.json());
    return ok(await updateStudent((await params).id, input));
  } catch (error) {
    return handleError(error);
  }
}
