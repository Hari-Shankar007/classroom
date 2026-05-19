import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { fees, students } from "@/lib/demo-data";

export default function ParentDashboardPage() {
  return (
    <div className="space-y-6">
      <h2 className="text-3xl font-semibold">Parent summary</h2>
      <div className="grid gap-4 lg:grid-cols-3">
        <Card>
          <CardHeader>
            <CardTitle>Progress</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-semibold">+200</div>
            <p className="text-sm text-muted-foreground">rating growth this term</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Attendance</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-semibold">{students[0].attendance}</div>
            <p className="text-sm text-muted-foreground">current month</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Fee status</CardTitle>
          </CardHeader>
          <CardContent>
            <Badge>{fees[0].status}</Badge>
            <p className="mt-2 text-sm text-muted-foreground">May 2026</p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
