import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { batches, homework } from "@/lib/demo-data";

export default function CoachDashboardPage() {
  return (
    <div className="space-y-6">
      <h2 className="text-3xl font-semibold">Coach dashboard</h2>
      <div className="grid gap-4 lg:grid-cols-3">
        {batches.map((batch) => (
          <Card key={batch.id}>
            <CardHeader>
              <CardTitle>{batch.name}</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2 text-sm">
              <Badge>{batch.level}</Badge>
              <p>{batch.schedule}</p>
              <p className="text-muted-foreground">Next: {batch.nextClass}</p>
            </CardContent>
          </Card>
        ))}
      </div>
      <Card>
        <CardHeader>
          <CardTitle>Homework review queue</CardTitle>
        </CardHeader>
        <CardContent className="grid gap-3">
          {homework.map((item) => (
            <div key={item.title} className="flex items-center justify-between rounded-md border p-3 text-sm">
              <span>{item.title}</span>
              <Badge>{item.status}</Badge>
            </div>
          ))}
        </CardContent>
      </Card>
    </div>
  );
}
