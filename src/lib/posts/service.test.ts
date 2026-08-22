import { afterEach, describe, expect, it, vi } from "vitest";
import { InMemoryPostRepository } from "@/lib/posts/test-repository";
import { DeleteConfirmationError, PostService } from "@/lib/posts/service";

describe("PostService", () => {
  afterEach(() => vi.useRealTimers());

  it("creates unique, stable slugs and returns newest posts first", async () => {
    vi.useFakeTimers();
    vi.setSystemTime(new Date("2026-08-23T00:00:00.000Z"));
    const service = new PostService(new InMemoryPostRepository());
    const first = await service.create({ title: "Morning Notes", markdown: "First" });
    vi.setSystemTime(new Date("2026-08-23T00:00:01.000Z"));
    const second = await service.create({ title: "Morning Notes", markdown: "Second" });
    const updated = await service.update(first.id, { title: "An edited title", markdown: "Updated" });

    expect(first.slug).toBe("morning-notes");
    expect(second.slug).toBe("morning-notes-2");
    expect(updated.slug).toBe("morning-notes");
    expect((await service.listPublic()).map((post) => post.id)).toEqual([second.id, first.id]);
  });

  it("requires explicit deletion confirmation", async () => {
    const service = new PostService(new InMemoryPostRepository());
    const post = await service.create({ title: "To remove", markdown: "Body" });

    await expect(service.delete(post.id, "remove")).rejects.toBeInstanceOf(DeleteConfirmationError);
    await service.delete(post.id, "DELETE");
    await expect(service.findById(post.id)).resolves.toBeNull();
  });

  it("retries an atomic slug conflict from concurrent creates", async () => {
    const service = new PostService(new InMemoryPostRepository());
    const posts = await Promise.all([
      service.create({ title: "Concurrent notes", markdown: "First" }),
      service.create({ title: "Concurrent notes", markdown: "Second" }),
    ]);

    expect(posts.map((post) => post.slug).sort()).toEqual(["concurrent-notes", "concurrent-notes-2"]);
  });
});
