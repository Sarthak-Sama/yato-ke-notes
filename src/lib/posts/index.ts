import { DrizzlePostRepository } from "@/lib/posts/repository";
import { PostService } from "@/lib/posts/service";

export { DrizzlePostRepository } from "@/lib/posts/repository";
export { PostService, DELETE_CONFIRMATION, DeleteConfirmationError, PostNotFoundError } from "@/lib/posts/service";
export { createUniqueSlug, slugify } from "@/lib/posts/slug";
export { deletePostSchema, postInputSchema, formDataToPostInput } from "@/lib/posts/validation";
export type { CreatePostData, PostRecord, PostRepository, UpdatePostData } from "@/lib/posts/types";

export function getPostService(): PostService {
  return new PostService(new DrizzlePostRepository());
}
