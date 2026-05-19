import { handleError, ok, requireRole, type Role } from "@/server/http";
import { listFees, recordPayment, upsertFee } from "@/server/services/fees";
import { feeSchema, paymentSchema } from "@/server/validators/fee";
import { studentScope } from "@/server/visibility";

export async function GET() {
  try {
    const session = await requireRole(["SUPER_ADMIN", "COACH", "STUDENT", "PARENT"]);
    const allowed = await studentScope(session.user.id, session.user.role as Role);
    return ok(await listFees(allowed));
  } catch (error) {
    return handleError(error);
  }
}

export async function POST(request: Request) {
  try {
    await requireRole(["SUPER_ADMIN", "COACH"]);
    return ok(await upsertFee(feeSchema.parse(await request.json())));
  } catch (error) {
    return handleError(error);
  }
}

export async function PUT(request: Request) {
  try {
    const session = await requireRole(["SUPER_ADMIN", "COACH"]);
    return ok(await recordPayment(paymentSchema.parse(await request.json()), session.user.id));
  } catch (error) {
    return handleError(error);
  }
}
