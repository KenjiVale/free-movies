"use client";
import Link from "next/link";
import { Search } from "lucide-react";
import { useRouter, useSearchParams } from "next/navigation";
import { FormEvent, useEffect, useState } from "react";

export function Navbar() {
  const router = useRouter(); const searchParams = useSearchParams(); const [query, setQuery] = useState(searchParams.get("q") ?? "");
  useEffect(() => { const timer = setTimeout(() => { const clean = query.trim(); if (clean.length >= 2) router.replace(`/search?q=${encodeURIComponent(clean)}`); }, 450); return () => clearTimeout(timer); }, [query, router]);
  function submit(event: FormEvent) { event.preventDefault(); const clean = query.trim(); if (clean) router.push(`/search?q=${encodeURIComponent(clean)}`); }
  return <header className="sticky top-0 z-50 border-b border-white/10 bg-zinc-950/90 backdrop-blur"><nav className="mx-auto flex h-16 max-w-7xl items-center gap-5 px-4 sm:px-6"><Link href="/" className="shrink-0 text-lg font-bold tracking-tight text-white">CINEMA<span className="text-red-500">LOCAL</span></Link><form onSubmit={submit} className="ml-auto flex w-full max-w-xs items-center rounded-md border border-white/15 bg-white/5 px-3 focus-within:border-red-500"><Search className="size-4 text-zinc-400"/><label className="sr-only" htmlFor="movie-search">Cari film</label><input id="movie-search" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Cari film..." className="h-10 w-full bg-transparent px-2 text-sm text-white outline-none placeholder:text-zinc-500" /></form></nav></header>;
}
