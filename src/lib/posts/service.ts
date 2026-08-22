import { createUniqueSlug } from "@/lib/posts/slug";
import { postInputSchema, type PostInput } from "@/lib/posts/validation";
import type { PostRecord, PostRepository } from "@/lib/posts/types";

export const DELETE_CONFIRMATION = "DELETE";

export class PostNotFoundError extends Error {
  constructor(id: string) {
    super(`Post ${id} was not found.`);
  }
}

export class DeleteConfirmationError extends Error {
  constructor() {
    super("Deletion requires the confirmation value DELETE.");
  }
}

export class PostService {
  constructor(private readonly repository: PostRepository) {}

  listPublic(): Promise<PostRecord[]> {
    return this.repository.listPublic();
  }

  findById(id: string): Promise<PostRecord | null> {
    return this.repository.findById(id);
  }

  findBySlug(slug: string): Promise<PostRecord | null> {
    return this.repository.findBySlug(slug);
  }

  async create(rawInput: unknown): Promise<PostRecord> {
    const input = postInputSchema.parse(rawInput);

    while (true) {
      const slug = await createUniqueSlug(input.title, (candidate) => this.repository.slugExists(candidate));
      const post = await this.repository.create({
        slug,
        title: input.title,
        excerpt: input.excerpt ?? null,
        markdown: input.markdown,
        publishedAt: new Date(),
      });

      if (post) {
        return post;
      }
    }
  }

  async update(id: string, rawInput: unknown): Promise<PostRecord> {
    const input: PostInput = postInputSchema.parse(rawInput);
    const post = await this.repository.update(id, {
      title: input.title,
      excerpt: input.excerpt ?? null,
      markdown: input.markdown,
    });

    if (!post) {
      throw new PostNotFoundError(id);
    }

    return post;
  }

  async delete(id: string, confirmation: unknown): Promise<void> {
    if (confirmation !== DELETE_CONFIRMATION) {
      throw new DeleteConfirmationError();
    }

    if (!(await this.repository.delete(id))) {
      throw new PostNotFoundError(id);
    }
  }
}
