import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { AttendanceChart } from "@/components/charts";
import { students } from "@/lib/demo-data";

export default function AttendancePage() {
  return (
    <div className="space-y-6">
      <h2 className="text-3xl font-semibold">Attendance</h2>
      <div className="grid gap-4 lg:grid-cols-[1.4fr_1fr]">
        <Card>
          <CardHeader>
            <CardTitle>Monthly attendance analytics</CardTitle>
          </CardHeader>
          <CardContent>
            <AttendanceChart />
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Today's session</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {students.map((student, index) => (
              <div key={student.id} className="flex items-center justify-between rounded-md border p-3 text-sm">
                <span>{student.name}</span>
                <Badge>{index === 1 ? "Late" : "Present"}</Badge>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
