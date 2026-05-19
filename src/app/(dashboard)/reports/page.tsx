import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { RatingChart } from "@/components/charts";
import { PrintButton } from "@/components/print-button";

export default function ReportsPage() {
  return (
    <div className="space-y-6">
      <div className="no-print flex justify-between gap-3">
        <div>
          <h2 className="text-3xl font-semibold">Monthly report</h2>
          <p className="text-sm text-muted-foreground">Printable parent-friendly progress summary.</p>
        </div>
        <PrintButton />
      </div>
      <section className="rounded-lg border bg-card p-6 print:border-0 print:shadow-none">
        <div className="flex justify-between gap-4 border-b pb-4">
          <div>
            <h3 className="text-2xl font-semibold">Aarav Menon - May 2026</h3>
            <p className="text-sm text-muted-foreground">Intermediate Knights - Coach Arjun</p>
          </div>
          <div className="text-right text-sm">
            <div>Attendance 94%</div>
            <div>Homework 90%</div>
            <div>Rating 1180</div>
          </div>
        </div>
        <div className="mt-6 grid gap-4 lg:grid-cols-[1fr_1fr]">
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
              <CardTitle>Coach remarks</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3 text-sm leading-6">
              <p><strong>Strengths:</strong> Good opening discipline and patient endgame conversion.</p>
              <p><strong>Weak areas:</strong> Needs more work on candidate move listing under time pressure.</p>
              <p><strong>Parent summary:</strong> Aarav is consistent, engaged, and ready for one local rapid tournament this month.</p>
            </CardContent>
          </Card>
        </div>
      </section>
    </div>
  );
}
