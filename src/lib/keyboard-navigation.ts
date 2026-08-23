export type EditorTab = "write" | "preview";

export function editorTabForKey(current: EditorTab, key: string): EditorTab | null {
  if (key === "Home") return "write";
  if (key === "End") return "preview";
  if (key === "ArrowLeft" || key === "ArrowUp") return current === "write" ? "preview" : "write";
  if (key === "ArrowRight" || key === "ArrowDown") return current === "write" ? "preview" : "write";
  return null;
}

export function wrappedDialogFocusIndex(activeIndex: number, focusableCount: number, shiftKey: boolean): number | null {
  if (focusableCount === 0) return null;
  if (shiftKey && activeIndex <= 0) return focusableCount - 1;
  if (!shiftKey && (activeIndex === focusableCount - 1 || activeIndex === -1)) return 0;
  return null;
}

export function shouldCloseDialogForKey(key: string): boolean {
  return key === "Escape";
}
