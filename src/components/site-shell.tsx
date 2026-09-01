import Image from "next/image";
import Link from "next/link";

type SiteShellProps = {
  children: React.ReactNode;
  owner?: boolean;
};

export function SiteShell({ children, owner = false }: SiteShellProps) {
  return (
    <div className="min-h-screen">
      <header className="border-b-4 border-[var(--line)] bg-[var(--sheet)]">
        <div className="mx-auto flex w-full max-w-5xl items-center justify-between gap-4 px-5 py-5 sm:px-8 sm:py-7">
          <Link
            href={owner ? "/owner" : "/"}
            className="group inline-flex flex-wrap items-baseline gap-x-3 gap-y-1 text-[var(--ink)] outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] focus-visible:ring-offset-4 focus-visible:ring-offset-[var(--paper)]"
          >
            <Image
              src="/yato-logo.png"
              alt="Yato's Notes"
              width={48}
              height={48}
              priority
              className="size-10 shrink-0 sm:size-12"
            />
            <span className="font-sans text-2xl font-black uppercase leading-none tracking-[-0.06em] sm:text-4xl">Yato&apos;s Notes</span>
            <span className="font-mono text-[9px] font-black uppercase tracking-[0.24em] text-[var(--muted)]">
              {owner ? "private desk" : "poorly supervised archive"}
            </span>
          </Link>
          {owner ? (
            <Link
              href="/"
              className="shrink-0 rotate-1 border-2 border-[var(--line)] px-3 py-2 font-mono text-[10px] font-black uppercase tracking-[0.12em] text-[var(--ink)] shadow-[3px_3px_0_var(--shadow)] outline-none hover:bg-[var(--ink)] hover:text-[var(--inverse)] focus-visible:ring-2 focus-visible:ring-[var(--accent)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--paper)]"
            >
              View issue ↗
            </Link>
          ) : (
            <span aria-hidden="true" className="rotate-2 border-2 border-[var(--line)] bg-[var(--accent)] px-3 py-2 font-mono text-[9px] font-black uppercase tracking-[0.16em] text-[#111] shadow-[3px_3px_0_var(--shadow)]">No adult present</span>
          )}
        </div>
      </header>
      {children}
      <footer className="mx-auto mt-20 w-full max-w-5xl px-5 pb-24 sm:px-8">
        <div className="border-t-4 border-[var(--line)] pt-5" />
        <div className="flex flex-wrap items-center justify-between gap-3 font-mono text-[9px] font-black uppercase tracking-[0.2em] text-[var(--muted)]">
          <p>{owner ? "Copied before becoming respectable" : "Filed under: seemed important at the time"}</p>
          <p>{owner ? "© Yato · Keep the rough edges" : "© Yato · Conclusions unavailable"}</p>
        </div>
      </footer>
    </div>
  );
}
