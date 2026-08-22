"use server";

import { revalidatePath } from "next/cache";
import { requireOwner } from "@/lib/auth/owner";
import { getPostService } from "@/lib/posts";
import { formDataToPostInput } from "@/lib/posts/validation";

export async function createPost(formData: FormData) {
  await requireOwner();
  const post = await getPostService().create(formDataToPostInput(formData));
  revalidatePath("/");
  revalidatePath(`/posts/${post.slug}`);
  revalidatePath("/owner");
  return post;
}

export async function updatePost(id: string, formData: FormData) {
  await requireOwner();
  const post = await getPostService().update(id, formDataToPostInput(formData));
  revalidatePath("/");
  revalidatePath(`/posts/${post.slug}`);
  revalidatePath("/owner");
  revalidatePath(`/owner/posts/${id}`);
  return post;
}

export async function deletePost(id: string, confirmation: string) {
  await requireOwner();
  await getPostService().delete(id, confirmation);
  revalidatePath("/");
  revalidatePath("/owner");
}
