import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { SafeMarkdown } from "@/components/safe-markdown";
import { SiteShell } from "@/components/site-shell";
import { formatPostDate } from "@/lib/format-date";
import { getPostService } from "@/lib/posts";

type PostPageProps = {
  params: Promise<{ slug: string }>;
};

export const dynamic = "force-dynamic";

export async function generateMetadata({ params }: PostPageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = await getPostService().findBySlug(slug);

  if (!post) {
    return { title: "Note not found" };
  }

  return {
    title: post.title,
    description: post.excerpt ?? `Read ${post.title} on Yato's Notes.`,
  };
}

export default async function PostPage({ params }: PostPageProps) {
  const { slug } = await params;
  const post = await getPostService().findBySlug(slug);

  if (!post) {
    notFound();
  }

  return (
    <SiteShell>
      <main className="mx-auto w-full max-w-4xl px-5 pt-10 sm:px-8 sm:pt-14">
        <Link
          href="/"
          className="inline-flex font-mono text-[10px] font-black uppercase tracking-[0.18em] text-[var(--ink)] underline decoration-2 underline-offset-4 outline-none hover:text-[var(--accent-deep)] focus-visible:ring-2 focus-visible:ring-[var(--accent)] focus-visible:ring-offset-4 focus-visible:ring-offset-[var(--paper)]"
        >
          ← Back to all copies
        </Link>
        <article className="mt-9 rotate-[-0.12deg] border-2 border-[var(--line)] bg-[var(--sheet)] p-5 shadow-[8px_9px_0_var(--shadow)] sm:p-10">
          <header className="border-b-4 border-[var(--line)] pb-8">
            <div className="flex flex-wrap items-center justify-between gap-3 font-mono text-[10px] font-black uppercase tracking-[0.18em]">
              <time dateTime={post.publishedAt.toISOString()}>
              {formatPostDate(post.publishedAt)}
              </time>
              <span className="rotate-2 border-2 border-[var(--line)] bg-[var(--accent)] px-2 py-1 text-[#111] shadow-[2px_2px_0_var(--shadow)]">Working copy</span>
            </div>
            <h1 className="mt-7 font-sans text-5xl font-black uppercase leading-[0.9] tracking-[-0.07em] text-[var(--ink)] sm:text-7xl">{post.title}</h1>
            {post.excerpt ? <p className="mt-6 max-w-2xl font-mono text-sm leading-6 text-[var(--muted)]">{post.excerpt}</p> : null}
          </header>
          <div className="pt-7 text-base sm:pt-10 sm:text-lg">
            <SafeMarkdown markdown={post.markdown} />
          </div>
        </article>
      </main>
    </SiteShell>
  );
}
