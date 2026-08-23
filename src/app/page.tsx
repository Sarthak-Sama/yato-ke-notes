import Link from "next/link";
import { SiteShell } from "@/components/site-shell";
import { formatPostDate } from "@/lib/format-date";
import { getPostService } from "@/lib/posts";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const posts = await getPostService().listPublic();

  return (
    <SiteShell>
      <main className="mx-auto w-full max-w-5xl px-5 pt-10 sm:px-8 sm:pt-14">
        <section aria-labelledby="notebook-heading" className="rotate-[-0.15deg] border-2 border-[var(--line)] bg-[var(--sheet)] p-5 shadow-[8px_9px_0_var(--shadow)] sm:p-9">
          <div className="flex flex-wrap items-start justify-between gap-4 border-b-4 border-[var(--line)] pb-6">
            <div>
              <p className="font-mono text-[10px] font-black uppercase tracking-[0.3em] text-[var(--muted)]">Private thoughts / unfortunately public</p>
              <h1 id="notebook-heading" className="mt-4 max-w-4xl font-sans text-5xl font-black uppercase leading-[0.84] tracking-[-0.075em] text-[var(--ink)] sm:text-8xl">
                Things I couldn&apos;t<br />leave alone.
              </h1>
            </div>
            <span className="rotate-3 border-2 border-[var(--line)] bg-[var(--accent)] px-3 py-2 font-mono text-[10px] font-black uppercase tracking-[0.12em] text-[#111] shadow-[3px_3px_0_var(--shadow)]">No final answers</span>
          </div>
          <p className="mt-6 max-w-2xl font-mono text-sm leading-6 text-[var(--muted)]">
            Ideas, questions, and passing obsessions. Written down before I change my mind.
          </p>
        </section>

        <div className="my-10 flex items-center gap-4 font-mono text-[10px] font-black uppercase tracking-[0.2em] sm:my-14" aria-hidden="true">
          <span className="h-1 flex-1 bg-[var(--line)]" />
          <span>Recent disturbances / newest first</span>
        </div>

        {posts.length === 0 ? (
          <section className="rotate-[0.2deg] border-2 border-[var(--line)] bg-[var(--card)] px-5 py-14 text-center shadow-[6px_6px_0_var(--shadow)]" aria-labelledby="empty-heading">
            <p aria-hidden="true" className="mb-4 font-mono text-4xl font-black text-[var(--accent)]">[ ??? ]</p>
            <h2 id="empty-heading" className="font-sans text-3xl font-black uppercase tracking-[-0.04em]">Suspiciously quiet.</h2>
            <p className="mx-auto mt-3 max-w-md font-mono text-sm leading-6 text-[var(--muted)]">Either nothing happened, or I forgot to write it down. Both are possible.</p>
          </section>
        ) : (
          <ol className="grid gap-5 sm:grid-cols-2">
            {posts.map((post, index) => (
              <li key={post.id} className={index % 3 === 1 ? "rotate-[0.45deg]" : index % 3 === 2 ? "rotate-[-0.35deg]" : "rotate-[-0.12deg]"}>
                <Link
                  href={`/posts/${post.slug}`}
                  aria-labelledby={`post-title-${post.id}`}
                  className="group block h-full cursor-pointer border-2 border-[var(--line)] bg-[var(--card)] p-5 shadow-[6px_6px_0_var(--shadow)] outline-none transition-[transform,box-shadow] hover:-translate-y-1 hover:shadow-[9px_9px_0_var(--shadow)] focus-visible:-translate-y-1 focus-visible:ring-4 focus-visible:ring-[var(--accent)] focus-visible:ring-offset-4 focus-visible:ring-offset-[var(--paper)]"
                >
                  <article className="flex h-full flex-col">
                    <div className="flex items-center justify-between gap-3 border-b-2 border-[var(--line)] pb-3 font-mono text-[10px] font-black uppercase tracking-[0.12em]">
                      <span>Incident #{String(index + 1).padStart(2, "0")}</span>
                      <time dateTime={post.publishedAt.toISOString()}>{formatPostDate(post.publishedAt)}</time>
                    </div>
                    <h2 id={`post-title-${post.id}`} className="mt-7 font-sans text-3xl font-black uppercase leading-[0.94] tracking-[-0.05em] transition-colors group-hover:text-[var(--accent-deep)] group-focus-visible:text-[var(--accent-deep)] sm:text-4xl">
                      {post.title}
                    </h2>
                    {post.excerpt ? <p className="mt-4 font-mono text-xs leading-5 text-[var(--muted)]">{post.excerpt}</p> : null}
                    <span className="mt-7 inline-block self-start bg-[var(--ink)] px-2 py-1 font-mono text-[10px] font-black uppercase tracking-[0.1em] text-[var(--inverse)] transition-colors group-hover:bg-[var(--accent)] group-hover:text-[#111] group-focus-visible:bg-[var(--accent)] group-focus-visible:text-[#111]">Read it anyway →</span>
                  </article>
                </Link>
              </li>
            ))}
          </ol>
        )}
      </main>
    </SiteShell>
  );
}
