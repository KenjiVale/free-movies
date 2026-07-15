import "server-only";
import { getEnv } from "@/lib/env";
import { categoryEndpoints } from "./endpoints";
import { movieDetailSchema, movieListSchema, type TmdbMovie, type TmdbMovieDetail } from "./schemas";
import type { MovieCategory } from "./types";

const API = "https://api.themoviedb.org/3";

async function tmdbFetch<T>(path: string, schema: { parse(value: unknown): T }, params?: Record<string, string>) {
  const { TMDB_ACCESS_TOKEN } = getEnv();
  const url = new URL(`${API}${path}`);
  Object.entries(params ?? {}).forEach(([key, value]) => url.searchParams.set(key, value));
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 8_000);
  try {
    const response = await fetch(url, { headers: { Authorization: `Bearer ${TMDB_ACCESS_TOKEN}`, accept: "application/json" }, next: { revalidate: 3_600 }, signal: controller.signal });
    if (!response.ok) {
      if (response.status === 404) return null;
      throw new Error("Layanan metadata film sedang tidak tersedia.");
    }
    return schema.parse(await response.json());
  } catch (error) {
    if (error instanceof Error && error.name === "AbortError") throw new Error("Permintaan TMDB terlalu lama.");
    throw error;
  } finally { clearTimeout(timeout); }
}

export async function getMovies(category: MovieCategory): Promise<TmdbMovie[]> {
  const data = await tmdbFetch(categoryEndpoints[category], movieListSchema);
  return data?.results ?? [];
}
export async function searchMovies(query: string): Promise<TmdbMovie[]> {
  if (!query.trim()) return [];
  const data = await tmdbFetch("/search/movie", movieListSchema, { query: query.trim(), include_adult: "false" });
  return data?.results ?? [];
}
export async function getMovie(id: number): Promise<TmdbMovieDetail | null> { return tmdbFetch(`/movie/${id}`, movieDetailSchema); }
export async function getRecommendations(id: number): Promise<TmdbMovie[]> {
  const data = await tmdbFetch(`/movie/${id}/recommendations`, movieListSchema);
  return data?.results ?? [];
}
