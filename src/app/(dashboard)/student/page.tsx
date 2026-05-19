import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { RatingChart } from "@/components/charts";
import { homework, lessons } from "@/lib/demo-data";

export default function StudentDashboardPage() {
  return (
    <div className="space-y-6">
      <section className="rounded-lg border bg-card p-6">
        <p className="text-sm text-muted-foreground">Intermediate Knights</p>
        <h2 className="mt-1 text-3xl font-semibold">Your next class is Minor piece endgames</h2>
        <Button asChild className="mt-4">
          <Link href="/classroom/KNGT26">Join classroom</Link>
        </Button>
      </section>
      <div className="grid gap-4 lg:grid-cols-[1.3fr_1fr]">
        <Card>
          <CardHeader>
            <CardTitle>Rating trend</CardTitle>
          </CardHeader>
          <CardContent>
            <RatingChart />
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Assigned homework</CardTitle>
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
      </div>
      <Card>
        <CardHeader>
          <CardTitle>Lessons to complete</CardTitle>
        </CardHeader>
        <CardContent className="grid gap-3 md:grid-cols-3">
          {lessons.map((lesson) => (
            <Link key={lesson.id} href={`/lessons/${lesson.id}`} className="rounded-md border p-4">
              <Badge>{lesson.topic}</Badge>
              <div className="mt-3 font-medium">{lesson.title}</div>
            </Link>
          ))}
        </CardContent>
      </Card>
    </div>
  );
}
