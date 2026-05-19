CREATE TYPE "UserRole" AS ENUM ('SUPER_ADMIN', 'COACH', 'STUDENT', 'PARENT');
CREATE TYPE "AttendanceStatus" AS ENUM ('PRESENT', 'ABSENT', 'LATE');
CREATE TYPE "LessonCategory" AS ENUM ('OPENING', 'MIDDLEGAME', 'ENDGAME', 'TACTICS', 'STRATEGY');
CREATE TYPE "Difficulty" AS ENUM ('BEGINNER', 'INTERMEDIATE', 'ADVANCED');
CREATE TYPE "HomeworkType" AS ENUM ('WORKSHEET', 'PUZZLE_SET', 'GAME_ANALYSIS', 'PRACTICE_GAME', 'VIDEO_WATCH');
CREATE TYPE "HomeworkStatus" AS ENUM ('ASSIGNED', 'SUBMITTED', 'REVIEWED', 'LATE');
CREATE TYPE "FeeStatus" AS ENUM ('PAID', 'PARTIAL', 'PENDING');
CREATE TYPE "NotificationType" AS ENUM ('HOMEWORK', 'CLASS', 'FEE', 'REPORT', 'ANNOUNCEMENT');

CREATE TABLE "User" (
  "id" TEXT NOT NULL PRIMARY KEY,
  "name" TEXT NOT NULL,
  "email" TEXT NOT NULL UNIQUE,
  "passwordHash" TEXT NOT NULL,
  "role" "UserRole" NOT NULL,
  "phone" TEXT,
  "image" TEXT,
  "isActive" BOOLEAN NOT NULL DEFAULT true,
  "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  "updatedAt" TIMESTAMP(3) NOT NULL
);

CREATE TABLE "StudentProfile" (
  "id" TEXT NOT NULL PRIMARY KEY,
  "userId" TEXT NOT NULL UNIQUE REFERENCES "User"("id") ON DELETE CASCADE,
  "studentCode" TEXT NOT NULL UNIQUE,
  "age" INTEGER,
  "rating" INTEGER NOT NULL DEFAULT 800,
  "school" TEXT,
  "phone" TEXT,
  "parentName" TEXT,
  "parentPhone" TEXT,
  "joinedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  "notes" TEXT,
  "archivedAt" TIMESTAMP(3),
  "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  "updatedAt" TIMESTAMP(3) NOT NULL
);

CREATE TABLE "ParentProfile" (
  "id" TEXT NOT NULL PRIMARY KEY,
  "userId" TEXT NOT NULL UNIQUE REFERENCES "User"("id") ON DELETE CASCADE,
  "phone" TEXT,
  "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  "updatedAt" TIMESTAMP(3) NOT NULL
);

CREATE TABLE "ParentStudent" (
  "parentId" TEXT NOT NULL REFERENCES "ParentProfile"("id") ON DELETE CASCADE,
  "studentId" TEXT NOT NULL REFERENCES "StudentProfile"("id") ON DELETE CASCADE,
  "relationship" TEXT NOT NULL DEFAULT 'Parent',
  PRIMARY KEY ("parentId", "studentId")
);

CREATE TABLE "CoachProfile" (
  "id" TEXT NOT NULL PRIMARY KEY,
  "userId" TEXT NOT NULL UNIQUE REFERENCES "User"("id") ON DELETE CASCADE,
  "bio" TEXT,
  "fideId" TEXT,
  "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  "updatedAt" TIMESTAMP(3) NOT NULL
);

CREATE TABLE "Batch" (
  "id" TEXT NOT NULL PRIMARY KEY,
  "name" TEXT NOT NULL,
  "description" TEXT,
  "level" "Difficulty" NOT NULL,
  "code" TEXT NOT NULL UNIQUE,
  "schedule" TEXT NOT NULL,
  "timezone" TEXT NOT NULL DEFAULT 'Asia/Kolkata',
  "maxStudents" INTEGER NOT NULL DEFAULT 20,
  "isActive" BOOLEAN NOT NULL DEFAULT true,
  "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  "updatedAt" TIMESTAMP(3) NOT NULL
);

CREATE TABLE "BatchCoach" (
  "batchId" TEXT NOT NULL REFERENCES "Batch"("id") ON DELETE CASCADE,
  "coachId" TEXT NOT NULL REFERENCES "CoachProfile"("id") ON DELETE CASCADE,
  PRIMARY KEY ("batchId", "coachId")
);

CREATE TABLE "BatchMembership" (
  "id" TEXT NOT NULL PRIMARY KEY,
  "batchId" TEXT NOT NULL REFERENCES "Batch"("id") ON DELETE CASCADE,
  "studentId" TEXT NOT NULL REFERENCES "StudentProfile"("id") ON DELETE CASCADE,
  "joinedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  "isActive" BOOLEAN NOT NULL DEFAULT true,
  UNIQUE ("batchId", "studentId")
);

