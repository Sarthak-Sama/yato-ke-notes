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
      <main className="mx-auto w-full max-w-3xl px-5 pt-10 sm:px-8 sm:pt-16">
        <Link
          href="/"
          className="inline-flex rounded-sm font-sans text-[11px] font-bold uppercase tracking-[0.18em] text-[#596052] outline-none hover:text-[#82472f] focus-visible:ring-2 focus-visible:ring-[#8b4e32] focus-visible:ring-offset-4 focus-visible:ring-offset-[#f2eddf]"
        >
          ← All notes
        </Link>
        <article className="mt-10">
          <header className="border-b border-[#858b78]/45 pb-9">
            <time dateTime={post.publishedAt.toISOString()} className="font-sans text-[11px] font-bold uppercase tracking-[0.2em] text-[#7f4b36]">
              {formatPostDate(post.publishedAt)}
            </time>
            <h1 className="mt-4 text-4xl font-semibold leading-[1.08] tracking-[-0.04em] text-[#242824] sm:text-6xl">{post.title}</h1>
            {post.excerpt ? <p className="mt-6 max-w-2xl text-lg italic leading-8 text-[#5a6055]">{post.excerpt}</p> : null}
          </header>
          <div className="pt-7 text-[1.0625rem] sm:pt-10 sm:text-lg">
            <SafeMarkdown markdown={post.markdown} />
          </div>
        </article>
      </main>
    </SiteShell>
  );
}
