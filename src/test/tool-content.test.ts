import { describe, expect, it } from "vitest"
import { pages } from "@/config/pages"
import { getToolGuide, toolGuides } from "@/config/tool-content"

describe("Tool guides", () => {
  it("provides a substantive guide for every tool shown on every content page", () => {
    const titles = Object.values(pages).flatMap((page) => page.tools)

    expect(titles).toHaveLength(79)
    for (const title of titles) {
      expect(toolGuides[title], `Missing guide for ${title}`).toBeDefined()
      expect(getToolGuide(title).steps.length, `Not enough guidance for ${title}`).toBeGreaterThanOrEqual(3)
    }
  })
})
