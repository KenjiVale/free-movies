import Image from "next/image";
import Link from "next/link";
import { Play } from "lucide-react";
import { Button } from "@/components/ui/button";
import { MovieRow } from "@/components/movie/movie-row";
import { getMovies } from "@/lib/tmdb/client";
import { tmdbImage } from "@/lib/utils";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const [trending, popular, topRated, nowPlaying] = await Promise.all([getMovies("trending"), getMovies("popular"), getMovies("top-rated"), getMovies("now-playing")]);
  const hero = popular[0] ?? trending[0]; const backdrop = hero && tmdbImage(hero.backdrop_path, "w1280");
  return <main>{hero && <section className="relative isolate min-h-[430px] overflow-hidden border-b border-white/10"><div className="absolute inset-0 -z-20 bg-zinc-900">{backdrop && <Image src={backdrop} alt="" fill priority sizes="100vw" className="object-cover opacity-60" />}</div><div className="absolute inset-0 -z-10 bg-gradient-to-r from-zinc-950 via-zinc-950/70 to-transparent"/><div className="mx-auto flex min-h-[430px] max-w-7xl items-end px-4 pb-12 sm:px-6"><div className="max-w-xl"><p className="mb-3 text-sm font-semibold tracking-widest text-red-400">FILM POPULER</p><h1 className="text-4xl font-bold tracking-tight sm:text-6xl">{hero.title}</h1><p className="mt-4 line-clamp-3 text-sm leading-6 text-zinc-300 sm:text-base">{hero.overview || "Temukan film pilihan dari katalog TMDB."}</p><Button asChild size="lg" className="mt-6"><Link href={`/movie/${hero.id}`}><Play className="size-5 fill-white"/>Lihat detail</Link></Button></div></div></section>}<div className="mx-auto max-w-7xl space-y-10 px-4 py-10 sm:px-6"><MovieRow title="Trending minggu ini" movies={trending}/><MovieRow title="Film populer" movies={popular}/><MovieRow title="Rating tertinggi" movies={topRated}/><MovieRow title="Sedang tayang" movies={nowPlaying}/></div></main>;
}
