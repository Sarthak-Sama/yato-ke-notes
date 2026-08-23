import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { MarkdownEditor } from "@/components/owner/markdown-editor";
import { SiteShell } from "@/components/site-shell";
import { requireOwnerPage } from "@/lib/auth/owner";
import { getPostService } from "@/lib/posts";

type EditPostPageProps = { params: Promise<{ id: string }> };

export const metadata: Metadata = { title: "Edit note", robots: { index: false, follow: false } };
export const dynamic = "force-dynamic";

export default async function EditPostPage({ params }: EditPostPageProps) {
  await requireOwnerPage();
  const { id } = await params;
  const post = await getPostService().findById(id);

  if (!post) notFound();

  return (
    <SiteShell owner>
      <main className="mx-auto w-full max-w-6xl px-5 pt-8 sm:px-8 sm:pt-12">
        <Link href="/owner" className="rounded-sm font-sans text-[11px] font-bold uppercase tracking-[0.18em] text-[#68705e] outline-none hover:text-[#82472f] focus-visible:ring-2 focus-visible:ring-[#8b4e32]">← Writing desk</Link>
        <header className="mt-8">
          <p className="font-sans text-[11px] font-bold uppercase tracking-[0.22em] text-[#8b4e32]">Revise entry</p>
          <h1 className="mt-3 text-4xl font-semibold tracking-[-0.04em] sm:text-5xl">Edit note</h1>
          <p className="mt-3 font-sans text-xs text-[#73796c]">/{post.slug}</p>
        </header>
        <MarkdownEditor
          mode="edit"
          postId={post.id}
          initialTitle={post.title}
          initialExcerpt={post.excerpt ?? ""}
          initialMarkdown={post.markdown}
          serverUpdatedAt={post.updatedAt.getTime()}
        />
      </main>
    </SiteShell>
  );
}
