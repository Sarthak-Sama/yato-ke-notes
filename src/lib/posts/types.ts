import type { Post } from "@/db/schema";

export type PostRecord = Post;

export type CreatePostData = {
  slug: string;
  title: string;
  excerpt: string | null;
  markdown: string;
  publishedAt: Date;
};

export type UpdatePostData = {
  title: string;
  excerpt: string | null;
  markdown: string;
};

export interface PostRepository {
  listPublic(): Promise<PostRecord[]>;
  findById(id: string): Promise<PostRecord | null>;
  findBySlug(slug: string): Promise<PostRecord | null>;
  slugExists(slug: string): Promise<boolean>;
  create(data: CreatePostData): Promise<PostRecord | null>;
  update(id: string, data: UpdatePostData): Promise<PostRecord | null>;
  delete(id: string): Promise<boolean>;
}
