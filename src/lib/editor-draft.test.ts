import { afterEach, describe, expect, it, vi } from "vitest";
import {
  createDraftAutosaveController,
  isDraftNewer,
  loadStoredEditorDraft,
  readEditorDraft,
  removeStoredEditorDraft,
  writeStoredEditorDraft,
} from "@/lib/editor-draft";

afterEach(() => vi.useRealTimers());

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

  it("treats unavailable browser storage as non-fatal", () => {
    const unavailableStorage = () => {
      throw new Error("storage disabled");
    };
    const draft = { title: "Field note", excerpt: "", markdown: "Body", savedAt: 42 };

    expect(loadStoredEditorDraft("draft", unavailableStorage)).toBeNull();
    expect(writeStoredEditorDraft("draft", draft, unavailableStorage)).toBe(false);
    expect(removeStoredEditorDraft("draft", unavailableStorage)).toBe(false);
  });

  it("cannot run a queued autosave after mutation completion, even when cleanup fails", () => {
    vi.useFakeTimers();
    const write = vi.fn();
    const controller = createDraftAutosaveController();

    controller.schedule(write, 650);
    controller.complete();
    expect(removeStoredEditorDraft("draft", () => { throw new Error("storage disabled"); })).toBe(false);
    vi.advanceTimersByTime(650);

    expect(write).not.toHaveBeenCalled();
  });
});
