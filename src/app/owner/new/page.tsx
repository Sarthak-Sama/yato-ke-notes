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
        <Link href="/owner" className="rounded-sm font-sans text-[11px] font-bold uppercase tracking-[0.18em] text-[#596052] outline-none hover:text-[#82472f] focus-visible:ring-2 focus-visible:ring-[#8b4e32]">← Writing desk</Link>
        <header className="mt-8">
          <p className="font-sans text-[11px] font-bold uppercase tracking-[0.22em] text-[#8b4e32]">Fresh page</p>
          <h1 className="mt-3 text-4xl font-semibold tracking-[-0.04em] sm:text-5xl">Write a new note</h1>
        </header>
        <MarkdownEditor mode="create" />
      </main>
    </SiteShell>
  );
}
