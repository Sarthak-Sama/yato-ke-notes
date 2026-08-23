import { describe, expect, it } from "vitest";
import { isE2eFixtureMode, resetE2ePostService } from "@/lib/posts";

describe("isE2eFixtureMode", () => {
  it("requires the explicit test flag and is disabled in production", () => {
    expect(isE2eFixtureMode({ NODE_ENV: "test" })).toBe(false);
    expect(isE2eFixtureMode({ NODE_ENV: "test", YATO_E2E_TEST_MODE: "1" })).toBe(true);
    expect(isE2eFixtureMode({ NODE_ENV: "production", YATO_E2E_TEST_MODE: "1" })).toBe(false);
  });

  it("does not reset the fixture in production", () => {
    expect(resetE2ePostService({ NODE_ENV: "production", YATO_E2E_TEST_MODE: "1" })).toBe(false);
  });
});
