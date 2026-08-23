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
      <section className="w-full max-w-md rotate-[-0.15deg] border border-[#777d6b]/50 bg-[#f6f1e5]/80 p-7 shadow-[6px_7px_0_rgba(108,106,86,0.16)] sm:p-10" aria-labelledby="login-heading">
        <Link href="/" className="rounded-sm font-sans text-[10px] font-bold uppercase tracking-[0.18em] text-[#73796b] outline-none hover:text-[#82472f] focus-visible:ring-2 focus-visible:ring-[#8b4e32]">← Field log</Link>
        <p className="mt-12 font-sans text-[11px] font-bold uppercase tracking-[0.22em] text-[#8b4e32]">Private writing desk</p>
        <h1 id="login-heading" className="mt-3 text-4xl font-semibold tracking-[-0.035em] text-[#292d29]">Welcome back.</h1>
        <p className="mt-4 leading-7 text-[#5e6459]">Use the owner email to open your notes and continue writing.</p>
        <LoginForm />
      </section>
    </main>
  );
}
