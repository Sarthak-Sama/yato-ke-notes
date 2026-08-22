import { describe, expect, it } from "vitest";
import { createUniqueSlug, slugify } from "@/lib/posts/slug";

describe("slugs", () => {
  it("normalizes titles into URL-safe slugs", () => {
    expect(slugify("  Crème brûlée & Notes! ")).toBe("creme-brulee-notes");
    expect(slugify("日本語")).toBe("post");
  });

  it("increments until it finds an available slug", async () => {
    const existing = new Set(["morning-notes", "morning-notes-2"]);
    await expect(createUniqueSlug("Morning Notes", async (slug) => existing.has(slug))).resolves.toBe("morning-notes-3");
  });
});
