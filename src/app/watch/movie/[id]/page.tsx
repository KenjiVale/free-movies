import { notFound } from "next/navigation";
import { VidkingPlayer } from "@/components/player/vidking-player";
import { getMovie } from "@/lib/tmdb/client";
export const dynamic = "force-dynamic";
export default async function WatchMoviePage({ params }: { params: Promise<{ id: string }> }) { const { id: rawId } = await params; if (!/^\d+$/.test(rawId)) notFound(); const movie = await getMovie(Number(rawId)); if (!movie) notFound(); return <main><VidkingPlayer id={movie.id} title={movie.title}/></main>; }
