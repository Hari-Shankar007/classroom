import { Upload } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { homework } from "@/lib/demo-data";

export default function HomeworkPage() {
  return (
    <div className="space-y-6">
      <h2 className="text-3xl font-semibold">Homework</h2>
      <div className="grid gap-4 lg:grid-cols-3">
        {homework.map((item) => (
          <Card key={item.title}>
            <CardHeader>
              <Badge>{item.type}</Badge>
              <CardTitle>{item.title}</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4 text-sm">
              <p className="text-muted-foreground">{item.batch} - Due {item.due}</p>
              <Badge>{item.status}</Badge>
              <Button variant="outline" className="w-full">
                <Upload className="h-4 w-4" />
                Submit work
              </Button>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
