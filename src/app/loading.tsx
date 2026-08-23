import { SiteShell } from "@/components/site-shell";

export default function Loading() {
  return (
    <SiteShell>
      <main className="mx-auto w-full max-w-3xl px-5 pt-20 sm:px-8" aria-busy="true" aria-live="polite">
        <span className="sr-only">Opening the notebook…</span>
        <div className="h-3 w-48 animate-pulse bg-[var(--muted)] opacity-60 motion-reduce:animate-none" />
        <div className="mt-6 h-12 w-4/5 animate-pulse bg-[var(--ink)] opacity-25 motion-reduce:animate-none" />
        <div className="mt-4 h-12 w-2/3 animate-pulse bg-[var(--ink)] opacity-20 motion-reduce:animate-none" />
        <div className="mt-16 space-y-5 border-t-4 border-[var(--line)] pt-9">
          {[1, 2, 3].map((line) => (
            <div key={line} className="border-2 border-[var(--line)] bg-[var(--card)] p-5 shadow-[4px_4px_0_var(--shadow)]">
              <div className="h-3 w-32 animate-pulse bg-[var(--muted)] opacity-50 motion-reduce:animate-none" />
              <div className="mt-4 h-7 w-3/5 animate-pulse bg-[var(--ink)] opacity-20 motion-reduce:animate-none" />
            </div>
          ))}
        </div>
      </main>
    </SiteShell>
  );
}
