import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { Table, TBody, TD, TH, THead, TR } from "@/components/ui/table";
import { students } from "@/lib/demo-data";

export function StudentTable() {
  return (
    <Table>
      <THead>
        <TR>
          <TH>Student</TH>
          <TH>Batch</TH>
          <TH>Rating</TH>
          <TH>School</TH>
          <TH>Parent</TH>
          <TH>Attendance</TH>
        </TR>
      </THead>
      <TBody>
        {students.map((student) => (
          <TR key={student.id}>
            <TD>
              <Link href={`/students/${student.id}`} className="font-medium hover:underline">
                {student.name}
              </Link>
              <div className="text-xs text-muted-foreground">{student.code}</div>
            </TD>
            <TD>
              <Badge>{student.batch}</Badge>
            </TD>
            <TD>{student.rating}</TD>
            <TD>{student.school}</TD>
            <TD>
              <div>{student.parent}</div>
              <div className="text-xs text-muted-foreground">{student.phone}</div>
            </TD>
            <TD>{student.attendance}</TD>
          </TR>
        ))}
      </TBody>
    </Table>
  );
}
