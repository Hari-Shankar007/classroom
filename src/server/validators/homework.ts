import { z } from "zod";

export const homeworkSchema = z.object({
  batchId: z.string().optional(),
  studentIds: z.array(z.string()).default([]),
  title: z.string().min(3),
  description: z.string().min(3),
  type: z.enum(["WORKSHEET", "PUZZLE_SET", "GAME_ANALYSIS", "PRACTICE_GAME", "VIDEO_WATCH"]),
  dueAt: z.coerce.date(),
  fen: z.string().optional(),
  pgn: z.string().optional(),
  attachmentKey: z.string().optional()
});

export const homeworkSubmissionSchema = z.object({
  homeworkId: z.string(),
  answerText: z.string().optional(),
  fileKey: z.string().optional()
});
