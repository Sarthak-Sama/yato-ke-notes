"use client";

import { SiteShell } from "@/components/site-shell";

export default function ErrorPage({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <SiteShell>
      <main className="mx-auto w-full max-w-2xl px-5 pt-20 text-center sm:px-8">
        <p className="font-sans text-[11px] font-bold uppercase tracking-[0.22em] text-[#8b4e32]">A smudge on the page</p>
        <h1 className="mt-4 text-4xl font-semibold tracking-[-0.035em]">The notebook would not open.</h1>
        <p className="mx-auto mt-5 max-w-lg leading-7 text-[#5e6459]">Something interrupted this page. Try opening it again in a moment.</p>
        <button
          type="button"
          onClick={reset}
          className="mt-8 rounded-sm border border-[#58604f] bg-[#4d5548] px-5 py-3 font-sans text-xs font-bold uppercase tracking-[0.14em] text-[#f7f2e7] shadow-[3px_3px_0_#bdaf95] outline-none transition-transform hover:-translate-y-0.5 focus-visible:ring-2 focus-visible:ring-[#8b4e32] focus-visible:ring-offset-4 focus-visible:ring-offset-[#f2eddf] active:translate-y-0"
        >
          Try again
        </button>
      </main>
    </SiteShell>
  );
}
