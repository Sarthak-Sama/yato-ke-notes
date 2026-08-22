import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import {
  SESSION_COOKIE_NAME,
  SESSION_MAX_AGE_SECONDS,
  createOwnerSessionToken,
  verifyOwnerSessionToken,
  type OwnerSession,
} from "@/lib/auth/session";

export class UnauthorizedError extends Error {
  constructor() {
    super("Owner authentication is required.");
  }
}

export function normalizeEmail(value: string): string {
  return value.trim().toLowerCase();
}

export function ownerEmailMatches(submittedEmail: string, ownerEmail: string | undefined): boolean {
  if (!ownerEmail) {
    return false;
  }

  return normalizeEmail(submittedEmail) === ownerEmail;
}

function authSecret(): string {
  const secret = process.env.AUTH_SECRET;

  if (!secret) {
    throw new Error("AUTH_SECRET is required for owner authentication.");
  }

  return secret;
}

export function sessionCookieOptions() {
  return {
    httpOnly: true,
    sameSite: "lax" as const,
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: SESSION_MAX_AGE_SECONDS,
  };
}

export async function currentOwnerSession(): Promise<OwnerSession | null> {
  const token = (await cookies()).get(SESSION_COOKIE_NAME)?.value;
  return verifyOwnerSessionToken(token, authSecret());
}

export async function requireOwner(): Promise<OwnerSession> {
  const session = await currentOwnerSession();

  if (!session) {
    throw new UnauthorizedError();
  }

  return session;
}

export async function requireOwnerPage(): Promise<OwnerSession> {
  const session = await currentOwnerSession();

  if (!session) {
    redirect("/owner/login");
  }

  return session;
}

export async function startOwnerSession(): Promise<void> {
  const token = await createOwnerSessionToken(authSecret());
  (await cookies()).set(SESSION_COOKIE_NAME, token, sessionCookieOptions());
}

export async function endOwnerSession(): Promise<void> {
  (await cookies()).set(SESSION_COOKIE_NAME, "", { ...sessionCookieOptions(), maxAge: 0 });
}
