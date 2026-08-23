import { expect, test, type Page } from "@playwright/test";

const ownerEmail = "owner@example.test";

async function login(page: Page) {
  await page.goto("/owner/login");
  await page.getByLabel("Owner email").fill(` ${ownerEmail.toUpperCase()} `);
  await page.getByRole("button", { name: "Open the writing desk" }).click();
  await expect(page).toHaveURL(/\/owner$/);
}

test.describe("Yato's Notes browser workflows", () => {
  test.describe.configure({ mode: "serial" });

  test.beforeEach(async ({ request }) => {
    const response = await request.post("/api/e2e/reset");
    expect(response.ok()).toBe(true);
  });

  test("redirects denied owner routes and announces failed login errors", async ({ page }) => {
    await page.goto("/owner");
    await expect(page).toHaveURL(/\/owner\/login$/);

    await page.getByLabel("Owner email").fill("visitor@example.test");
    await page.getByRole("button", { name: "Open the writing desk" }).click();
    const errorRegion = page.locator('[aria-live="polite"]').filter({ hasText: "That email is not authorized." });
    await expect(errorRegion).toBeVisible();
  });

  test("accepts a trimmed, case-insensitive matching owner email", async ({ page }) => {
    await login(page);
    await expect(page.getByRole("heading", { name: "The writing desk" })).toBeVisible();
  });

  test("lists public entries newest first and renders safe Markdown with metadata", async ({ page }) => {
    await page.goto("/");
    await expect(page.getByRole("link", { name: "The latest note" })).toBeVisible();
    await expect(page.locator("ol > li").evaluateAll((items) => items.map((item) => item.textContent))).resolves.toEqual([
      expect.stringContaining("The latest note"),
      expect.stringContaining("The earlier note"),
    ]);

    await page.getByRole("link", { name: "The latest note" }).click();
    await expect(page).toHaveTitle("The latest note · Yato's Notes");
    await expect(page.getByRole("heading", { name: "A public field note" })).toBeVisible();
    await expect(page.locator('img[src="https://attacker.invalid/unsafe-fixture.png"]')).toHaveCount(0);
  });

  test("creates a note with a live safe preview", async ({ page }) => {
    await login(page);
    await page.getByRole("link", { name: "+ New note" }).click();
    await page.getByLabel("Title").fill("A browser-created note");
    await page.getByLabel("Markdown body").fill("## Preview heading\n\nVisible preview text\n\n<img src=\"https://attacker.invalid/preview.png\" />");
    await expect(page.getByRole("heading", { name: "Preview heading" })).toBeVisible();
    await expect(page.getByText("Visible preview text", { exact: true })).toBeVisible();
    await expect(page.locator('img[src="https://attacker.invalid/preview.png"]')).toHaveCount(0);

    await page.getByRole("button", { name: "Publish note" }).click();
    await expect(page).toHaveURL(/\/owner$/);
    await expect(page.getByText("A browser-created note")).toBeVisible();
  });

  test("starts each workflow with a reset fixture", async ({ page }) => {
    await page.goto("/");
    await expect(page.getByRole("link", { name: "A browser-created note" })).toHaveCount(0);
    await expect(page.getByRole("link", { name: "The earlier note" })).toBeVisible();
  });

  test("restores a newer local draft", async ({ page }) => {
    await login(page);
    await page.goto("/owner/new");
    await page.evaluate(() => {
      localStorage.setItem("yato-notes:draft:new", JSON.stringify({
        title: "Recovered browser draft",
        excerpt: "Recovered excerpt",
        markdown: "Recovered body",
        savedAt: Date.now(),
      }));
    });
    await page.reload();
    await page.getByRole("button", { name: "Restore draft" }).click();
    await expect(page.getByLabel("Title")).toHaveValue("Recovered browser draft");
    await expect(page.getByLabel("Markdown body")).toHaveValue("Recovered body");
  });

  test("edits a post without changing its slug", async ({ page }) => {
    await login(page);
    await page.goto("/owner/posts/e2e-older");
    await page.getByLabel("Title").fill("The revised earlier note");
    await page.getByLabel("Markdown body").fill("Edited public body");
    await page.getByRole("button", { name: "Save changes" }).click();
    await expect(page).toHaveURL(/\/owner$/);

    await page.goto("/posts/the-earlier-note");
    await expect(page.getByRole("heading", { name: "The revised earlier note" })).toBeVisible();
    await expect(page.getByText("Edited public body")).toBeVisible();
  });

  test("requires confirmation before deleting a post", async ({ page }) => {
    await login(page);
    const noteRow = page.locator("tr", { has: page.getByRole("link", { name: "The earlier note" }) });
    await noteRow.getByRole("button", { name: "Delete" }).click();
    await expect(page.getByRole("dialog")).toBeVisible();
    await expect(page.getByRole("button", { name: "Delete note" })).toBeDisabled();
    await page.getByLabel("Type DELETE to confirm").fill("DELETE");
    await page.getByRole("button", { name: "Delete note" }).click();
    await expect(page.getByRole("dialog")).toHaveCount(0);
    await expect(page.getByText("The earlier note")).toHaveCount(0);
  });

  test("shows the not-found page with site metadata", async ({ page }) => {
    await page.goto("/posts/does-not-exist");
    await expect(page).toHaveTitle("Note not found · Yato's Notes");
    await expect(page.getByRole("heading", { name: "This page slipped from the notebook." })).toBeVisible();
  });
});
