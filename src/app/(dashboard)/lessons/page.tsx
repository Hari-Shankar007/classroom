import Link from "next/link";
import { Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ChessPosition } from "@/components/chess-position";
import { lessons } from "@/lib/demo-data";

export default function LessonsPage() {
  return (
    <div className="space-y-6">
      <div className="flex justify-between gap-3">
        <div>
          <h2 className="text-3xl font-semibold">Lessons</h2>
          <p className="text-sm text-muted-foreground">FEN, PGN, notes, videos, and worksheets by level.</p>
        </div>
        <Button>
          <Plus className="h-4 w-4" />
          Create lesson
        </Button>
      </div>
      <div className="grid gap-4 lg:grid-cols-3">
        {lessons.map((lesson) => (
          <Link key={lesson.id} href={`/lessons/${lesson.id}`}>
            <Card className="h-full">
              <CardHeader>
                <Badge>{lesson.topic}</Badge>
                <CardTitle className="leading-snug">{lesson.title}</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <ChessPosition fen={lesson.fen} />
                <p className="text-sm text-muted-foreground">{lesson.batch} - {lesson.difficulty}</p>
              </CardContent>
            </Card>
          </Link>
        ))}
      </div>
    </div>
  );
}
