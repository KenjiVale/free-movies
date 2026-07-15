import { describe, expect, it } from "vitest";
import { formatRuntime, formatYear, tmdbImage } from "./utils";

describe("movie utilities", () => {
  it("formats TMDB movie display values", () => {
    expect(formatYear("2025-04-11")).toBe("2025");
    expect(formatRuntime(125)).toBe("2j 5m");
    expect(tmdbImage("/poster.jpg", "w342")).toBe("https://image.tmdb.org/t/p/w342/poster.jpg");
  });
});
