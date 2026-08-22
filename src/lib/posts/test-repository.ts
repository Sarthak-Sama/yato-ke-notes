import type { CreatePostData, PostRecord, PostRepository, UpdatePostData } from "@/lib/posts/types";

export class InMemoryPostRepository implements PostRepository {
  private readonly posts = new Map<string, PostRecord>();
  private idSequence = 0;

  constructor(initialPosts: PostRecord[] = []) {
    for (const post of initialPosts) {
      this.posts.set(post.id, post);
    }
  }

  async listPublic(): Promise<PostRecord[]> {
    return [...this.posts.values()].sort((left, right) => right.publishedAt.getTime() - left.publishedAt.getTime());
  }

  async findById(id: string): Promise<PostRecord | null> {
    return this.posts.get(id) ?? null;
  }

  async findBySlug(slug: string): Promise<PostRecord | null> {
    return [...this.posts.values()].find((post) => post.slug === slug) ?? null;
  }

  async slugExists(slug: string): Promise<boolean> {
    return (await this.findBySlug(slug)) !== null;
  }

  async create(data: CreatePostData): Promise<PostRecord | null> {
    if ([...this.posts.values()].some((post) => post.slug === data.slug)) {
      return null;
    }

    this.idSequence += 1;
    const now = new Date();
    const post: PostRecord = {
      id: `post-${this.idSequence}`,
      ...data,
      createdAt: now,
      updatedAt: now,
    };
    this.posts.set(post.id, post);
    return post;
  }

  async update(id: string, data: UpdatePostData): Promise<PostRecord | null> {
    const existing = this.posts.get(id);

    if (!existing) {
      return null;
    }

    const post = { ...existing, ...data, updatedAt: new Date() };
    this.posts.set(id, post);
    return post;
  }

  async delete(id: string): Promise<boolean> {
    return this.posts.delete(id);
  }
}
