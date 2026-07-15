import { z } from "zod";

const movieSchema = z.object({
  id: z.number().int().positive(), title: z.string(), original_title: z.string().optional(),
  overview: z.string().default(""), poster_path: z.string().nullable().optional(), backdrop_path: z.string().nullable().optional(),
  release_date: z.string().nullable().optional(), vote_average: z.number().default(0),
});

export const movieListSchema = z.object({ results: z.array(movieSchema) });
export const movieDetailSchema = movieSchema.extend({
  runtime: z.number().nullable().optional(),
  genres: z.array(z.object({ id: z.number(), name: z.string() })).default([]),
  production_companies: z.array(z.object({ id: z.number(), name: z.string(), logo_path: z.string().nullable().optional() })).default([]),
});
export type TmdbMovie = z.infer<typeof movieSchema>;
export type TmdbMovieDetail = z.infer<typeof movieDetailSchema>;