CREATE TABLE "ClassSession" (
  "id" TEXT NOT NULL PRIMARY KEY,
  "batchId" TEXT NOT NULL REFERENCES "Batch"("id") ON DELETE CASCADE,
  "title" TEXT NOT NULL,
  "startsAt" TIMESTAMP(3) NOT NULL,
  "endsAt" TIMESTAMP(3) NOT NULL,
  "meetingLink" TEXT,
  "notes" TEXT,
  "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  "updatedAt" TIMESTAMP(3) NOT NULL
);

CREATE TABLE "Attendance" (
  "id" TEXT NOT NULL PRIMARY KEY,
  "sessionId" TEXT NOT NULL REFERENCES "ClassSession"("id") ON DELETE CASCADE,
  "studentId" TEXT NOT NULL REFERENCES "StudentProfile"("id") ON DELETE CASCADE,
  "status" "AttendanceStatus" NOT NULL,
  "markedById" TEXT,
  "remarks" TEXT,
  "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  "updatedAt" TIMESTAMP(3) NOT NULL,
  UNIQUE ("sessionId", "studentId")
);

CREATE TABLE "Lesson" (
  "id" TEXT NOT NULL PRIMARY KEY,
  "batchId" TEXT REFERENCES "Batch"("id") ON DELETE SET NULL,
  "coachId" TEXT NOT NULL REFERENCES "CoachProfile"("id") ON DELETE RESTRICT,
  "title" TEXT NOT NULL,
  "description" TEXT NOT NULL,
  "category" "LessonCategory" NOT NULL,
  "difficulty" "Difficulty" NOT NULL,
  "fen" TEXT,
  "pgn" TEXT,
  "videoUrl" TEXT,
  "notes" TEXT,
  "publishedAt" TIMESTAMP(3),
  "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  "updatedAt" TIMESTAMP(3) NOT NULL
);

CREATE TABLE "LessonAttachment" (
  "id" TEXT NOT NULL PRIMARY KEY,
  "lessonId" TEXT NOT NULL REFERENCES "Lesson"("id") ON DELETE CASCADE,
  "fileName" TEXT NOT NULL,
  "storageKey" TEXT NOT NULL,
  "contentType" TEXT NOT NULL,
  "size" INTEGER NOT NULL,
  "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE "LessonCompletion" (
  "lessonId" TEXT NOT NULL REFERENCES "Lesson"("id") ON DELETE CASCADE,
  "studentId" TEXT NOT NULL REFERENCES "StudentProfile"("id") ON DELETE CASCADE,
  "completedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY ("lessonId", "studentId")
);

CREATE TABLE "Homework" (
  "id" TEXT NOT NULL PRIMARY KEY,
  "batchId" TEXT REFERENCES "Batch"("id") ON DELETE SET NULL,
  "title" TEXT NOT NULL,
  "description" TEXT NOT NULL,
  "type" "HomeworkType" NOT NULL,
  "dueAt" TIMESTAMP(3) NOT NULL,
  "fen" TEXT,
  "pgn" TEXT,
  "attachmentKey" TEXT,
  "createdById" TEXT NOT NULL,
  "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  "updatedAt" TIMESTAMP(3) NOT NULL
);

CREATE TABLE "HomeworkTarget" (
  "homeworkId" TEXT NOT NULL REFERENCES "Homework"("id") ON DELETE CASCADE,
  "studentId" TEXT NOT NULL REFERENCES "StudentProfile"("id") ON DELETE CASCADE,
  PRIMARY KEY ("homeworkId", "studentId")
);

CREATE TABLE "HomeworkSubmission" (
  "id" TEXT NOT NULL PRIMARY KEY,
  "homeworkId" TEXT NOT NULL REFERENCES "Homework"("id") ON DELETE CASCADE,
  "studentId" TEXT NOT NULL REFERENCES "StudentProfile"("id") ON DELETE CASCADE,
  "status" "HomeworkStatus" NOT NULL DEFAULT 'SUBMITTED',
  "answerText" TEXT,
  "fileKey" TEXT,
  "coachRemarks" TEXT,
  "submittedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  "reviewedAt" TIMESTAMP(3),
  UNIQUE ("homeworkId", "studentId")
);

CREATE TABLE "StudentReport" (
  "id" TEXT NOT NULL PRIMARY KEY,
  "studentId" TEXT NOT NULL REFERENCES "StudentProfile"("id") ON DELETE CASCADE,
  "coachId" TEXT NOT NULL REFERENCES "CoachProfile"("id") ON DELETE RESTRICT,
  "month" INTEGER NOT NULL,
  "year" INTEGER NOT NULL,
  "rating" INTEGER NOT NULL,
  "attendancePercent" DOUBLE PRECISION NOT NULL,
  "homeworkPercent" DOUBLE PRECISION NOT NULL,
  "worksheetsCompleted" INTEGER NOT NULL DEFAULT 0,
  "tournamentsPlayed" INTEGER NOT NULL DEFAULT 0,
  "strengths" TEXT NOT NULL,
  "weakAreas" TEXT NOT NULL,
  "coachRemarks" TEXT NOT NULL,
  "parentSummary" TEXT NOT NULL,
  "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  "updatedAt" TIMESTAMP(3) NOT NULL,
  UNIQUE ("studentId", "month", "year")
);

