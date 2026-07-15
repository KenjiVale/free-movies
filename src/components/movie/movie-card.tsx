import Image from "next/image";
import Link from "next/link";
import { Star } from "lucide-react";
import type { TmdbMovie } from "@/lib/tmdb/schemas";
import { formatYear, tmdbImage } from "@/lib/utils";

export function MovieCard({ movie }: { movie: TmdbMovie }) {
  const poster = tmdbImage(movie.poster_path, "w342");
  return <Link href={`/movie/${movie.id}`} className="group block min-w-36 sm:min-w-44"><div className="relative aspect-[2/3] overflow-hidden rounded-lg bg-zinc-800 shadow-lg"><>{poster ? <Image src={poster} alt={`Poster ${movie.title}`} fill sizes="(max-width: 640px) 144px, 176px" className="object-cover transition duration-200 group-hover:scale-105" /> : <div className="flex h-full items-center justify-center p-3 text-center text-sm text-zinc-500">Poster tidak tersedia</div>}</></div><h3 className="mt-2 truncate text-sm font-medium text-white">{movie.title}</h3><p className="flex items-center gap-1 text-xs text-zinc-400"><span>{formatYear(movie.release_date)}</span><Star className="size-3 fill-amber-400 text-amber-400" />{movie.vote_average.toFixed(1)}</p></Link>;
}
