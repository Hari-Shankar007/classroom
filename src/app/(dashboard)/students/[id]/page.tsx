import { notFound } from "next/navigation";
import { MessageCircle, Printer } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { RatingChart } from "@/components/charts";
import { students } from "@/lib/demo-data";

export default async function StudentDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const student = students.find((item) => item.id === (await params).id);
  if (!student) notFound();
  const whatsapp = `https://wa.me/${student.phone.replace(/\D/g, "")}?text=${encodeURIComponent(
    `Hello ${student.parent}, this is a reminder from EduChess Classroom.`
  )}`;

  return (
    <div className="space-y-6">
      <section className="flex flex-col justify-between gap-4 rounded-lg border bg-card p-6 md:flex-row">
        <div>
          <Badge>{student.code}</Badge>
          <h2 className="mt-3 text-3xl font-semibold">{student.name}</h2>
          <p className="text-muted-foreground">{student.school}</p>
        </div>
        <div className="flex gap-2">
          <Button asChild variant="outline">
            <a href={whatsapp} target="_blank" rel="noreferrer">
              <MessageCircle className="h-4 w-4" />
              WhatsApp parent
            </a>
          </Button>
          <Button variant="outline">
            <Printer className="h-4 w-4" />
            Print report
          </Button>
        </div>
      </section>
      <div className="grid gap-4 lg:grid-cols-[1fr_1.4fr]">
        <Card>
          <CardHeader>
            <CardTitle>Profile</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3 text-sm">
            <div className="flex justify-between"><span className="text-muted-foreground">Batch</span><span>{student.batch}</span></div>
            <div className="flex justify-between"><span className="text-muted-foreground">Rating</span><span>{student.rating}</span></div>
            <div className="flex justify-between"><span className="text-muted-foreground">Parent</span><span>{student.parent}</span></div>
            <div className="flex justify-between"><span className="text-muted-foreground">Phone</span><span>{student.phone}</span></div>
            <div className="flex justify-between"><span className="text-muted-foreground">Attendance</span><span>{student.attendance}</span></div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Rating history</CardTitle>
          </CardHeader>
          <CardContent>
            <RatingChart />
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
