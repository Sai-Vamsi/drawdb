import { test, expect } from "@playwright/test";
import { setupEditor } from "./helpers.js";

test.describe("Stats Box", () => {
  test.beforeEach(async ({ page }) => {
    await setupEditor(page);
  });

  test("Stats Box is visible on the editor canvas", async ({ page }) => {
    const statsBox = page.locator(".fixed.left-4.bottom-4");
    await expect(statsBox).toBeVisible();
  });

  test("Stats Box shows all stat labels", async ({ page }) => {
    const statsBox = page.locator(".fixed.left-4.bottom-4");
    await expect(statsBox.getByText("Tables", { exact: true })).toBeVisible();
    await expect(statsBox.getByText("Fields", { exact: true })).toBeVisible();
    await expect(
      statsBox.getByText("Relationships", { exact: true }),
    ).toBeVisible();
    await expect(
      statsBox.getByText("Subject Areas", { exact: true }),
    ).toBeVisible();
    await expect(statsBox.getByText("Notes", { exact: true })).toBeVisible();
    await expect(
      statsBox.getByText("Max Depth", { exact: true }),
    ).toBeVisible();
  });

  test("Stats Box shows 0 for empty diagram", async ({ page }) => {
    const statsBox = page.locator(".fixed.left-4.bottom-4");
    const values = statsBox.locator(".font-medium");
    const count = await values.count();
    expect(count).toBe(6);
    for (let i = 0; i < count; i++) {
      await expect(values.nth(i)).toHaveText("0");
    }
  });

  test("Stats Box collapses and expands on click", async ({ page }) => {
    const statsBox = page.locator(".fixed.left-4.bottom-4");
    const statsLabel = statsBox.getByText("Tables", { exact: true });
    await expect(statsLabel).toBeVisible();

    // Collapse
    await statsBox.locator("button").first().click();
    await expect(statsLabel).not.toBeVisible();

    // Expand
    await statsBox.locator("button").first().click();
    await expect(statsLabel).toBeVisible();
  });

  test("table count increments when a table is added", async ({ page }) => {
    const statsBox = page.locator(".fixed.left-4.bottom-4");
    const tablesValue = statsBox.locator(".font-medium").first();
    await expect(tablesValue).toHaveText("0");

    await page.getByRole("button", { name: "Add table" }).click();

    await expect(tablesValue).toHaveText("1");
  });
});
