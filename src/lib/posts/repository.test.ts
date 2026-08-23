import { describe, expect, it, vi } from "vitest";
import { DrizzlePostRepository } from "@/lib/posts/repository";

describe("DrizzlePostRepository", () => {
  it("treats malformed post IDs as absent without querying PostgreSQL", async () => {
    const database = {
      select: vi.fn(),
      update: vi.fn(),
      delete: vi.fn(),
    };
    const repository = new DrizzlePostRepository(database as never);

    await expect(repository.findById("not-a-uuid")).resolves.toBeNull();
    await expect(repository.update("not-a-uuid", { title: "Title", excerpt: null, markdown: "Body" })).resolves.toBeNull();
    await expect(repository.delete("not-a-uuid")).resolves.toBe(false);

    expect(database.select).not.toHaveBeenCalled();
    expect(database.update).not.toHaveBeenCalled();
    expect(database.delete).not.toHaveBeenCalled();
  });
});
