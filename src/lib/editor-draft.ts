export type EditorDraft = {
  title: string;
  excerpt: string;
  markdown: string;
  savedAt: number;
};

export function readEditorDraft(raw: string | null): EditorDraft | null {
  if (!raw) return null;

  try {
    const value: unknown = JSON.parse(raw);
    if (
      typeof value === "object" &&
      value !== null &&
      typeof (value as EditorDraft).title === "string" &&
      typeof (value as EditorDraft).excerpt === "string" &&
      typeof (value as EditorDraft).markdown === "string" &&
      typeof (value as EditorDraft).savedAt === "number"
    ) {
      return value as EditorDraft;
    }
  } catch {
    return null;
  }

  return null;
}

export function isDraftNewer(draft: EditorDraft, serverUpdatedAt: number): boolean {
  return draft.savedAt > serverUpdatedAt;
}
