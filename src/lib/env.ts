import "server-only";
import { z } from "zod";

const envSchema = z.object({
  TMDB_ACCESS_TOKEN: z.string().min(1, "TMDB_ACCESS_TOKEN is required"),
  NEXT_PUBLIC_APP_URL: z.string().url().default("http://localhost:3000"),
});

export function getEnv() {
  const result = envSchema.safeParse({
    TMDB_ACCESS_TOKEN: process.env.TMDB_ACCESS_TOKEN,
    NEXT_PUBLIC_APP_URL: process.env.NEXT_PUBLIC_APP_URL,
  });
  if (!result.success) throw new Error("TMDB belum dikonfigurasi. Tambahkan token di .env.local.");
  return result.data;
}
