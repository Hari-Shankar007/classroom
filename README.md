# EduChess Classroom

Production-oriented full-stack scaffold for a chess academy classroom platform.

## Project Architecture

```txt
src/app
  (auth)/login                 credentials login
  (dashboard)                  protected dashboards and product pages
  api/*                        REST route handlers by module
src/components                 dashboard shell, shadcn-style UI, charts, chess board
src/lib                        auth, Prisma client, utilities, demo view data
src/server
  services                     database service layer
  validators                   Zod request contracts
  http.ts                      role guards, pagination, error responses
  storage.ts                   local storage abstraction, S3-ready interface
prisma
  schema.prisma                full domain model
  seed.ts                      test accounts and sample academy data
  migrations/*                 SQL migration baseline note
server/socket-server.ts        standalone Socket.IO classroom server
```

## Prisma Schema

The schema in `prisma/schema.prisma` includes:

- Users and role-based profiles: `User`, `StudentProfile`, `ParentProfile`, `CoachProfile`
- Classroom setup: `Batch`, `BatchCoach`, `BatchMembership`, `ClassSession`
- Learning operations: `Attendance`, `Lesson`, `LessonAttachment`, `LessonCompletion`, `Homework`, `HomeworkSubmission`
- Academy records: `StudentReport`, `FeeRecord`, `Payment`, `Notification`
- Chess/live tools: `ClassroomRoom`, `RoomMessage`, `RoomEvent`, `GameRecord`, `PuzzleProgress`
- Enums for user role, attendance, homework, fees, difficulty, lesson categories, and notifications

## Backend Modules

Route handlers live under `src/app/api`:

- `auth/[...nextauth]` for NextAuth credentials sessions
- `students` and `students/[id]` for directory CRUD, archive, search, pagination
- `batches` and `batches/[id]` for classroom management and invite codes
- `attendance` for class attendance marking and analytics
- `lessons` and `lessons/[id]` for FEN/PGN lessons and materials
- `homework` for assignment creation and student submission
- `reports` for monthly progress report upserts and listings
- `fees` for fee records and payment recording
- `notifications` for role-aware notification center data
- `rooms` for live classroom room metadata

Business logic is intentionally kept in `src/server/services/*`, while request validation is in `src/server/validators/*`.

## Frontend Pages

Implemented App Router pages:

- `/login`
- `/admin`, `/coach`, `/student`, `/parent`
- `/students`, `/students/[id]`
- `/batches`, `/batches/[id]`
- `/attendance`
- `/lessons`, `/lessons/[id]`
- `/homework`
- `/reports`
- `/fees`
- `/classroom/[code]`
- `/settings`

The UI includes a responsive sidebar/mobile nav, dark/light mode, cards, mobile-usable tables, Recharts analytics, a printable report layout, WhatsApp reminders, CSV action affordances, loading/empty UI primitives, and a FEN-rendered chess position component.

## Setup

1. Install dependencies:

```bash
npm install
```

2. Create `.env`:

```bash
cp .env.example .env
```

3. Set `DATABASE_URL` to PostgreSQL from local Docker, Railway, Supabase, or another Postgres host.

4. Generate Prisma and run migrations:

```bash
npm run prisma:generate
npm run prisma:migrate
```

5. Seed sample accounts:

```bash
npm run prisma:seed
```

6. Start the Next.js app:

```bash
npm run dev
```

7. In another terminal, start realtime classroom events:

```bash
npm run socket
```

## Test Accounts

- Super Admin: `admin@educhess.test` / `Admin@1234`
- Coach: `coach@educhess.test` / `Coach@1234`
- Student: `student@educhess.test` / `Student@1234`
- Parent: `parent@educhess.test` / `Parent@1234`

## Deployment Notes

- Vercel: deploy the Next.js app and set `DATABASE_URL`, `NEXTAUTH_URL`, and `NEXTAUTH_SECRET`.
- Railway/Fly.io/Render: run `server/socket-server.ts` as a separate Socket.IO service.
- Supabase/Railway Postgres: run `npm run prisma:deploy` during deployment.
- Storage: the `StorageDriver` interface is local-first and can be replaced with S3-compatible object storage without changing lesson/homework/report modules.

## Future Improvements

- Replace demo page data with server components querying Prisma by session role.
- Add row-level ownership filters for parent/student API reads.
- Persist Socket.IO room messages/events through authenticated socket middleware.
- Add Playwright and API integration tests.
- Implement real file uploads with signed S3 URLs.
- Add PDF generation for report downloads and bulk CSV export endpoints.
