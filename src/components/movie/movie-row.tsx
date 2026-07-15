import type { TmdbMovie } from "@/lib/tmdb/schemas";
import { MovieCard } from "./movie-card";
export function MovieRow({ title, movies }: { title: string; movies: TmdbMovie[] }) { if (!movies.length) return null; return <section><h2 className="mb-4 text-xl font-semibold text-white">{title}</h2><div className="scrollbar-none flex gap-3 overflow-x-auto pb-3">{movies.map((movie) => <MovieCard key={movie.id} movie={movie} />)}</div></section>; }
