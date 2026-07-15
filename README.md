# CinemaLocal

Aplikasi katalog dan pemutar film untuk eksperimen lokal. Metadata film berasal dari [TMDB](https://www.themoviedb.org/); pemutaran dilakukan lewat iframe Vidking pihak ketiga.

## Stack

Next.js App Router, TypeScript strict mode, Tailwind CSS v4, shadcn/ui-style local Button, Zod, Lucide React, native `fetch`, dan Vitest.

## Requirements dan konfigurasi

Gunakan Node.js 20.9+ dan npm. Buat akun TMDB, buka **Settings → API**, lalu salin **API Read Access Token**. Jangan gunakan atau commit token asli.

```bash
cp .env.example .env.local
```

Isi `.env.local`:

```env
TMDB_ACCESS_TOKEN=token_bearer_tmdb_anda
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

## Menjalankan aplikasi

```bash
npm install
npm run dev
```

Buka `http://localhost:3000`. Validasi tersedia melalui `npm run lint`, `npm run test`, dan `npm run build`.

## Struktur utama

```text
src/app                 # Halaman App Router
src/components          # layout, movie, player, dan ui
src/lib/tmdb            # client, endpoint, schema, type TMDB
src/lib/env.ts          # validasi environment server
docs/                   # keputusan teknis dan progres
```

## Batasan

TMDB hanya menyuplai metadata. Video ditampilkan langsung melalui iframe third-party; aplikasi ini tidak menyimpan, meng-host, mengunduh, mengurai raw stream, atau melakukan bypass DRM/proteksi akses. Vidking dapat menampilkan iklan dan ketersediaan/stabilitas/kelayakan kontennya berubah di luar kendali aplikasi. Gunakan hanya untuk eksperimen lokal dan pastikan penggunaan Anda mematuhi hukum serta ketentuan layanan yang berlaku.
