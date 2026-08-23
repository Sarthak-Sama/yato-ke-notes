import type { Metadata } from "next";
import Link from "next/link";
import { DeletePostButton } from "@/components/owner/delete-post-button";
import { LogoutButton } from "@/components/owner/logout-button";
import { SiteShell } from "@/components/site-shell";
import { requireOwnerPage } from "@/lib/auth/owner";
import { formatPostDate } from "@/lib/format-date";
import { getPostService } from "@/lib/posts";

export const metadata: Metadata = { title: "Writing desk", robots: { index: false, follow: false } };
export const dynamic = "force-dynamic";

export default async function OwnerDashboardPage() {
  await requireOwnerPage();
  const posts = await getPostService().listPublic();

  return (
    <SiteShell owner>
      <main className="mx-auto w-full max-w-5xl px-5 pt-10 sm:px-8 sm:pt-14">
        <header className="flex flex-col gap-6 border-b border-[#858b78]/45 pb-9 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="font-sans text-[11px] font-bold uppercase tracking-[0.22em] text-[#8b4e32]">Owner index</p>
            <h1 className="mt-3 text-4xl font-semibold tracking-[-0.04em] sm:text-5xl">The writing desk</h1>
            <p className="mt-4 text-[#60665b]">{posts.length} {posts.length === 1 ? "note" : "notes"} in the field log.</p>
          </div>
          <div className="flex items-center gap-5">
            <LogoutButton />
            <Link href="/owner/new" className="rounded-sm border border-[#58604f] bg-[#4d5548] px-5 py-3 font-sans text-xs font-bold uppercase tracking-[0.14em] text-[#f7f2e7] shadow-[3px_3px_0_#bdaf95] outline-none transition-transform hover:-translate-y-0.5 focus-visible:ring-2 focus-visible:ring-[#8b4e32] focus-visible:ring-offset-4 focus-visible:ring-offset-[#f2eddf] active:translate-y-0">+ New note</Link>
          </div>
        </header>

        {posts.length === 0 ? (
          <section className="py-20 text-center" aria-labelledby="owner-empty-heading">
            <h2 id="owner-empty-heading" className="text-2xl font-semibold">Your desk is ready.</h2>
            <p className="mt-3 text-[#60665b]">Start with one useful observation.</p>
            <Link href="/owner/new" className="mt-7 inline-flex rounded-sm border border-[#6d7463] px-5 py-3 font-sans text-xs font-bold uppercase tracking-[0.14em] outline-none hover:bg-[#e4ddce] focus-visible:ring-2 focus-visible:ring-[#8b4e32]">Write the first note</Link>
          </section>
        ) : (
          <div className="mt-10">
            <table className="w-full border-collapse text-left">
              <caption className="sr-only">Published notes with edit and delete controls</caption>
              <thead>
                <tr className="border-b-2 border-[#747b68]/50 font-sans text-[10px] font-bold uppercase tracking-[0.18em] text-[#596052]">
                  <th scope="col" className="pb-3 pr-4 sm:pr-6">Note</th>
                  <th scope="col" className="hidden pb-3 pr-6 sm:table-cell">Published</th>
                  <th scope="col" className="pb-3 text-right">Actions</th>
                </tr>
              </thead>
              <tbody>
                {posts.map((post) => (
                  <tr key={post.id} className="border-b border-[#858b78]/35 align-top">
                    <th scope="row" className="py-6 pr-4 font-normal sm:pr-6">
                      <Link href={`/posts/${post.slug}`} className="rounded-sm text-xl font-semibold tracking-[-0.02em] outline-none hover:text-[#82472f] focus-visible:ring-2 focus-visible:ring-[#8b4e32]">{post.title}</Link>
                      {post.excerpt ? <p className="mt-2 max-w-xl text-sm leading-6 text-[#62685c]">{post.excerpt}</p> : null}
                    </th>
                    <td className="hidden py-6 pr-6 font-sans text-xs text-[#596052] sm:table-cell">{formatPostDate(post.publishedAt)}</td>
                    <td className="py-6">
                      <div className="flex flex-col items-end justify-end gap-3 sm:flex-row sm:gap-5">
                        <Link href={`/owner/posts/${post.id}`} className="rounded-sm font-sans text-[11px] font-bold uppercase tracking-[0.14em] text-[#586150] underline decoration-[#969c85] underline-offset-4 outline-none hover:text-[#30382e] focus-visible:ring-2 focus-visible:ring-[#8b4e32]">Edit</Link>
                        <DeletePostButton id={post.id} title={post.title} />
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </main>
    </SiteShell>
  );
}
