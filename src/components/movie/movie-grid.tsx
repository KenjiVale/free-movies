import type { TmdbMovie } from "@/lib/tmdb/schemas";
import { MovieCard } from "./movie-card";
export function MovieGrid({ movies }: { movies: TmdbMovie[] }) { return <div className="grid grid-cols-2 gap-x-4 gap-y-7 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6">{movies.map((movie) => <MovieCard key={movie.id} movie={movie} />)}</div>; }
