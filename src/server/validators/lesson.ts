import { z } from "zod";

export const lessonSchema = z.object({
  batchId: z.string().optional(),
  title: z.string().min(3),
  description: z.string().min(3),
  category: z.enum(["OPENING", "MIDDLEGAME", "ENDGAME", "TACTICS", "STRATEGY"]),
  difficulty: z.enum(["BEGINNER", "INTERMEDIATE", "ADVANCED"]),
  fen: z.string().optional(),
  pgn: z.string().optional(),
  videoUrl: z.string().url().optional(),
  notes: z.string().optional(),
  published: z.boolean().default(false)
});
