import { created, handleError, ok, requireRole } from "@/server/http";
import { createRoom, listRooms } from "@/server/services/rooms";
import { roomSchema } from "@/server/validators/room";

export async function GET() {
  try {
    await requireRole(["SUPER_ADMIN", "COACH", "STUDENT"]);
    return ok(await listRooms());
  } catch (error) {
    return handleError(error);
  }
}

export async function POST(request: Request) {
  try {
    await requireRole(["SUPER_ADMIN", "COACH"]);
    return created(await createRoom(roomSchema.parse(await request.json())));
  } catch (error) {
    return handleError(error);
  }
}
