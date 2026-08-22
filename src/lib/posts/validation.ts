import { z } from "zod";

const title = z.string().trim().min(1, "Title is required.").max(120, "Title must be 120 characters or fewer.");
const excerpt = z
  .string()
  .trim()
  .max(280, "Excerpt must be 280 characters or fewer.")
  .transform((value) => value || undefined)
  .optional();
const markdown = z.string().refine((value) => value.trim().length > 0, "Markdown is required.");

export const postInputSchema = z.object({ title, excerpt, markdown });
export type PostInput = z.infer<typeof postInputSchema>;

export const deletePostSchema = z.object({ confirmation: z.literal("DELETE") });

export function formDataToPostInput(formData: FormData): unknown {
  return {
    title: formData.get("title"),
    excerpt: formData.get("excerpt") || undefined,
    markdown: formData.get("markdown"),
  };
}
