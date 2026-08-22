"use server";

import { endOwnerSession, ownerEmailMatches, startOwnerSession } from "@/lib/auth/owner";

export type LoginResult = { ok: true } | { ok: false; error: string };

export async function login(formData: FormData): Promise<LoginResult> {
  const email = formData.get("email");

  if (typeof email !== "string" || !ownerEmailMatches(email, process.env.OWNER_EMAIL)) {
    return { ok: false, error: "That email is not authorized." };
  }

  await startOwnerSession();
  return { ok: true };
}

export async function logout(): Promise<void> {
  await endOwnerSession();
}
