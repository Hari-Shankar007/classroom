import bcrypt from "bcryptjs";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

async function user(name: string, email: string, password: string, role: "SUPER_ADMIN" | "COACH" | "STUDENT" | "PARENT") {
  return prisma.user.upsert({
    where: { email },
    update: {},
    create: {
      name,
      email,
      role,
      passwordHash: await bcrypt.hash(password, 12)
    }
  });
}

async function main() {
  const admin = await user("Academy Admin", "admin@educhess.test", "Admin@1234", "SUPER_ADMIN");
  const coachUser = await user("Coach Arjun", "coach@educhess.test", "Coach@1234", "COACH");
  const studentUser = await user("Aarav Menon", "student@educhess.test", "Student@1234", "STUDENT");
  const parentUser = await user("Neha Menon", "parent@educhess.test", "Parent@1234", "PARENT");

  const coach = await prisma.coachProfile.upsert({
    where: { userId: coachUser.id },
    update: {},
    create: { userId: coachUser.id, bio: "National-level coach focused on calculation and endgames." }
  });

  const parent = await prisma.parentProfile.upsert({
    where: { userId: parentUser.id },
    update: {},
    create: { userId: parentUser.id, phone: "+919876543210" }
  });

  const student = await prisma.studentProfile.upsert({
    where: { userId: studentUser.id },
    update: {},
    create: {
      userId: studentUser.id,
      studentCode: "EC-2026-0001",
      age: 12,
      rating: 1180,
      school: "Green Valley School",
      phone: "+919876543210",
      parentName: "Neha Menon",
      parentPhone: "+919876543210",
      notes: "Strong tactical eye; build time management discipline."
    }
  });

  await prisma.parentStudent.upsert({
    where: { parentId_studentId: { parentId: parent.id, studentId: student.id } },
    update: {},
    create: { parentId: parent.id, studentId: student.id }
  });

  const batch = await prisma.batch.upsert({
    where: { code: "KNGT26" },
    update: {},
    create: {
      name: "Intermediate Knights",
      level: "INTERMEDIATE",
      code: "KNGT26",
      schedule: "Tue/Thu 6:00 PM",
      description: "Calculation, endgames, and practical game review.",
      maxStudents: 16
    }
  });

  await prisma.batchCoach.upsert({
    where: { batchId_coachId: { batchId: batch.id, coachId: coach.id } },
    update: {},
    create: { batchId: batch.id, coachId: coach.id }
  });

  await prisma.batchMembership.upsert({
    where: { batchId_studentId: { batchId: batch.id, studentId: student.id } },
    update: {},
    create: { batchId: batch.id, studentId: student.id }
  });

  const session = await prisma.classSession.create({
    data: {
      batchId: batch.id,
      title: "Minor piece endgames",
      startsAt: new Date("2026-05-21T12:30:00.000Z"),
      endsAt: new Date("2026-05-21T13:30:00.000Z")
    }
  });

  await prisma.attendance.upsert({
    where: { sessionId_studentId: { sessionId: session.id, studentId: student.id } },
    update: {},
    create: { sessionId: session.id, studentId: student.id, status: "PRESENT", markedById: admin.id }
  });

  const lesson = await prisma.lesson.create({
    data: {
      batchId: batch.id,
      coachId: coach.id,
      title: "Italian Game: Quiet Center Plans",
      description: "How to build pressure without rushing tactics.",
      category: "OPENING",
      difficulty: "INTERMEDIATE",
      fen: "r1bqk1nr/pppp1ppp/2n5/2b1p3/2B1P3/5N2/PPPP1PPP/RNBQK2R w KQkq - 2 3",
      notes: "Discuss c3, d4 preparation, and king safety.",
      publishedAt: new Date()
    }
  });

  const homework = await prisma.homework.create({
    data: {
      batchId: batch.id,
      createdById: coachUser.id,
      title: "Annotate one rapid game",
      description: "Submit PGN with three critical moments and candidate moves.",
      type: "GAME_ANALYSIS",
      dueAt: new Date("2026-05-24T18:00:00.000Z"),
      targets: { create: { studentId: student.id } }
    }
  });

  await prisma.homeworkSubmission.upsert({
    where: { homeworkId_studentId: { homeworkId: homework.id, studentId: student.id } },
    update: {},
    create: { homeworkId: homework.id, studentId: student.id, answerText: "Submitted PGN and notes.", status: "SUBMITTED" }
  });

  await prisma.studentReport.upsert({
    where: { studentId_month_year: { studentId: student.id, month: 5, year: 2026 } },
    update: {},
    create: {
      studentId: student.id,
      coachId: coach.id,
      month: 5,
      year: 2026,
      rating: 1180,
      attendancePercent: 94,
      homeworkPercent: 90,
      worksheetsCompleted: 7,
      tournamentsPlayed: 1,
      strengths: "Opening discipline and patient endgame conversion.",
      weakAreas: "Candidate move listing under time pressure.",
      coachRemarks: "Consistent and ready for a local rapid event.",
      parentSummary: "Aarav is engaged, improving steadily, and should continue daily tactics."
    }
  });

  const fee = await prisma.feeRecord.upsert({
    where: { studentId_month_year: { studentId: student.id, month: 5, year: 2026 } },
    update: {},
    create: {
      studentId: student.id,
      month: 5,
      year: 2026,
      amountDue: 3500,
      amountPaid: 3500,
      status: "PAID",
      dueAt: new Date("2026-05-10T00:00:00.000Z")
    }
  });

  await prisma.payment.create({
    data: { feeRecordId: fee.id, amount: 3500, method: "UPI", reference: "SEED-UPI-001", recordedById: admin.id }
  });

  await prisma.classroomRoom.upsert({
    where: { code: "KNGT26" },
    update: {},
    create: { batchId: batch.id, code: "KNGT26", title: "Intermediate Knights Live Room", startsAt: new Date() }
  });

  await prisma.notification.createMany({
    data: [
      { userId: studentUser.id, type: "HOMEWORK", title: "New homework", body: homework.title, href: "/homework" },
      { userId: parentUser.id, type: "REPORT", title: "May report ready", body: "Aarav's May report is available.", href: "/reports" },
      { userId: coachUser.id, type: "CLASS", title: "Class upcoming", body: "Intermediate Knights starts soon.", href: "/classroom/KNGT26" }
    ],
    skipDuplicates: true
  });

  console.log("Seeded EduChess Classroom accounts:", {
    admin: admin.email,
    coach: coachUser.email,
    student: studentUser.email,
    parent: parentUser.email,
    lesson: lesson.title
  });
}

main()
  .catch((error) => {
    console.error(error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
