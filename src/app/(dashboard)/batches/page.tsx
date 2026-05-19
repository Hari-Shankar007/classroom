import Link from "next/link";
import { Copy, Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { batches } from "@/lib/demo-data";

export default function BatchesPage() {
  return (
    <div className="space-y-6">
      <div className="flex justify-between gap-3">
        <div>
          <h2 className="text-3xl font-semibold">Classroom batches</h2>
          <p className="text-sm text-muted-foreground">Manage schedules, coaches, limits, and invite codes.</p>
        </div>
        <Button>
          <Plus className="h-4 w-4" />
          Create batch
        </Button>
      </div>
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {batches.map((batch) => (
          <Link key={batch.id} href={`/batches/${batch.id}`}>
            <Card className="h-full transition hover:-translate-y-0.5 hover:shadow-lg">
              <CardHeader>
                <CardTitle>{batch.name}</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3 text-sm">
                <Badge>{batch.level}</Badge>
                <p>{batch.schedule}</p>
                <p className="text-muted-foreground">{batch.students} students with {batch.coach}</p>
                <div className="flex items-center gap-2 rounded-md bg-muted p-2">
                  <Copy className="h-4 w-4" />
                  Join code {batch.code}
                </div>
              </CardContent>
            </Card>
          </Link>
        ))}
      </div>
    </div>
  );
}
