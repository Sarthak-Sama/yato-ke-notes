import type { Metadata } from "next";
import Link from "next/link";
import { MarkdownEditor } from "@/components/owner/markdown-editor";
import { SiteShell } from "@/components/site-shell";
import { requireOwnerPage } from "@/lib/auth/owner";

export const metadata: Metadata = { title: "New note", robots: { index: false, follow: false } };

export default async function NewPostPage() {
  await requireOwnerPage();

  return (
    <SiteShell owner>
      <main className="mx-auto w-full max-w-6xl px-5 pt-8 sm:px-8 sm:pt-12">
        <Link href="/owner" className="font-mono text-[10px] font-black uppercase tracking-[0.18em] underline decoration-2 underline-offset-4 outline-none hover:text-[var(--accent-deep)] focus-visible:ring-2 focus-visible:ring-[var(--accent)]">← Writing desk</Link>
        <header className="mt-8 border-b-4 border-[var(--line)] pb-7">
          <p className="font-mono text-[10px] font-black uppercase tracking-[0.25em] text-[var(--accent-deep)]">Fresh copy / Blank plate</p>
          <h1 className="mt-3 font-sans text-5xl font-black uppercase leading-[0.88] tracking-[-0.065em] sm:text-7xl">Write a new note</h1>
        </header>
        <MarkdownEditor mode="create" />
      </main>
    </SiteShell>
  );
}