CREATE TABLE "FeeRecord" (
  "id" TEXT NOT NULL PRIMARY KEY,
  "studentId" TEXT NOT NULL REFERENCES "StudentProfile"("id") ON DELETE CASCADE,
  "month" INTEGER NOT NULL,
  "year" INTEGER NOT NULL,
  "amountDue" DECIMAL(10,2) NOT NULL,
  "amountPaid" DECIMAL(10,2) NOT NULL DEFAULT 0,
  "status" "FeeStatus" NOT NULL DEFAULT 'PENDING',
  "dueAt" TIMESTAMP(3) NOT NULL,
  "reminderSentAt" TIMESTAMP(3),
  "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  "updatedAt" TIMESTAMP(3) NOT NULL,
  UNIQUE ("studentId", "month", "year")
);

CREATE TABLE "Payment" (
  "id" TEXT NOT NULL PRIMARY KEY,
  "feeRecordId" TEXT NOT NULL REFERENCES "FeeRecord"("id") ON DELETE CASCADE,
  "amount" DECIMAL(10,2) NOT NULL,
  "method" TEXT NOT NULL,
  "reference" TEXT,
  "paidAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  "recordedById" TEXT NOT NULL
);

CREATE TABLE "Notification" (
  "id" TEXT NOT NULL PRIMARY KEY,
  "userId" TEXT NOT NULL REFERENCES "User"("id") ON DELETE CASCADE,
  "type" "NotificationType" NOT NULL,
  "title" TEXT NOT NULL,
  "body" TEXT NOT NULL,
  "href" TEXT,
  "readAt" TIMESTAMP(3),
  "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE "ClassroomRoom" (
  "id" TEXT NOT NULL PRIMARY KEY,
  "batchId" TEXT NOT NULL REFERENCES "Batch"("id") ON DELETE CASCADE,
  "code" TEXT NOT NULL UNIQUE,
  "title" TEXT NOT NULL,
  "isActive" BOOLEAN NOT NULL DEFAULT true,
  "chatMuted" BOOLEAN NOT NULL DEFAULT false,
  "startsAt" TIMESTAMP(3),
  "endedAt" TIMESTAMP(3),
  "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  "updatedAt" TIMESTAMP(3) NOT NULL
);

CREATE TABLE "RoomMessage" (
  "id" TEXT NOT NULL PRIMARY KEY,
  "roomId" TEXT NOT NULL REFERENCES "ClassroomRoom"("id") ON DELETE CASCADE,
  "userId" TEXT NOT NULL REFERENCES "User"("id") ON DELETE CASCADE,
  "body" TEXT NOT NULL,
  "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE "RoomEvent" (
  "id" TEXT NOT NULL PRIMARY KEY,
  "roomId" TEXT NOT NULL REFERENCES "ClassroomRoom"("id") ON DELETE CASCADE,
  "coachId" TEXT REFERENCES "CoachProfile"("id") ON DELETE SET NULL,
  "userId" TEXT,
  "type" TEXT NOT NULL,
  "payload" JSONB,
  "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE "GameRecord" (
  "id" TEXT NOT NULL PRIMARY KEY,
  "studentId" TEXT NOT NULL REFERENCES "StudentProfile"("id") ON DELETE CASCADE,
  "opponent" TEXT,
  "playedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  "result" TEXT NOT NULL,
  "pgn" TEXT NOT NULL,
  "fen" TEXT,
  "coachComments" TEXT,
  "externalUrl" TEXT,
  "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  "updatedAt" TIMESTAMP(3) NOT NULL
);

CREATE TABLE "PuzzleProgress" (
  "id" TEXT NOT NULL PRIMARY KEY,
  "studentId" TEXT NOT NULL REFERENCES "StudentProfile"("id") ON DELETE CASCADE,
  "puzzleKey" TEXT NOT NULL,
  "topic" TEXT NOT NULL,
  "attempts" INTEGER NOT NULL DEFAULT 0,
  "solved" BOOLEAN NOT NULL DEFAULT false,
  "lastTriedAt" TIMESTAMP(3),
  "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  "updatedAt" TIMESTAMP(3) NOT NULL,
  UNIQUE ("studentId", "puzzleKey")
);

CREATE INDEX "StudentProfile_studentCode_idx" ON "StudentProfile"("studentCode");
CREATE INDEX "Batch_code_idx" ON "Batch"("code");
