import Link from "next/link";
import { SiteShell } from "@/components/site-shell";
import { formatPostDate } from "@/lib/format-date";
import { getPostService } from "@/lib/posts";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const posts = await getPostService().listPublic();

  return (
    <SiteShell>
      <main className="mx-auto w-full max-w-3xl px-5 pt-12 sm:px-8 sm:pt-20">
        <section aria-labelledby="notebook-heading">
          <p className="mb-4 font-sans text-[11px] font-bold uppercase tracking-[0.24em] text-[#7f4b36]">
            Observations · experiments · fragments
          </p>
          <h1 id="notebook-heading" className="max-w-2xl text-4xl font-semibold leading-[1.05] tracking-[-0.04em] text-[#242824] sm:text-6xl">
            Notes from the edge of the page.
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-8 text-[#5a6055]">
            A small, ongoing record of things learned, made, and noticed along the way.
          </p>
        </section>

        <div className="my-12 flex items-center gap-4 sm:my-16" aria-hidden="true">
          <span className="h-px flex-1 rotate-[0.2deg] bg-[#858b78]/55" />
          <span className="font-sans text-[10px] font-bold uppercase tracking-[0.2em] text-[#7b806f]">Latest entries</span>
        </div>

        {posts.length === 0 ? (
          <section className="border-y border-[#858b78]/35 py-14 text-center" aria-labelledby="empty-heading">
            <p aria-hidden="true" className="mb-4 text-3xl text-[#8b4e32]">✦</p>
            <h2 id="empty-heading" className="text-2xl font-semibold tracking-[-0.02em]">The first page is still blank.</h2>
            <p className="mx-auto mt-3 max-w-md leading-7 text-[#62685c]">
              A note will appear here once it has been written and placed in the field log.
            </p>
          </section>
        ) : (
          <ol className="space-y-0">
            {posts.map((post, index) => (
              <li key={post.id} className="group relative border-b border-[#858b78]/40 py-8 first:pt-0 sm:py-10">
                <article className="grid gap-3 sm:grid-cols-[5rem_1fr] sm:gap-7">
                  <span className="pt-1 font-sans text-[11px] font-semibold tabular-nums tracking-[0.12em] text-[#7b806f]">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <div>
                    <time dateTime={post.publishedAt.toISOString()} className="font-sans text-[11px] font-semibold uppercase tracking-[0.16em] text-[#69705f]">
                      {formatPostDate(post.publishedAt)}
                    </time>
                    <h2 className="mt-2 text-2xl font-semibold leading-tight tracking-[-0.025em] text-[#292d29] sm:text-3xl">
                      <Link
                        href={`/posts/${post.slug}`}
                        className="rounded-sm outline-none transition-colors hover:text-[#82472f] focus-visible:ring-2 focus-visible:ring-[#8b4e32] focus-visible:ring-offset-4 focus-visible:ring-offset-[#f2eddf]"
                      >
                        {post.title}
                      </Link>
                    </h2>
                    {post.excerpt ? <p className="mt-3 max-w-2xl leading-7 text-[#5c6258]">{post.excerpt}</p> : null}
                  </div>
                </article>
              </li>
            ))}
          </ol>
        )}
      </main>
    </SiteShell>
  );
}
