import { created, handleError, ok, pagination, requireRole } from "@/server/http";
import { createStudent, listStudents } from "@/server/services/students";
import { studentCreateSchema } from "@/server/validators/student";

export async function GET(request: Request) {
  try {
    await requireRole(["SUPER_ADMIN", "COACH"]);
    const url = new URL(request.url);
    const page = pagination(url.searchParams);
    return ok(await listStudents({ search: url.searchParams.get("search") ?? undefined, ...page }));
  } catch (error) {
    return handleError(error);
  }
}

export async function POST(request: Request) {
  try {
    await requireRole(["SUPER_ADMIN", "COACH"]);
    const input = studentCreateSchema.parse(await request.json());
    return created(await createStudent(input));
  } catch (error) {
    return handleError(error);
  }
}
