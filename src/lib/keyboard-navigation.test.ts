import { describe, expect, it } from "vitest";
import { editorTabForKey, shouldCloseDialogForKey, wrappedDialogFocusIndex } from "@/lib/keyboard-navigation";

describe("editor tab keyboard navigation", () => {
  it("supports arrows plus Home and End", () => {
    expect(editorTabForKey("write", "ArrowRight")).toBe("preview");
    expect(editorTabForKey("preview", "ArrowLeft")).toBe("write");
    expect(editorTabForKey("preview", "Home")).toBe("write");
    expect(editorTabForKey("write", "End")).toBe("preview");
    expect(editorTabForKey("write", "Tab")).toBeNull();
  });
});

describe("delete dialog keyboard containment", () => {
  it("wraps Tab and Shift+Tab at the focus boundaries", () => {
    expect(wrappedDialogFocusIndex(2, 3, false)).toBe(0);
    expect(wrappedDialogFocusIndex(0, 3, true)).toBe(2);
    expect(wrappedDialogFocusIndex(1, 3, false)).toBeNull();
    expect(wrappedDialogFocusIndex(-1, 3, false)).toBe(0);
  });

  it("recognizes Escape as the close command", () => {
    expect(shouldCloseDialogForKey("Escape")).toBe(true);
    expect(shouldCloseDialogForKey("Enter")).toBe(false);
  });
});
