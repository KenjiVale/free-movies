import type { MovieCategory } from "./types";

export const categoryEndpoints: Record<MovieCategory, string> = {
  trending: "/trending/movie/week", popular: "/movie/popular", "top-rated": "/movie/top_rated", "now-playing": "/movie/now_playing",
};
