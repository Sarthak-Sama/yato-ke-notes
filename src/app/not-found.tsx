import Link from "next/link";
import { SiteShell } from "@/components/site-shell";

export default function NotFound() {
  return (
    <SiteShell>
      <main className="mx-auto w-full max-w-2xl px-5 pt-20 text-center sm:px-8">
        <section className="rotate-[0.2deg] border-2 border-[var(--line)] bg-[var(--sheet)] p-7 shadow-[8px_8px_0_var(--shadow)] sm:p-10">
          <p className="font-mono text-[10px] font-black uppercase tracking-[0.22em] text-[var(--accent-deep)]">404 / Copy missing</p>
          <h1 className="mt-4 font-sans text-5xl font-black uppercase leading-[0.88] tracking-[-0.06em]">This page slipped from the notebook.</h1>
          <p className="mx-auto mt-5 max-w-lg font-mono text-xs leading-5 text-[var(--muted)]">The note may have moved, or perhaps it was never written.</p>
          <Link href="/" className="mt-8 inline-flex border-2 border-[var(--line)] bg-[var(--ink)] px-5 py-3 font-mono text-xs font-black uppercase tracking-[0.14em] text-[var(--inverse)] shadow-[4px_4px_0_var(--accent)] outline-none transition-transform hover:-translate-y-0.5 focus-visible:ring-2 focus-visible:ring-[var(--accent)] focus-visible:ring-offset-4 focus-visible:ring-offset-[var(--paper)] active:translate-y-0">Return to the field log</Link>
        </section>
      </main>
    </SiteShell>
  );
}
