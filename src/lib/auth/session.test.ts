import { describe, expect, it } from "vitest";
import { SESSION_MAX_AGE_SECONDS, createOwnerSessionToken, verifyOwnerSessionToken } from "@/lib/auth/session";
import { normalizeEmail, ownerEmailMatches } from "@/lib/auth/owner";

describe("owner sessions", () => {
  const secret = "test-secret-with-enough-length";
  const startedAt = new Date("2026-08-23T00:00:00.000Z");

  it("creates a verifiable seven-day owner session", async () => {
    const token = await createOwnerSessionToken(secret, startedAt);
    const session = await verifyOwnerSessionToken(token, secret, new Date("2026-08-24T00:00:00.000Z"));

    expect(session?.role).toBe("owner");
    expect(session?.expiresAt).toEqual(new Date(startedAt.getTime() + SESSION_MAX_AGE_SECONDS * 1000));
  });

  it("rejects expired, changed, and missing tokens", async () => {
    const token = await createOwnerSessionToken(secret, startedAt);

    await expect(verifyOwnerSessionToken(token, secret, new Date("2026-08-31T00:00:01.000Z"))).resolves.toBeNull();
    await expect(verifyOwnerSessionToken(token, "another-secret", startedAt)).resolves.toBeNull();
    await expect(verifyOwnerSessionToken(undefined, secret, startedAt)).resolves.toBeNull();
  });

  it("normalizes the submitted email before matching the configured owner email", () => {
    expect(normalizeEmail("  OWNER@Example.COM ")).toBe("owner@example.com");
    expect(ownerEmailMatches(" OWNER@example.com ", "owner@example.com")).toBe(true);
    expect(ownerEmailMatches("owner@example.com", "OWNER@example.com")).toBe(false);
    expect(ownerEmailMatches("visitor@example.com", "owner@example.com")).toBe(false);
  });
});
