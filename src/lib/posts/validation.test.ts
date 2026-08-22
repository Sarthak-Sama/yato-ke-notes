import { describe, expect, it } from "vitest";
import { postInputSchema } from "@/lib/posts/validation";

describe("postInputSchema", () => {
  it("trims accepted values and turns a blank excerpt into undefined", () => {
    expect(postInputSchema.parse({ title: "  A title  ", excerpt: "   ", markdown: "# Hello" })).toEqual({
      title: "A title",
      excerpt: undefined,
      markdown: "# Hello",
    });
  });

  it("rejects missing required fields and overlong copy", () => {
    expect(() => postInputSchema.parse({ title: "", markdown: "" })).toThrow();
    expect(() => postInputSchema.parse({ title: "a".repeat(121), markdown: "body" })).toThrow();
    expect(() => postInputSchema.parse({ title: "title", excerpt: "a".repeat(281), markdown: "body" })).toThrow();
  });
});
