export const kpis = [
  { label: "Active students", value: "128", delta: "+14 this month" },
  { label: "Active batches", value: "12", delta: "4 levels running" },
  { label: "Attendance rate", value: "91%", delta: "+3.2% vs last month" },
  { label: "Pending fees", value: "INR 42k", delta: "18 reminders queued" }
];

export const students = [
  {
    id: "stu_aarav",
    code: "EC-2026-0001",
    name: "Aarav Menon",
    batch: "Intermediate Knights",
    rating: 1180,
    school: "Green Valley School",
    parent: "Neha Menon",
    phone: "+91 98765 43210",
    attendance: "94%"
  },
  {
    id: "stu_mira",
    code: "EC-2026-0002",
    name: "Mira Shah",
    batch: "Beginner Pawns",
    rating: 820,
    school: "National Public School",
    parent: "Karan Shah",
    phone: "+91 99887 76655",
    attendance: "88%"
  },
  {
    id: "stu_ishaan",
    code: "EC-2026-0003",
    name: "Ishaan Rao",
    batch: "Advanced Rooks",
    rating: 1460,
    school: "Oakridge",
    parent: "Pooja Rao",
    phone: "+91 91234 56789",
    attendance: "96%"
  }
];

export const batches = [
  {
    id: "batch_beginner",
    name: "Beginner Pawns",
    level: "BEGINNER",
    code: "PAWN26",
    coach: "Coach Priya",
    schedule: "Mon/Wed 5:00 PM",
    students: 18,
    nextClass: "Opening principles"
  },
  {
    id: "batch_intermediate",
    name: "Intermediate Knights",
    level: "INTERMEDIATE",
    code: "KNGT26",
    coach: "Coach Arjun",
    schedule: "Tue/Thu 6:00 PM",
    students: 16,
    nextClass: "Minor piece endgames"
  },
  {
    id: "batch_advanced",
    name: "Advanced Rooks",
    level: "ADVANCED",
    code: "ROOK26",
    coach: "Coach Dev",
    schedule: "Sat 10:00 AM",
    students: 10,
    nextClass: "Calculation trees"
  }
];

export const lessons = [
  {
    id: "lesson_1",
    title: "Italian Game: Quiet Center Plans",
    topic: "Opening",
    difficulty: "Intermediate",
    fen: "r1bqk1nr/pppp1ppp/2n5/2b1p3/2B1P3/5N2/PPPP1PPP/RNBQK2R w KQkq - 2 3",
    batch: "Intermediate Knights"
  },
  {
    id: "lesson_2",
    title: "King and Pawn Opposition",
    topic: "Endgame",
    difficulty: "Beginner",
    fen: "8/8/8/8/4k3/8/4K3/4P3 w - - 0 1",
    batch: "Beginner Pawns"
  },
  {
    id: "lesson_3",
    title: "Candidate Moves and Forcing Lines",
    topic: "Tactics",
    difficulty: "Advanced",
    fen: "2r2rk1/pp3ppp/2nqb3/3p4/3P4/2N1PN2/PPQ2PPP/2R2RK1 w - - 0 1",
    batch: "Advanced Rooks"
  }
];

export const homework = [
  { title: "Mate in 2 worksheet", type: "Worksheet", due: "May 22", status: "Assigned", batch: "Beginner Pawns" },
  { title: "Annotate rapid game", type: "Game analysis", due: "May 24", status: "Submitted", batch: "Intermediate Knights" },
  { title: "Endgame puzzle set", type: "Puzzle set", due: "May 26", status: "Reviewed", batch: "Advanced Rooks" }
];

export const attendanceTrend = [
  { month: "Jan", attendance: 83, homework: 76 },
  { month: "Feb", attendance: 87, homework: 81 },
  { month: "Mar", attendance: 89, homework: 84 },
  { month: "Apr", attendance: 91, homework: 88 },
  { month: "May", attendance: 93, homework: 90 }
];

export const ratingTrend = [
  { month: "Jan", rating: 980 },
  { month: "Feb", rating: 1030 },
  { month: "Mar", rating: 1095 },
  { month: "Apr", rating: 1130 },
  { month: "May", rating: 1180 }
];

export const fees = [
  { student: "Aarav Menon", month: "May 2026", due: "INR 3,500", paid: "INR 3,500", status: "Paid", phone: "+919876543210" },
  { student: "Mira Shah", month: "May 2026", due: "INR 3,500", paid: "INR 1,500", status: "Partial", phone: "+919988776655" },
  { student: "Ishaan Rao", month: "May 2026", due: "INR 4,500", paid: "INR 0", status: "Pending", phone: "+919123456789" }
];

export const activities = [
  "Coach Priya published Italian Game: Quiet Center Plans",
  "Aarav submitted Annotate rapid game",
  "Advanced Rooks room opened with code ROOK26",
  "May fee reminder sent to 18 parents"
];
