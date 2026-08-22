import { requireOwnerPage } from "@/lib/auth/owner";

type EditPostPageProps = {
  params: Promise<{ id: string }>;
};

export default async function EditPostPage({ params }: EditPostPageProps) {
  await requireOwnerPage();
  await params;
  return <main>Edit post</main>;
}
