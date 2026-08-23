import { DrizzlePostRepository } from "@/lib/posts/repository";
import { createE2ePostService } from "@/lib/posts/e2e-fixture";
import { PostService } from "@/lib/posts/service";

export { DrizzlePostRepository } from "@/lib/posts/repository";
export { PostService, DELETE_CONFIRMATION, DeleteConfirmationError, PostNotFoundError } from "@/lib/posts/service";
export { createUniqueSlug, slugify } from "@/lib/posts/slug";
export { deletePostSchema, postInputSchema, formDataToPostInput } from "@/lib/posts/validation";
export type { CreatePostData, PostRecord, PostRepository, UpdatePostData } from "@/lib/posts/types";

type TestEnvironment = Partial<Pick<NodeJS.ProcessEnv, "NODE_ENV" | "YATO_E2E_TEST_MODE">>;

type E2eFixtureGlobal = typeof globalThis & { __yatoNotesE2ePostService?: PostService };

const fixtureGlobal = globalThis as E2eFixtureGlobal;

export function isE2eFixtureMode(environment: TestEnvironment = process.env): boolean {
  // This guard deliberately excludes production even if a deployment accidentally sets the flag.
  return environment.NODE_ENV !== "production" && environment.YATO_E2E_TEST_MODE === "1";
}

export function resetE2ePostService(environment: TestEnvironment = process.env): boolean {
  if (!isE2eFixtureMode(environment)) {
    return false;
  }

  fixtureGlobal.__yatoNotesE2ePostService = createE2ePostService();
  return true;
}

export function getPostService(): PostService {
  if (isE2eFixtureMode()) {
    fixtureGlobal.__yatoNotesE2ePostService ??= createE2ePostService();
    return fixtureGlobal.__yatoNotesE2ePostService;
  }

  return new PostService(new DrizzlePostRepository());
}
