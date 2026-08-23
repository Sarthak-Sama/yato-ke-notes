import { desc, eq } from "drizzle-orm";
import { getDatabase } from "@/db/client";
import { posts } from "@/db/schema";
import type { CreatePostData, PostRecord, PostRepository, UpdatePostData } from "@/lib/posts/types";

const UUID_PATTERN = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

function isPostId(id: string): boolean {
  return UUID_PATTERN.test(id);
}

export class DrizzlePostRepository implements PostRepository {
  constructor(private readonly database = getDatabase()) {}

  async listPublic(): Promise<PostRecord[]> {
    return this.database.select().from(posts).orderBy(desc(posts.publishedAt), desc(posts.createdAt));
  }

  async findById(id: string): Promise<PostRecord | null> {
    if (!isPostId(id)) {
      return null;
    }

    const [post] = await this.database.select().from(posts).where(eq(posts.id, id)).limit(1);
    return post ?? null;
  }

  async findBySlug(slug: string): Promise<PostRecord | null> {
    const [post] = await this.database.select().from(posts).where(eq(posts.slug, slug)).limit(1);
    return post ?? null;
  }

  async slugExists(slug: string): Promise<boolean> {
    return (await this.findBySlug(slug)) !== null;
  }

  async create(data: CreatePostData): Promise<PostRecord | null> {
    const [post] = await this.database
      .insert(posts)
      .values(data)
      .onConflictDoNothing({ target: posts.slug })
      .returning();
    return post ?? null;
  }

  async update(id: string, data: UpdatePostData): Promise<PostRecord | null> {
    if (!isPostId(id)) {
      return null;
    }

    const [post] = await this.database
      .update(posts)
      .set({ ...data, updatedAt: new Date() })
      .where(eq(posts.id, id))
      .returning();
    return post ?? null;
  }

  async delete(id: string): Promise<boolean> {
    if (!isPostId(id)) {
      return false;
    }

    const deleted = await this.database.delete(posts).where(eq(posts.id, id)).returning({ id: posts.id });
    return deleted.length === 1;
  }
}
