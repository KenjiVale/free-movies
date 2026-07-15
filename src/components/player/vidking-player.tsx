"use client";
import Link from "next/link";
import { ArrowLeft, LoaderCircle, RotateCcw } from "lucide-react";
import { useState } from "react";

export function VidkingPlayer({ id, title }: { id: number; title: string }) {
  const [loading, setLoading] = useState(true);
  const [playerKey, setPlayerKey] = useState(0);
  function reloadPlayer() { setLoading(true); setPlayerKey((key) => key + 1); }
  return <section className="mx-auto max-w-6xl px-4 py-8 sm:px-6"><div className="mb-5 flex flex-wrap items-center justify-between gap-3"><Link href={`/movie/${id}`} className="inline-flex items-center gap-2 text-sm text-zinc-300 hover:text-white"><ArrowLeft className="size-4"/>Kembali ke detail</Link><button type="button" onClick={reloadPlayer} className="inline-flex items-center gap-2 rounded-lg bg-white/10 px-3 py-2 text-sm font-medium text-white transition-colors hover:bg-white/20 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-500"><RotateCcw className="size-4"/>Muat ulang player</button></div><h1 className="mb-5 text-xl font-semibold text-white">{title}</h1><div className="relative aspect-video overflow-hidden rounded-xl bg-black shadow-2xl">{loading && <div className="absolute inset-0 z-10 flex items-center justify-center gap-2 text-sm text-zinc-400"><LoaderCircle className="size-5 animate-spin"/>Memuat player…</div>}<iframe key={playerKey} title={`Player ${title}`} src={`https://www.vidking.net/embed/movie/${id}?autoPlay=true&color=e50914`} className="relative z-20 size-full" allow="autoplay; fullscreen; picture-in-picture" allowFullScreen onLoad={() => setLoading(false)} /></div><p className="mt-4 text-xs leading-5 text-zinc-500">Player disediakan oleh layanan pihak ketiga. Ketersediaan, iklan, dan isi player berada di luar kendali aplikasi ini.</p></section>;
}
