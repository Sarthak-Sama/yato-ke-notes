import { SiteShell } from "@/components/site-shell";

export default function Loading() {
  return (
    <SiteShell>
      <main className="mx-auto w-full max-w-3xl px-5 pt-20 sm:px-8" aria-busy="true" aria-live="polite">
        <span className="sr-only">Opening the notebook…</span>
        <div className="h-3 w-48 animate-pulse rounded bg-[#a8ab99]/45 motion-reduce:animate-none" />
        <div className="mt-6 h-12 w-4/5 animate-pulse rounded bg-[#949887]/30 motion-reduce:animate-none" />
        <div className="mt-4 h-12 w-2/3 animate-pulse rounded bg-[#949887]/25 motion-reduce:animate-none" />
        <div className="mt-16 space-y-8 border-t border-[#858b78]/30 pt-9">
          {[1, 2, 3].map((line) => (
            <div key={line} className="border-b border-[#858b78]/25 pb-8">
              <div className="h-3 w-32 animate-pulse rounded bg-[#a8ab99]/40 motion-reduce:animate-none" />
              <div className="mt-4 h-7 w-3/5 animate-pulse rounded bg-[#949887]/30 motion-reduce:animate-none" />
            </div>
          ))}
        </div>
      </main>
    </SiteShell>
  );
}
