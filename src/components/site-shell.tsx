import Link from "next/link";

type SiteShellProps = {
  children: React.ReactNode;
  owner?: boolean;
};

export function SiteShell({ children, owner = false }: SiteShellProps) {
  return (
    <div className="min-h-screen">
      <header className="mx-auto flex w-full max-w-5xl items-center justify-between px-5 py-6 sm:px-8 sm:py-8">
        <Link
          href={owner ? "/owner" : "/"}
          className="group inline-flex items-baseline gap-2 rounded-sm text-[#252924] outline-none focus-visible:ring-2 focus-visible:ring-[#8b4e32] focus-visible:ring-offset-4 focus-visible:ring-offset-[#f2eddf]"
        >
          <span className="text-xl font-semibold tracking-[-0.025em] sm:text-2xl">Yato&apos;s Notes</span>
          <span className="font-sans text-[10px] font-bold uppercase tracking-[0.22em] text-[#596052]">
            {owner ? "desk" : "field log"}
          </span>
        </Link>
        {owner ? (
          <Link
            href="/"
            className="rounded-sm font-sans text-xs font-semibold uppercase tracking-[0.16em] text-[#59614e] underline decoration-[#9aa084] decoration-1 underline-offset-4 outline-none hover:text-[#30382e] focus-visible:ring-2 focus-visible:ring-[#8b4e32] focus-visible:ring-offset-4 focus-visible:ring-offset-[#f2eddf]"
          >
            View notebook
          </Link>
        ) : (
          <span aria-hidden="true" className="h-px w-10 rotate-[-2deg] bg-[#9b6046] sm:w-16" />
        )}
      </header>
      {children}
      <footer className="mx-auto mt-20 w-full max-w-5xl px-5 pb-10 sm:px-8">
        <div className="h-px w-full rotate-[0.15deg] bg-[#8b8d7a]/45" />
        <p className="pt-5 font-sans text-[10px] font-semibold uppercase tracking-[0.2em] text-[#5f6659]">
          Notes kept with care
        </p>
      </footer>
    </div>
  );
}
