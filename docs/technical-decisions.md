# Technical decisions

## Packages validated through Context7

| Package | Verified use |
| --- | --- |
| Next.js (current stable, App Router) | Async `params`, server components, `fetch` revalidation, and restrictive `images.remotePatterns`. |
| Tailwind CSS v4 | `@import "tailwindcss"` in global CSS and `@tailwindcss/postcss` PostCSS plugin. |
| Zod v4 | `safeParse` for environment variables and `parse` for untrusted TMDB JSON. |
| shadcn/ui | Current CLI guidance and Button source pattern; this project includes the generated, local Button component so it remains customizable. |

Lucide React is used only for SVG icons. Vitest is limited to a small utility test. No global state manager was added because server-rendered pages and URL search state cover the needed state.

## Data and security

TMDB requests only run in server modules (`server-only`) and use `TMDB_ACCESS_TOKEN` from the server environment. Responses are validated with Zod. Requests time out after eight seconds, non-2xx responses become safe errors, and successful requests revalidate hourly.

Vidking is embedded as its documented third-party iframe only. The application does not inspect streams, extract URLs, or bypass source protections.
