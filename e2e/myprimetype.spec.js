import { test, expect } from "@playwright/test";
import { setupEditor } from "./helpers.js";

test.describe("MYPRIMETYPE datatype", () => {
  test.beforeEach(async ({ page }) => {
    await setupEditor(page);
  });

  test("editor loads without JS errors after changes", async ({ page }) => {
    const errors = [];
    page.on("pageerror", (err) => errors.push(err.message));

    await page.getByRole("button", { name: "Add table" }).click();
    await page.getByRole("button", { name: "Add table" }).click();

    const statsBox = page.locator(".fixed.left-4.bottom-4");
    const tablesValue = statsBox.locator(".font-medium").first();
    await expect(tablesValue).toHaveText("2");

    expect(errors).toHaveLength(0);
  });

  test("MYPRIMETYPE is available as a field type in Generic mode", async ({
    page,
  }) => {
    await page.getByRole("button", { name: "Add table" }).click();

    // Click the table entry in the side panel to select/expand it
    const tableRow = page.getByRole("button", { name: /handle table_/ }).first();
    await tableRow.waitFor({ state: "visible", timeout: 5000 });
    await tableRow.click();

    // Wait for the field details to appear on the canvas with the type badge
    // The field type "INT" should be visible on the canvas table
    const intTypeBadge = page.locator("text=INT").first();
    await intTypeBadge.waitFor({ state: "visible", timeout: 5000 });

    // Now check the type dropdown in the side panel's field details
    const typeSelect = page.locator(".semi-select").first();
    await typeSelect.waitFor({ state: "visible", timeout: 5000 });
    await typeSelect.click();

    // Verify MYPRIMETYPE appears in the dropdown options
    const option = page.getByRole("option", { name: "MYPRIMETYPE" }).or(
      page.locator(".semi-select-option").filter({ hasText: "MYPRIMETYPE" }),
    );
    await expect(option).toBeVisible({ timeout: 5000 });
  });
});
