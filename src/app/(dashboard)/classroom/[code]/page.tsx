import { ClassroomRoom } from "@/components/classroom-room";

export default async function ClassroomPage({ params }: { params: Promise<{ code: string }> }) {
  return (
    <div className="space-y-6">
      <h2 className="text-3xl font-semibold">Realtime classroom</h2>
      <ClassroomRoom code={(await params).code} />
    </div>
  );
}
