"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { deletePost } from "@/app/actions/posts";
import { shouldCloseDialogForKey, wrappedDialogFocusIndex } from "@/lib/keyboard-navigation";

export function DeletePostButton({ id, title }: { id: string; title: string }) {
  const router = useRouter();
  const triggerRef = useRef<HTMLButtonElement>(null);
  const dialogRef = useRef<HTMLElement>(null);
  const [open, setOpen] = useState(false);
  const [confirmation, setConfirmation] = useState("");
  const [error, setError] = useState("");
  const [pending, setPending] = useState(false);

  const close = useCallback(() => {
    if (pending) return;
    setOpen(false);
    setConfirmation("");
    setError("");
    window.requestAnimationFrame(() => triggerRef.current?.focus());
  }, [pending]);

  useEffect(() => {
    if (!open) return;

    function handleDocumentKeyDown(event: KeyboardEvent) {
      if (shouldCloseDialogForKey(event.key)) {
        event.preventDefault();
        close();
      }
    }

    document.addEventListener("keydown", handleDocumentKeyDown);
    return () => document.removeEventListener("keydown", handleDocumentKeyDown);
  }, [close, open]);

  function containFocus(event: React.KeyboardEvent<HTMLElement>) {
    if (event.key !== "Tab" || !dialogRef.current) return;

    const focusable = Array.from(
      dialogRef.current.querySelectorAll<HTMLElement>(
        'button:not([disabled]), input:not([disabled]), [href], [tabindex]:not([tabindex="-1"])',
      ),
    );
    const activeIndex = focusable.indexOf(document.activeElement as HTMLElement);
    const nextIndex = wrappedDialogFocusIndex(activeIndex, focusable.length, event.shiftKey);

    if (nextIndex !== null) {
      event.preventDefault();
      focusable[nextIndex]?.focus();
    }
  }

  async function remove() {
    setPending(true);
    setError("");
    try {
      await deletePost(id, confirmation);
      setOpen(false);
      router.refresh();
    } catch {
      setError("The note could not be deleted. Check the confirmation and try again.");
    } finally {
      setPending(false);
    }
  }

  return (
    <>
      <button
        ref={triggerRef}
        type="button"
        onClick={() => setOpen(true)}
        className="font-mono text-[10px] font-black uppercase tracking-[0.14em] text-[var(--accent-deep)] underline decoration-2 underline-offset-4 outline-none hover:bg-[var(--accent)] hover:text-[#111] focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
      >
        Delete
      </button>
      {open ? (
        <div className="fixed inset-0 z-50 grid place-items-center bg-[var(--overlay)] px-5" onMouseDown={(event) => event.target === event.currentTarget && close()}>
          <section
            ref={dialogRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby={`delete-${id}`}
            aria-describedby={`delete-description-${id}`}
            onKeyDown={containFocus}
            className="w-full max-w-md rotate-[-0.35deg] border-2 border-[var(--line)] bg-[var(--sheet)] p-6 shadow-[9px_9px_0_var(--shadow)] sm:p-8"
          >
            <p className="font-mono text-[10px] font-black uppercase tracking-[0.2em] text-[var(--accent-deep)]">Destroy this copy?</p>
            <h2 id={`delete-${id}`} className="mt-3 font-sans text-3xl font-black uppercase leading-none tracking-[-0.045em]">Delete “{title}”?</h2>
            <p id={`delete-description-${id}`} className="mt-5 border-l-4 border-[var(--line)] pl-4 font-mono text-xs leading-5 text-[var(--muted)]">This cannot be undone. Type <strong className="text-[var(--ink)]">DELETE</strong> to confirm.</p>
            <label htmlFor={`confirmation-${id}`} className="sr-only">Type DELETE to confirm</label>
            <input
              id={`confirmation-${id}`}
              value={confirmation}
              onChange={(event) => setConfirmation(event.target.value)}
              autoFocus
              className="mt-5 w-full border-2 border-[var(--line)] bg-[var(--card)] px-4 py-3 font-mono text-base text-[var(--ink)] outline-none focus:ring-2 focus:ring-[var(--accent)]"
            />
            <p aria-live="polite" className="mt-2 min-h-5 font-mono text-xs font-bold text-[var(--accent-deep)]">{error}</p>
            <div className="mt-5 flex justify-end gap-3">
              <button type="button" onClick={close} className="border-2 border-[var(--line)] px-4 py-2.5 font-mono text-xs font-black uppercase tracking-[0.12em] outline-none hover:bg-[var(--ink)] hover:text-[var(--inverse)] focus-visible:ring-2 focus-visible:ring-[var(--accent)]">Cancel</button>
              <button
                type="button"
                onClick={remove}
                disabled={confirmation !== "DELETE" || pending}
                className="border-2 border-[var(--line)] bg-[var(--accent)] px-4 py-2.5 font-mono text-xs font-black uppercase tracking-[0.12em] text-[#111] shadow-[3px_3px_0_var(--shadow)] outline-none hover:-translate-y-0.5 focus-visible:ring-2 focus-visible:ring-[var(--accent)] focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-45"
              >
                {pending ? "Deleting…" : "Delete note"}
              </button>
            </div>
          </section>
        </div>
      ) : null}
    </>
  );
}
