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
        <header className="flex rotate-[-0.12deg] flex-col gap-6 border-2 border-[var(--line)] bg-[var(--sheet)] p-5 shadow-[7px_8px_0_var(--shadow)] sm:flex-row sm:items-end sm:justify-between sm:p-8">
          <div>
            <p className="font-mono text-[10px] font-black uppercase tracking-[0.25em] text-[var(--accent-deep)]">Private issue / Owner index</p>
            <h1 className="mt-3 font-sans text-5xl font-black uppercase leading-[0.86] tracking-[-0.07em] sm:text-7xl">The writing desk</h1>
            <p className="mt-5 font-mono text-xs uppercase tracking-[0.08em] text-[var(--muted)]">{posts.length} {posts.length === 1 ? "note" : "notes"} ready for copying.</p>
          </div>
          <div className="flex items-center gap-5">
            <LogoutButton />
            <Link href="/owner/new" className="rotate-1 border-2 border-[var(--line)] bg-[var(--ink)] px-5 py-3 font-mono text-xs font-black uppercase tracking-[0.14em] text-[var(--inverse)] shadow-[4px_4px_0_var(--accent)] outline-none transition-transform hover:-translate-y-0.5 focus-visible:ring-2 focus-visible:ring-[var(--accent)] focus-visible:ring-offset-4 focus-visible:ring-offset-[var(--paper)] active:translate-y-0">+ New note</Link>
          </div>
        </header>

        {posts.length === 0 ? (
          <section className="mt-10 border-2 border-dashed border-[var(--line)] bg-[var(--card)] py-20 text-center" aria-labelledby="owner-empty-heading">
            <h2 id="owner-empty-heading" className="font-sans text-3xl font-black uppercase">Your desk is ready.</h2>
            <p className="mt-3 font-mono text-sm text-[var(--muted)]">Start with one useful mistake.</p>
            <Link href="/owner/new" className="mt-7 inline-flex border-2 border-[var(--line)] px-5 py-3 font-mono text-xs font-black uppercase tracking-[0.14em] shadow-[4px_4px_0_var(--shadow)] outline-none hover:bg-[var(--ink)] hover:text-[var(--inverse)] focus-visible:ring-2 focus-visible:ring-[var(--accent)]">Write the first note</Link>
          </section>
        ) : (
          <div className="mt-10 border-2 border-[var(--line)] bg-[var(--card)] px-4 shadow-[7px_7px_0_var(--shadow)] sm:px-6">
            <table className="w-full border-collapse text-left">
              <caption className="sr-only">Published notes with edit and delete controls</caption>
              <thead>
                <tr className="border-b-4 border-[var(--line)] font-mono text-[10px] font-black uppercase tracking-[0.18em] text-[var(--muted)]">
                  <th scope="col" className="py-4 pr-4 sm:pr-6">Copy</th>
                  <th scope="col" className="hidden py-4 pr-6 sm:table-cell">Published</th>
                  <th scope="col" className="py-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody>
                {posts.map((post) => (
                  <tr key={post.id} className="border-b-2 border-[var(--line)] align-top last:border-b-0">
                    <th scope="row" className="py-6 pr-4 font-normal sm:pr-6">
                      <Link href={`/posts/${post.slug}`} className="font-sans text-xl font-black uppercase leading-tight tracking-[-0.035em] outline-none hover:text-[var(--accent-deep)] hover:underline focus-visible:ring-2 focus-visible:ring-[var(--accent)]">{post.title}</Link>
                      {post.excerpt ? <p className="mt-2 max-w-xl font-mono text-xs leading-5 text-[var(--muted)]">{post.excerpt}</p> : null}
                    </th>
                    <td className="hidden py-6 pr-6 font-mono text-[10px] font-bold uppercase text-[var(--muted)] sm:table-cell">{formatPostDate(post.publishedAt)}</td>
                    <td className="py-6">
                      <div className="flex flex-col items-end justify-end gap-3 sm:flex-row sm:gap-5">
                        <Link href={`/owner/posts/${post.id}`} className="font-mono text-[10px] font-black uppercase tracking-[0.14em] text-[var(--ink)] underline decoration-2 underline-offset-4 outline-none hover:text-[var(--accent-deep)] focus-visible:ring-2 focus-visible:ring-[var(--accent)]">Edit</Link>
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
