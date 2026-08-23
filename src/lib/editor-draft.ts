export type EditorDraft = {
  title: string;
  excerpt: string;
  markdown: string;
  savedAt: number;
};

type DraftStorage = Pick<Storage, "getItem" | "setItem" | "removeItem">;
type DraftStorageProvider = () => DraftStorage;
type TimeoutHandle = ReturnType<typeof setTimeout>;

export type DraftAutosaveController = {
  cancel(): void;
  complete(): void;
  schedule(callback: () => void, delay: number): void;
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

export function loadStoredEditorDraft(key: string, getStorage: DraftStorageProvider): EditorDraft | null {
  try {
    return readEditorDraft(getStorage().getItem(key));
  } catch {
    return null;
  }
}

export function writeStoredEditorDraft(key: string, draft: EditorDraft, getStorage: DraftStorageProvider): boolean {
  try {
    getStorage().setItem(key, JSON.stringify(draft));
    return true;
  } catch {
    return false;
  }
}

export function removeStoredEditorDraft(key: string, getStorage: DraftStorageProvider): boolean {
  try {
    getStorage().removeItem(key);
    return true;
  } catch {
    return false;
  }
}

export function createDraftAutosaveController(
  scheduleTimeout: (callback: () => void, delay: number) => TimeoutHandle = setTimeout,
  cancelTimeout: (handle: TimeoutHandle) => void = clearTimeout,
): DraftAutosaveController {
  let timeout: TimeoutHandle | null = null;
  let completed = false;

  function cancel() {
    if (timeout !== null) {
      cancelTimeout(timeout);
      timeout = null;
    }
  }

  return {
    cancel,
    complete() {
      completed = true;
      cancel();
    },
    schedule(callback, delay) {
      if (completed) return;
      cancel();
      timeout = scheduleTimeout(() => {
        timeout = null;
        if (!completed) callback();
      }, delay);
    },
  };
}
