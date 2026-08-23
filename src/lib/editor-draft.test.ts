import { describe, expect, it } from "vitest";
import { isDraftNewer, readEditorDraft } from "@/lib/editor-draft";

describe("editor draft persistence", () => {
  it("reads a complete browser draft", () => {
    expect(readEditorDraft('{"title":"Field note","excerpt":"Short","markdown":"# Body","savedAt":42}')).toEqual({
      title: "Field note",
      excerpt: "Short",
      markdown: "# Body",
      savedAt: 42,
    });
  });

  it("rejects malformed or incomplete storage values", () => {
    expect(readEditorDraft("not json")).toBeNull();
    expect(readEditorDraft('{"title":"Only a title"}')).toBeNull();
    expect(readEditorDraft(null)).toBeNull();
  });

  it("only offers drafts saved after the server version", () => {
    const draft = { title: "", excerpt: "", markdown: "Changed", savedAt: 101 };
    expect(isDraftNewer(draft, 100)).toBe(true);
    expect(isDraftNewer(draft, 101)).toBe(false);
    expect(isDraftNewer(draft, 102)).toBe(false);
  });
});
