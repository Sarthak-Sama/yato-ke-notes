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
        className="rounded-sm font-sans text-[11px] font-bold uppercase tracking-[0.14em] text-[#934833] underline decoration-[#b1816d] underline-offset-4 outline-none hover:text-[#6f2f20] focus-visible:ring-2 focus-visible:ring-[#8b4e32]"
      >
        Delete
      </button>
      {open ? (
        <div className="fixed inset-0 z-50 grid place-items-center bg-[#272b27]/50 px-5" onMouseDown={(event) => event.target === event.currentTarget && close()}>
          <section
            ref={dialogRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby={`delete-${id}`}
            aria-describedby={`delete-description-${id}`}
            onKeyDown={containFocus}
            className="w-full max-w-md rotate-[-0.2deg] border border-[#696f60] bg-[#f4efe2] p-6 shadow-[7px_8px_0_rgba(43,47,42,0.2)] sm:p-8"
          >
            <p className="font-sans text-[10px] font-bold uppercase tracking-[0.2em] text-[#934833]">Permanent action</p>
            <h2 id={`delete-${id}`} className="mt-3 text-2xl font-semibold tracking-[-0.025em]">Delete “{title}”?</h2>
            <p id={`delete-description-${id}`} className="mt-4 leading-7 text-[#5c6258]">This cannot be undone. Type <strong className="font-sans text-sm text-[#3a4038]">DELETE</strong> to confirm.</p>
            <label htmlFor={`confirmation-${id}`} className="sr-only">Type DELETE to confirm</label>
            <input
              id={`confirmation-${id}`}
              value={confirmation}
              onChange={(event) => setConfirmation(event.target.value)}
              autoFocus
              className="mt-5 w-full rounded-sm border border-[#747b68]/60 bg-[#faf6ec] px-4 py-3 font-sans text-base outline-none focus:border-[#8b4e32] focus:ring-2 focus:ring-[#8b4e32]/40"
            />
            <p aria-live="polite" className="mt-2 min-h-5 font-sans text-sm text-[#913f2c]">{error}</p>
            <div className="mt-5 flex justify-end gap-3">
              <button type="button" onClick={close} className="rounded-sm border border-[#777d6c]/55 px-4 py-2.5 font-sans text-xs font-bold uppercase tracking-[0.12em] outline-none hover:bg-[#e7e1d3] focus-visible:ring-2 focus-visible:ring-[#8b4e32]">Cancel</button>
              <button
                type="button"
                onClick={remove}
                disabled={confirmation !== "DELETE" || pending}
                className="rounded-sm bg-[#843f2d] px-4 py-2.5 font-sans text-xs font-bold uppercase tracking-[0.12em] text-white outline-none hover:bg-[#6f3425] focus-visible:ring-2 focus-visible:ring-[#8b4e32] focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-45"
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
