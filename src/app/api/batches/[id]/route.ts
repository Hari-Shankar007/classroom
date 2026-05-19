import { handleError, ok, requireRole } from "@/server/http";
import { getBatch } from "@/server/services/batches";

export async function GET(_: Request, { params }: { params: Promise<{ id: string }> }) {
  try {
    await requireRole(["SUPER_ADMIN", "COACH", "STUDENT"]);
    return ok(await getBatch((await params).id));
  } catch (error) {
    return handleError(error);
  }
}
