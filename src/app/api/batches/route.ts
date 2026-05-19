import { created, handleError, ok, requireRole } from "@/server/http";
import { createBatch, listBatches } from "@/server/services/batches";
import { batchSchema } from "@/server/validators/batch";

export async function GET() {
  try {
    await requireRole(["SUPER_ADMIN", "COACH", "STUDENT"]);
    return ok(await listBatches());
  } catch (error) {
    return handleError(error);
  }
}

export async function POST(request: Request) {
  try {
    await requireRole(["SUPER_ADMIN"]);
    return created(await createBatch(batchSchema.parse(await request.json())));
  } catch (error) {
    return handleError(error);
  }
}
