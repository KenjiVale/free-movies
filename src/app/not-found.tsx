import Link from "next/link";
export default function NotFound() { return <main className="mx-auto max-w-xl px-4 py-24 text-center"><p className="text-red-400">404</p><h1 className="mt-2 text-2xl font-bold">Film tidak ditemukan</h1><Link href="/" className="mt-6 inline-block text-red-400 hover:underline">Kembali ke beranda</Link></main>; }
