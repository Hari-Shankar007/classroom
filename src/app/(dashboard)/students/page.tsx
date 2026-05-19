import { Download, Plus, Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { StudentTable } from "@/components/student-table";

export default function StudentsPage() {
  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
        <div>
          <h2 className="text-3xl font-semibold">Students</h2>
          <p className="text-sm text-muted-foreground">Search, filter, archive, and assign students to batches.</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline">
            <Download className="h-4 w-4" />
            CSV
          </Button>
          <Button>
            <Plus className="h-4 w-4" />
            Add student
          </Button>
        </div>
      </div>
      <Card>
        <CardHeader>
          <CardTitle>Student directory</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="mb-4 flex items-center gap-2">
            <Search className="h-4 w-4 text-muted-foreground" />
            <Input placeholder="Search by name, ID, school, batch..." />
          </div>
          <StudentTable />
        </CardContent>
      </Card>
    </div>
  );
}
