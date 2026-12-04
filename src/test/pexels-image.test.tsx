import { render, within } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { PexelsImage } from "@/components/smart/PexelsImage";

const photoCases = [
  ["pregnant African woman belly", "/images/pexels/7707312.jpg"],
  ["African couple happy together", "/images/pexels/7707312.jpg"],
  ["pregnant African woman silhouette", "/images/pexels/11280550.jpg"],
  ["African family happy together", "/images/pexels/11280543.jpg"],
  ["calendar date circled red", "/images/pexels/11280558.jpg"],
  ["baby smiling crawling", "/images/pexels/11277640.jpg"],
  ["newborn African baby sleeping", "/images/pexels/35139806.jpg"],
  ["African father holding baby", "/images/pexels/35747234.jpg"],
  ["traditional African attire", "/images/pexels/34736769.jpg"],
  ["ambulance emergency", "/images/pexels/28123710.jpg"],
  ["hospital nurses Africa", "/images/pexels/19357673.jpg"],
  ["baby clothes and toys", "/images/pexels/4964280.jpg"],
  ["African mother working on laptop with baby", "/images/pexels/20068076.jpg"],
] as const;

describe("PexelsImage", () => {
  it("uses bundled photos for known queries without calling the remote image API", () => {
    const fetchSpy = vi.spyOn(globalThis, "fetch");

    for (const [query, src] of photoCases) {
      const { container, unmount } = render(<PexelsImage query={query} alt="Local photo" />);
      expect(within(container).getByRole("img")).toHaveAttribute("src", src);
      unmount();
    }

    expect(fetchSpy).not.toHaveBeenCalled();
  });
});
