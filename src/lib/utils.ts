import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatYear(date?: string | null) {
  return date ? date.slice(0, 4) : "—";
}

export function formatRuntime(minutes?: number | null) {
  if (!minutes) return "—";
  return `${Math.floor(minutes / 60)}j ${minutes % 60}m`;
}

export function tmdbImage(path: string | null | undefined, size: "w342" | "w500" | "w780" | "w1280" = "w500") {
  return path ? `https://image.tmdb.org/t/p/${size}${path}` : null;
}
