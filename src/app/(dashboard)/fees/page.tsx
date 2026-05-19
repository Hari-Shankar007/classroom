import { Download, MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TBody, TD, TH, THead, TR } from "@/components/ui/table";
import { fees } from "@/lib/demo-data";

export default function FeesPage() {
  return (
    <div className="space-y-6">
      <div className="flex justify-between gap-3">
        <div>
          <h2 className="text-3xl font-semibold">Fees</h2>
          <p className="text-sm text-muted-foreground">Monthly fee status, payment history, and reminders.</p>
        </div>
        <Button variant="outline">
          <Download className="h-4 w-4" />
          Export CSV
        </Button>
      </div>
      <Card>
        <CardHeader>
          <CardTitle>May 2026 fee records</CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <THead>
              <TR>
                <TH>Student</TH>
                <TH>Month</TH>
                <TH>Due</TH>
                <TH>Paid</TH>
                <TH>Status</TH>
                <TH>Reminder</TH>
              </TR>
            </THead>
            <TBody>
              {fees.map((fee) => (
                <TR key={fee.student}>
                  <TD>{fee.student}</TD>
                  <TD>{fee.month}</TD>
                  <TD>{fee.due}</TD>
                  <TD>{fee.paid}</TD>
                  <TD><Badge>{fee.status}</Badge></TD>
                  <TD>
                    <Button asChild variant="outline" size="sm">
                      <a href={`https://wa.me/${fee.phone}?text=${encodeURIComponent(`EduChess fee reminder for ${fee.month}: ${fee.due}`)}`} target="_blank" rel="noreferrer">
                        <MessageCircle className="h-4 w-4" />
                        WhatsApp
                      </a>
                    </Button>
                  </TD>
                </TR>
              ))}
            </TBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
