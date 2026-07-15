import type { Metadata } from "next";
import { Suspense } from "react";
import "./globals.css";
import { Navbar } from "@/components/layout/navbar";

export const metadata: Metadata = { title: { default: "CinemaLocal", template: "%s | CinemaLocal" }, description: "Katalog film lokal berbasis metadata TMDB." };
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) { return <html lang="id"><body><Suspense fallback={<div className="h-16 border-b border-white/10"/>}><Navbar /></Suspense>{children}</body></html>; }
