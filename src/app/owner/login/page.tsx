import type { Metadata } from "next";
import Link from "next/link";
import { LoginForm } from "@/components/owner/login-form";

export const metadata: Metadata = {
  title: "Owner login",
  robots: { index: false, follow: false },
};

export default function OwnerLoginPage() {
  return (
    <main className="grid min-h-screen place-items-center px-5 py-12">
      <section className="w-full max-w-md rotate-[-0.35deg] border-2 border-[var(--line)] bg-[var(--sheet)] p-7 shadow-[9px_9px_0_var(--shadow)] sm:p-10" aria-labelledby="login-heading">
        <Link href="/" className="font-mono text-[10px] font-black uppercase tracking-[0.18em] text-[var(--ink)] underline decoration-2 underline-offset-4 outline-none hover:text-[var(--accent-deep)] focus-visible:ring-2 focus-visible:ring-[var(--accent)]">← Public issue</Link>
        <p className="mt-12 font-mono text-[10px] font-black uppercase tracking-[0.25em] text-[var(--accent-deep)]">Restricted copy room</p>
        <h1 id="login-heading" className="mt-3 font-sans text-5xl font-black uppercase leading-[0.88] tracking-[-0.065em]">Welcome back.</h1>
        <p className="mt-5 border-l-4 border-[var(--line)] pl-4 font-mono text-xs leading-5 text-[var(--muted)]">Use the owner email to open your notes and continue writing.</p>
        <LoginForm />
      </section>
    </main>
  );
}
