"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { createPost, updatePost } from "@/app/actions/posts";
import { SafeMarkdown } from "@/components/safe-markdown";
import {
  createDraftAutosaveController,
  isDraftNewer,
  loadStoredEditorDraft,
  removeStoredEditorDraft,
  writeStoredEditorDraft,
  type EditorDraft,
} from "@/lib/editor-draft";
import { editorTabForKey, type EditorTab } from "@/lib/keyboard-navigation";

type MarkdownEditorProps = {
  mode: "create" | "edit";
  postId?: string;
  initialTitle?: string;
  initialExcerpt?: string;
  initialMarkdown?: string;
  serverUpdatedAt?: number;
};

export function MarkdownEditor({
  mode,
  postId,
  initialTitle = "",
  initialExcerpt = "",
  initialMarkdown = "",
  serverUpdatedAt = 0,
}: MarkdownEditorProps) {
  const router = useRouter();
  const storageKey = mode === "create" ? "yato-notes:draft:new" : `yato-notes:draft:edit:${postId}`;
  const tabRefs = useRef<Record<EditorTab, HTMLButtonElement | null>>({ write: null, preview: null });
  const [autosaveController] = useState(() => createDraftAutosaveController());
  const [title, setTitle] = useState(initialTitle);
  const [excerpt, setExcerpt] = useState(initialExcerpt);
  const [markdown, setMarkdown] = useState(initialMarkdown);
  const [tab, setTab] = useState<EditorTab>("write");
  const [savedAt, setSavedAt] = useState<number | null>(null);
  const [pendingDraft, setPendingDraft] = useState<EditorDraft | null>(null);
  const [draftReady, setDraftReady] = useState(false);
  const [dirty, setDirty] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    const timeout = window.setTimeout(() => {
      const draft = loadStoredEditorDraft(storageKey, () => window.localStorage);
      if (draft && isDraftNewer(draft, serverUpdatedAt)) {
        setPendingDraft(draft);
      } else if (draft) {
        removeStoredEditorDraft(storageKey, () => window.localStorage);
      }
      setDraftReady(true);
    }, 0);

    return () => window.clearTimeout(timeout);
  }, [serverUpdatedAt, storageKey]);

  useEffect(() => {
    if (!draftReady || pendingDraft || !dirty || submitting) {
      autosaveController.cancel();
      return;
    }

    autosaveController.schedule(() => {
      const draft: EditorDraft = { title, excerpt, markdown, savedAt: Date.now() };
      if (writeStoredEditorDraft(storageKey, draft, () => window.localStorage)) {
        setSavedAt(draft.savedAt);
      }
    }, 650);

    return () => autosaveController.cancel();
  }, [autosaveController, dirty, draftReady, excerpt, markdown, pendingDraft, storageKey, submitting, title]);

  function restoreDraft() {
    if (!pendingDraft) return;
    setTitle(pendingDraft.title);
    setExcerpt(pendingDraft.excerpt);
    setMarkdown(pendingDraft.markdown);
    setSavedAt(pendingDraft.savedAt);
    setDirty(true);
    setPendingDraft(null);
  }

  function discardDraft() {
    removeStoredEditorDraft(storageKey, () => window.localStorage);
    setPendingDraft(null);
    setSavedAt(null);
  }

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    autosaveController.cancel();
    setError("");
    setSubmitting(true);

    try {
      const formData = new FormData();
      formData.set("title", title);
      formData.set("excerpt", excerpt);
      formData.set("markdown", markdown);
      if (mode === "create") {
        await createPost(formData);
      } else if (postId) {
        await updatePost(postId, formData);
      } else {
        throw new Error("A post ID is required to update a note.");
      }
    } catch {
      setError("The note could not be saved. Check each field and try again.");
      setSubmitting(false);
      return;
    }

    autosaveController.complete();
    setDirty(false);
    removeStoredEditorDraft(storageKey, () => window.localStorage);
    router.push("/owner");
    router.refresh();
  }

  const fieldClass = "mt-2 w-full border-2 border-[var(--line)] bg-[var(--card)] px-4 py-3 font-mono text-sm text-[var(--ink)] outline-none placeholder:text-[var(--muted)] focus:ring-2 focus:ring-[var(--accent)] focus:ring-offset-2 focus:ring-offset-[var(--paper)]";

  return (
    <form onSubmit={handleSubmit} className="mt-8">
      {pendingDraft ? (
        <aside className="mb-7 flex rotate-[-0.2deg] flex-col gap-4 border-2 border-[var(--line)] bg-[var(--card)] px-5 py-4 shadow-[4px_4px_0_var(--accent)] sm:flex-row sm:items-center sm:justify-between" aria-live="polite">
          <div>
            <p className="font-mono text-xs font-black uppercase tracking-[0.14em] text-[var(--accent-deep)]">Newer browser draft found</p>
            <p className="mt-1 font-mono text-xs leading-5 text-[var(--muted)]">Restore the copy saved on this device, or discard it and keep this version.</p>
          </div>
          <div className="flex shrink-0 gap-3">
            <button type="button" onClick={discardDraft} className="px-2 py-2 font-mono text-xs font-black uppercase tracking-[0.12em] text-[var(--ink)] underline decoration-2 outline-none hover:text-[var(--accent-deep)] focus-visible:ring-2 focus-visible:ring-[var(--accent)]">Discard</button>
            <button type="button" onClick={restoreDraft} className="border-2 border-[var(--line)] bg-[var(--ink)] px-4 py-2 font-mono text-xs font-black uppercase tracking-[0.12em] text-[var(--inverse)] shadow-[3px_3px_0_var(--accent)] outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] focus-visible:ring-offset-2">Restore draft</button>
          </div>
        </aside>
      ) : null}

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="title" className="font-mono text-[10px] font-black uppercase tracking-[0.18em] text-[var(--ink)]">Title</label>
          <input id="title" name="title" value={title} onChange={(event) => { setTitle(event.target.value); setDirty(true); }} required maxLength={120} className={fieldClass} placeholder="A useful name for this note" />
        </div>
        <div>
          <div className="flex items-baseline justify-between">
            <label htmlFor="excerpt" className="font-mono text-[10px] font-black uppercase tracking-[0.18em] text-[var(--ink)]">Excerpt <span className="font-normal normal-case tracking-normal text-[var(--muted)]">(optional)</span></label>
            <span className="font-mono text-[10px] tabular-nums text-[var(--muted)]">{excerpt.length}/280</span>
          </div>
          <input id="excerpt" name="excerpt" value={excerpt} onChange={(event) => { setExcerpt(event.target.value); setDirty(true); }} maxLength={280} className={fieldClass} placeholder="A short note for the index" />
        </div>
      </div>

      <div className="mt-7 flex border-b-2 border-[var(--line)] md:hidden" role="tablist" aria-label="Editor view">
        {(["write", "preview"] as const).map((value) => (
          <button
            key={value}
            ref={(element) => { tabRefs.current[value] = element; }}
            type="button"
            role="tab"
            id={`${value}-tab`}
            aria-selected={tab === value}
            aria-controls={`${value}-panel`}
            tabIndex={tab === value ? 0 : -1}
            onClick={() => setTab(value)}
            onKeyDown={(event) => {
              const nextTab = editorTabForKey(value, event.key);
              if (!nextTab) return;
              event.preventDefault();
              setTab(nextTab);
              tabRefs.current[nextTab]?.focus();
            }}
            className={`flex-1 border-x-2 border-t-2 border-[var(--line)] px-4 py-3 font-mono text-xs font-black uppercase tracking-[0.14em] outline-none first:border-r-0 focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[var(--accent)] ${tab === value ? "bg-[var(--ink)] text-[var(--inverse)]" : "bg-[var(--card)] text-[var(--ink)] hover:bg-[var(--accent)] hover:text-[#111]"}`}
          >
            {value}
          </button>
        ))}
      </div>

      <div className="mt-0 grid min-h-[34rem] border-2 border-[var(--line)] bg-[var(--sheet)] shadow-[7px_7px_0_var(--shadow)] md:mt-7 md:grid-cols-2">
        <section id="write-panel" role="tabpanel" aria-labelledby="write-tab" aria-label="Write Markdown" className={`${tab === "write" ? "block" : "hidden"} md:block md:border-r-2 md:border-[var(--line)]`}>
          <div className="hidden h-11 items-center border-b-2 border-[var(--line)] bg-[var(--ink)] px-4 font-mono text-[10px] font-black uppercase tracking-[0.18em] text-[var(--inverse)] md:flex">Markdown / Raw plate</div>
          <label htmlFor="markdown" className="sr-only">Markdown body</label>
          <textarea
            id="markdown"
            name="markdown"
            value={markdown}
            onChange={(event) => { setMarkdown(event.target.value); setDirty(true); }}
            required
            spellCheck
            placeholder="Begin with what you noticed…"
            className="min-h-[34rem] w-full resize-y bg-transparent p-5 font-mono text-[0.94rem] leading-7 text-[var(--ink)] outline-none placeholder:italic placeholder:text-[var(--muted)] focus:ring-2 focus:ring-inset focus:ring-[var(--accent)] md:min-h-[calc(34rem-2.75rem)]"
          />
        </section>
        <section id="preview-panel" role="tabpanel" aria-labelledby="preview-tab" aria-label="Markdown preview" className={`${tab === "preview" ? "block" : "hidden"} md:block`}>
          <div className="hidden h-11 items-center border-b-2 border-[var(--line)] bg-[var(--ink)] px-4 font-mono text-[10px] font-black uppercase tracking-[0.18em] text-[var(--inverse)] md:flex">Preview / Test print</div>
          <div className="min-h-[34rem] overflow-auto p-5 md:max-h-[48rem] md:min-h-[calc(34rem-2.75rem)]">
            {markdown.trim() ? <SafeMarkdown markdown={markdown} /> : <p className="mt-0 font-mono text-sm italic leading-7 text-[var(--muted)]">Your rendered note will appear here.</p>}
          </div>
        </section>
      </div>

      <div className="mt-6 flex flex-col-reverse gap-4 sm:flex-row sm:items-center sm:justify-between">
        <p className="font-mono text-[10px] uppercase tracking-[0.08em] text-[var(--muted)]" aria-live="polite">
          {savedAt ? `Draft saved locally at ${new Date(savedAt).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}` : "Drafts save automatically on this device."}
        </p>
        <div className="flex items-center justify-end gap-4">
          <span aria-live="polite" className="font-mono text-xs font-bold text-[var(--accent-deep)]">{error}</span>
          <button
            type="submit"
            disabled={submitting}
            className="border-2 border-[var(--line)] bg-[var(--ink)] px-5 py-3 font-mono text-xs font-black uppercase tracking-[0.14em] text-[var(--inverse)] shadow-[4px_4px_0_var(--accent)] outline-none transition-transform hover:-translate-y-0.5 focus-visible:ring-2 focus-visible:ring-[var(--accent)] focus-visible:ring-offset-4 focus-visible:ring-offset-[var(--paper)] active:translate-y-0 disabled:cursor-wait disabled:opacity-60"
          >
            {submitting ? "Saving…" : mode === "create" ? "Publish note" : "Save changes"}
          </button>
        </div>
      </div>
    </form>
  );
}
