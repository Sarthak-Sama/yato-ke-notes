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

  const fieldClass = "mt-2 w-full rounded-sm border border-[#747b68]/55 bg-[#faf6ec]/75 px-4 py-3 font-sans text-base text-[#292d29] outline-none placeholder:text-[#686d62] focus:border-[#66705b] focus:ring-2 focus:ring-[#8b4e32]/40";

  return (
    <form onSubmit={handleSubmit} className="mt-8">
      {pendingDraft ? (
        <aside className="mb-7 flex flex-col gap-4 border-l-2 border-[#9a654b] bg-[#e8dfcd]/70 px-5 py-4 sm:flex-row sm:items-center sm:justify-between" aria-live="polite">
          <div>
            <p className="font-sans text-xs font-bold uppercase tracking-[0.14em] text-[#75412c]">Newer browser draft found</p>
            <p className="mt-1 text-sm leading-6 text-[#5c6258]">Restore the copy saved on this device, or discard it and keep this version.</p>
          </div>
          <div className="flex shrink-0 gap-3">
            <button type="button" onClick={discardDraft} className="rounded-sm px-2 py-2 font-sans text-xs font-bold uppercase tracking-[0.12em] text-[#62685b] outline-none hover:text-[#343a32] focus-visible:ring-2 focus-visible:ring-[#8b4e32]">Discard</button>
            <button type="button" onClick={restoreDraft} className="rounded-sm border border-[#65705b] bg-[#5a6354] px-4 py-2 font-sans text-xs font-bold uppercase tracking-[0.12em] text-white outline-none hover:bg-[#485143] focus-visible:ring-2 focus-visible:ring-[#8b4e32] focus-visible:ring-offset-2">Restore draft</button>
          </div>
        </aside>
      ) : null}

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="title" className="font-sans text-xs font-bold uppercase tracking-[0.15em] text-[#51594c]">Title</label>
          <input id="title" name="title" value={title} onChange={(event) => { setTitle(event.target.value); setDirty(true); }} required maxLength={120} className={fieldClass} placeholder="A useful name for this note" />
        </div>
        <div>
          <div className="flex items-baseline justify-between">
            <label htmlFor="excerpt" className="font-sans text-xs font-bold uppercase tracking-[0.15em] text-[#51594c]">Excerpt <span className="font-normal normal-case tracking-normal text-[#62685c]">(optional)</span></label>
            <span className="font-sans text-[10px] tabular-nums text-[#62685c]">{excerpt.length}/280</span>
          </div>
          <input id="excerpt" name="excerpt" value={excerpt} onChange={(event) => { setExcerpt(event.target.value); setDirty(true); }} maxLength={280} className={fieldClass} placeholder="A short note for the index" />
        </div>
      </div>

      <div className="mt-7 flex border-b border-[#747b68]/45 md:hidden" role="tablist" aria-label="Editor view">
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
            className={`flex-1 rounded-t-sm px-4 py-3 font-sans text-xs font-bold uppercase tracking-[0.14em] outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#8b4e32] ${tab === value ? "bg-[#4f584b] text-white" : "text-[#596052] hover:bg-[#e5decf]"}`}
          >
            {value}
          </button>
        ))}
      </div>

      <div className="mt-0 grid min-h-[34rem] border border-[#747b68]/45 bg-[#f8f3e7]/60 shadow-[4px_5px_0_rgba(106,107,91,0.12)] md:mt-7 md:grid-cols-2">
        <section id="write-panel" role="tabpanel" aria-labelledby="write-tab" aria-label="Write Markdown" className={`${tab === "write" ? "block" : "hidden"} md:block md:border-r md:border-[#747b68]/45`}>
          <div className="hidden h-11 items-center border-b border-[#747b68]/35 px-4 font-sans text-[10px] font-bold uppercase tracking-[0.18em] text-[#5f6659] md:flex">Markdown</div>
          <label htmlFor="markdown" className="sr-only">Markdown body</label>
          <textarea
            id="markdown"
            name="markdown"
            value={markdown}
            onChange={(event) => { setMarkdown(event.target.value); setDirty(true); }}
            required
            spellCheck
            placeholder="Begin with what you noticed…"
            className="min-h-[34rem] w-full resize-y bg-transparent p-5 font-mono text-[0.94rem] leading-7 text-[#30352f] outline-none placeholder:font-serif placeholder:italic placeholder:text-[#686d62] focus:ring-2 focus:ring-inset focus:ring-[#8b4e32]/45 md:min-h-[calc(34rem-2.75rem)]"
          />
        </section>
        <section id="preview-panel" role="tabpanel" aria-labelledby="preview-tab" aria-label="Markdown preview" className={`${tab === "preview" ? "block" : "hidden"} md:block`}>
          <div className="hidden h-11 items-center border-b border-[#747b68]/35 px-4 font-sans text-[10px] font-bold uppercase tracking-[0.18em] text-[#5f6659] md:flex">Preview</div>
          <div className="min-h-[34rem] overflow-auto p-5 md:max-h-[48rem] md:min-h-[calc(34rem-2.75rem)]">
            {markdown.trim() ? <SafeMarkdown markdown={markdown} /> : <p className="mt-0 italic leading-7 text-[#686d62]">Your rendered note will appear here.</p>}
          </div>
        </section>
      </div>

      <div className="mt-6 flex flex-col-reverse gap-4 sm:flex-row sm:items-center sm:justify-between">
        <p className="font-sans text-xs text-[#5f6659]" aria-live="polite">
          {savedAt ? `Draft saved locally at ${new Date(savedAt).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}` : "Drafts save automatically on this device."}
        </p>
        <div className="flex items-center justify-end gap-4">
          <span aria-live="polite" className="font-sans text-sm text-[#913f2c]">{error}</span>
          <button
            type="submit"
            disabled={submitting}
            className="rounded-sm border border-[#58604f] bg-[#4d5548] px-5 py-3 font-sans text-xs font-bold uppercase tracking-[0.14em] text-[#f7f2e7] shadow-[3px_3px_0_#bdaf95] outline-none transition-transform hover:-translate-y-0.5 focus-visible:ring-2 focus-visible:ring-[#8b4e32] focus-visible:ring-offset-4 focus-visible:ring-offset-[#f2eddf] active:translate-y-0 disabled:cursor-wait disabled:opacity-60"
          >
            {submitting ? "Saving…" : mode === "create" ? "Publish note" : "Save changes"}
          </button>
        </div>
      </div>
    </form>
  );
}
