import { SignJWT, jwtVerify } from "jose";

export const SESSION_COOKIE_NAME = "yato_notes_session";
export const SESSION_MAX_AGE_SECONDS = 60 * 60 * 24 * 7;

export type OwnerSession = {
  role: "owner";
  expiresAt: Date;
};

function secretKey(secret: string): Uint8Array {
  if (!secret) {
    throw new Error("AUTH_SECRET is required for owner sessions.");
  }

  return new TextEncoder().encode(secret);
}

export async function createOwnerSessionToken(secret: string, now = new Date()): Promise<string> {
  const issuedAt = Math.floor(now.getTime() / 1000);
  const expiresAt = issuedAt + SESSION_MAX_AGE_SECONDS;

  return new SignJWT({ role: "owner" })
    .setProtectedHeader({ alg: "HS256" })
    .setIssuedAt(issuedAt)
    .setExpirationTime(expiresAt)
    .sign(secretKey(secret));
}

export async function verifyOwnerSessionToken(
  token: string | undefined,
  secret: string,
  now = new Date(),
): Promise<OwnerSession | null> {
  if (!token) {
    return null;
  }

  try {
    const { payload } = await jwtVerify(token, secretKey(secret), { currentDate: now });

    if (payload.role !== "owner" || typeof payload.exp !== "number") {
      return null;
    }

    return { role: "owner", expiresAt: new Date(payload.exp * 1000) };
  } catch {
    return null;
  }
}
