import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { MetricCard } from "@/components/metric-card";
import { AttendanceChart } from "@/components/charts";
import { activities, kpis } from "@/lib/demo-data";

export default function AdminDashboardPage() {
  return (
    <div className="space-y-6">
      <section className="flex flex-col justify-between gap-4 rounded-lg border bg-card p-6 sm:flex-row sm:items-center">
        <div>
          <p className="text-sm text-muted-foreground">Today at the academy</p>
          <h2 className="mt-1 text-3xl font-semibold">12 classes, 4 live rooms, 18 fee follow-ups</h2>
        </div>
        <div className="flex gap-2">
          <Button>Create class</Button>
          <Button variant="outline">Export CSV</Button>
        </div>
      </section>
      <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {kpis.map((kpi) => (
          <MetricCard key={kpi.label} {...kpi} />
        ))}
      </section>
      <section className="grid gap-4 xl:grid-cols-[1.5fr_1fr]">
        <Card>
          <CardHeader>
            <CardTitle>Attendance and homework trend</CardTitle>
          </CardHeader>
          <CardContent>
            <AttendanceChart />
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Recent activity</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {activities.map((item) => (
              <div key={item} className="rounded-md border bg-background p-3 text-sm">
                {item}
              </div>
            ))}
          </CardContent>
        </Card>
      </section>
    </div>
  );
}
