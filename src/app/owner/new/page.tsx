import { requireOwnerPage } from "@/lib/auth/owner";

export default async function NewPostPage() {
  await requireOwnerPage();
  return <main>New post</main>;
}
