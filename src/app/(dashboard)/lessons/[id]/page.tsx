import { notFound } from "next/navigation";
import { CheckCircle2, Paperclip } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ChessPosition } from "@/components/chess-position";
import { lessons } from "@/lib/demo-data";

export default async function LessonDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const lesson = lessons.find((item) => item.id === (await params).id);
  if (!lesson) notFound();

  return (
    <div className="space-y-6">
      <section className="rounded-lg border bg-card p-6">
        <Badge>{lesson.topic}</Badge>
        <h2 className="mt-3 text-3xl font-semibold">{lesson.title}</h2>
        <p className="text-muted-foreground">{lesson.batch} - {lesson.difficulty}</p>
      </section>
      <div className="grid gap-4 lg:grid-cols-[0.9fr_1fr]">
        <Card>
          <CardHeader>
            <CardTitle>Analysis position</CardTitle>
          </CardHeader>
          <CardContent>
            <ChessPosition fen={lesson.fen} />
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Study notes</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4 text-sm leading-6">
            <p>Identify candidate moves, compare forcing lines, and write the plan before calculating variations.</p>
            <p className="rounded-md bg-muted p-3 font-mono text-xs">{lesson.fen}</p>
            <div className="flex flex-wrap gap-2">
              <Button>
                <CheckCircle2 className="h-4 w-4" />
                Mark completed
              </Button>
              <Button variant="outline">
                <Paperclip className="h-4 w-4" />
                Download worksheet
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
