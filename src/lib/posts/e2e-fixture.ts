import { InMemoryPostRepository } from "@/lib/posts/test-repository";
import { PostService } from "@/lib/posts/service";
import type { PostRecord } from "@/lib/posts/types";

const fixturePosts: readonly PostRecord[] = [
  {
    id: "e2e-newer",
    slug: "the-latest-note",
    title: "The latest note",
    excerpt: "A newer entry supplied only to browser tests.",
    markdown: "## A public field note\n\nThis is **rendered Markdown**.\n\n<img src=\"https://attacker.invalid/unsafe-fixture.png\" alt=\"unsafe fixture\" />",
    publishedAt: new Date("2026-08-22T12:00:00.000Z"),
    createdAt: new Date("2026-08-22T12:00:00.000Z"),
    updatedAt: new Date("2026-08-22T12:00:00.000Z"),
  },
  {
    id: "e2e-older",
    slug: "the-earlier-note",
    title: "The earlier note",
    excerpt: "An older entry used for edit and delete coverage.",
    markdown: "A fixture note that can be revised or deleted.",
    publishedAt: new Date("2026-08-21T12:00:00.000Z"),
    createdAt: new Date("2026-08-21T12:00:00.000Z"),
    updatedAt: new Date("2026-08-21T12:00:00.000Z"),
  },
];

export function createE2ePostService(): PostService {
  // Dates and records are copied so a test-run mutation cannot change the fixture definition.
  const initialPosts = fixturePosts.map((post) => ({
    ...post,
    publishedAt: new Date(post.publishedAt),
    createdAt: new Date(post.createdAt),
    updatedAt: new Date(post.updatedAt),
  }));

  return new PostService(new InMemoryPostRepository(initialPosts));
}
