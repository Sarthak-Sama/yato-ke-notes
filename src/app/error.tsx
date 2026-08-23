"use client";

import { SiteShell } from "@/components/site-shell";

export default function ErrorPage({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <SiteShell>
      <main className="mx-auto w-full max-w-2xl px-5 pt-20 text-center sm:px-8">
        <section className="rotate-[-0.25deg] border-2 border-[var(--line)] bg-[var(--sheet)] p-7 shadow-[8px_8px_0_var(--shadow)] sm:p-10">
          <p className="font-mono text-[10px] font-black uppercase tracking-[0.22em] text-[var(--accent-deep)]">Print failure / Page jammed</p>
          <h1 className="mt-4 font-sans text-5xl font-black uppercase leading-[0.88] tracking-[-0.06em]">The notebook would not open.</h1>
          <p className="mx-auto mt-5 max-w-lg font-mono text-xs leading-5 text-[var(--muted)]">Something interrupted this page. Try opening it again in a moment.</p>
          <button type="button" onClick={reset} className="mt-8 border-2 border-[var(--line)] bg-[var(--ink)] px-5 py-3 font-mono text-xs font-black uppercase tracking-[0.14em] text-[var(--inverse)] shadow-[4px_4px_0_var(--accent)] outline-none transition-transform hover:-translate-y-0.5 focus-visible:ring-2 focus-visible:ring-[var(--accent)] focus-visible:ring-offset-4 focus-visible:ring-offset-[var(--paper)] active:translate-y-0">Try again</button>
        </section>
      </main>
    </SiteShell>
  );
}
