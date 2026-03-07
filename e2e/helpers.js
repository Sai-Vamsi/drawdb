export async function setupEditor(page) {
  await page.goto("/editor");

  // Always wait for the page to settle
  await page.waitForLoadState("networkidle");

  // Handle the "Choose a database" modal
  const dialog = page.locator(".semi-modal");
  try {
    await dialog.waitFor({ state: "visible", timeout: 5000 });

    // Click the last grid item (Generic is the last database option)
    const gridItems = dialog.locator(".grid > div");
    const lastItem = gridItems.last();
    await lastItem.click();

    // Now click the OK/Confirm button
    const okBtn = dialog.locator(
      "button.semi-button-primary:not([disabled])",
    );
    await okBtn.waitFor({ state: "visible", timeout: 3000 });
    await okBtn.click();

    // Wait for dialog to be gone
    await dialog.waitFor({ state: "hidden", timeout: 5000 });
  } catch {
    // Modal might not appear if DB was already selected
  }

  // Extra wait for the editor to finish rendering
  await page.waitForTimeout(500);
}
