import { notFound } from "next/navigation";
import Link from "next/link";
import { Radio } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { batches, homework, lessons } from "@/lib/demo-data";

export default async function BatchDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const batch = batches.find((item) => item.id === (await params).id);
  if (!batch) notFound();

  return (
    <div className="space-y-6">
      <section className="flex flex-col justify-between gap-4 rounded-lg border bg-card p-6 md:flex-row md:items-center">
        <div>
          <Badge>{batch.level}</Badge>
          <h2 className="mt-3 text-3xl font-semibold">{batch.name}</h2>
          <p className="text-muted-foreground">{batch.schedule} - {batch.students} students - Code {batch.code}</p>
        </div>
        <Button asChild>
          <Link href={`/classroom/${batch.code}`}>
            <Radio className="h-4 w-4" />
            Open live room
          </Link>
        </Button>
      </section>
      <div className="grid gap-4 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Announcements and homework</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {homework.map((item) => (
              <div key={item.title} className="rounded-md border p-3 text-sm">
                <div className="font-medium">{item.title}</div>
                <div className="text-muted-foreground">Due {item.due}</div>
              </div>
            ))}
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Study materials</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {lessons.map((lesson) => (
              <Link key={lesson.id} href={`/lessons/${lesson.id}`} className="block rounded-md border p-3 text-sm">
                <div className="font-medium">{lesson.title}</div>
                <div className="text-muted-foreground">{lesson.topic} - {lesson.difficulty}</div>
              </Link>
            ))}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
