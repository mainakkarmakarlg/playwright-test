import { test, expect } from "@playwright/test";

test.beforeEach(async ({ page }) => {
  await page.goto("/");
});

test.describe("Home page", () => {
  test("page loads successfully", async ({ page }) => {
    await expect(page.getByTestId("page-heading")).toHaveText("Playwright Demo");
  });

  test("both open buttons are visible and enabled", async ({ page }) => {
    const openButton = page.getByRole("button", { name: "Open Popup" });
    await expect(openButton).toBeVisible();
    await expect(openButton).toBeEnabled();

    const openUnclosable = page.getByRole("button", {
      name: "Open Unclosable Popup",
    });
    await expect(openUnclosable).toBeVisible();
    await expect(openUnclosable).toBeEnabled();
  });

  test("no popup is in the DOM before a button is clicked", async ({ page }) => {
    await expect(page.getByRole("dialog")).toHaveCount(0);
  });
});

test.describe("Opening the popup", () => {
  test("clicking the button opens the popup", async ({ page }) => {
    await page.getByTestId("open-popup-button").click();

    await expect(page.getByRole("dialog")).toBeVisible();
    await expect(page.getByTestId("popup-title")).toHaveText("Sample Popup");
    await expect(page.getByTestId("popup-text")).toContainText(
      "should NOT close it",
    );
  });

  test("all popup elements are interactable", async ({ page }) => {
    await page.getByTestId("open-popup-button").click();

    await expect(page.getByTestId("popup-input")).toBeEditable();
    await expect(page.getByTestId("popup-save-button")).toBeEnabled();
    await expect(page.getByTestId("popup-cancel-button")).toBeEnabled();
    await expect(page.getByTestId("popup-close-button")).toBeEnabled();
  });
});

test.describe("Popup stays open during interaction", () => {
  test.beforeEach(async ({ page }) => {
    await page.getByTestId("open-popup-button").click();
    await expect(page.getByRole("dialog")).toBeVisible();
  });

  test("clicking inside the popup does not close it", async ({ page }) => {
    const popup = page.getByRole("dialog");

    await page.getByTestId("popup-title").click();
    await expect(popup).toBeVisible();

    await page.getByTestId("popup-text").click();
    await expect(popup).toBeVisible();

    await expect(page.getByTestId("popup-click-count")).toHaveText(
      "Clicks inside popup: 2",
    );
  });

  test("typing into the input keeps the popup open", async ({ page }) => {
    const input = page.getByTestId("popup-input");

    await input.fill("Mainak");
    await expect(input).toHaveValue("Mainak");
    await expect(page.getByRole("dialog")).toBeVisible();
  });

  test("clicking Save keeps the popup open and shows the saved value", async ({
    page,
  }) => {
    await page.getByTestId("popup-input").fill("Mainak");
    await page.getByTestId("popup-save-button").click();

    await expect(page.getByTestId("popup-saved-message")).toHaveText(
      "Saved: Mainak",
    );
    await expect(page.getByRole("dialog")).toBeVisible();
  });

  test("clicking the overlay outside the popup does not close it", async ({
    page,
  }) => {
    // Click the far corner of the overlay, well outside the dialog box.
    await page
      .getByTestId("popup-overlay")
      .click({ position: { x: 5, y: 5 }, force: true });

    await expect(page.getByRole("dialog")).toBeVisible();
  });

  test("pressing Escape does not close the popup", async ({ page }) => {
    await page.keyboard.press("Escape");
    await expect(page.getByRole("dialog")).toBeVisible();
  });
});

test.describe("Closing the popup", () => {
  test.beforeEach(async ({ page }) => {
    await page.getByTestId("open-popup-button").click();
    await expect(page.getByRole("dialog")).toBeVisible();
  });

  test("the close (×) button closes the popup", async ({ page }) => {
    await page.getByTestId("popup-close-button").click();
    await expect(page.getByRole("dialog")).toBeHidden();
  });

  test("the Cancel button closes the popup", async ({ page }) => {
    await page.getByTestId("popup-cancel-button").click();
    await expect(page.getByRole("dialog")).toHaveCount(0);
  });

  test("the popup can be reopened after closing", async ({ page }) => {
    await page.getByTestId("popup-cancel-button").click();
    await expect(page.getByRole("dialog")).toHaveCount(0);

    await page.getByTestId("open-popup-button").click();
    await expect(page.getByRole("dialog")).toBeVisible();
  });
});

test.describe("Unclosable popup", () => {
  test.beforeEach(async ({ page }) => {
    await page.getByTestId("open-unclosable-popup-button").click();
    await expect(page.getByRole("dialog")).toBeVisible();
  });

  test("clicking the button opens the unclosable popup", async ({ page }) => {
    await expect(page.getByTestId("unclosable-popup-title")).toHaveText(
      "Unclosable Popup",
    );
    await expect(page.getByTestId("unclosable-popup-text")).toContainText(
      "cannot be closed",
    );
  });

  test("the × button is clickable but does not close the popup", async ({
    page,
  }) => {
    const closeButton = page.getByTestId("unclosable-popup-close-button");
    await expect(closeButton).toBeEnabled();

    await closeButton.click();

    // The click registered — but the dialog is still there.
    await expect(page.getByTestId("unclosable-popup-close-attempts")).toHaveText(
      "Close attempts: 1",
    );
    await expect(page.getByRole("dialog")).toBeVisible();
  });

  test("the Cancel button does not close the popup", async ({ page }) => {
    await page.getByTestId("unclosable-popup-cancel-button").click();

    await expect(page.getByTestId("unclosable-popup-close-attempts")).toHaveText(
      "Close attempts: 1",
    );
    await expect(page.getByRole("dialog")).toBeVisible();
  });

  test("repeated close attempts still leave the popup open", async ({
    page,
  }) => {
    for (let i = 0; i < 5; i++) {
      await page.getByTestId("unclosable-popup-close-button").click();
    }

    await expect(page.getByTestId("unclosable-popup-close-attempts")).toHaveText(
      "Close attempts: 5",
    );
    await expect(page.getByRole("dialog")).toBeVisible();
  });

  test("no interaction closes the unclosable popup", async ({ page }) => {
    const popup = page.getByRole("dialog");

    await page.getByTestId("unclosable-popup-input").fill("Mainak");
    await expect(popup).toBeVisible();

    await page.getByTestId("unclosable-popup-save-button").click();
    await expect(popup).toBeVisible();

    await page.keyboard.press("Escape");
    await expect(popup).toBeVisible();

    await page
      .getByTestId("unclosable-popup-overlay")
      .click({ position: { x: 5, y: 5 }, force: true });
    await expect(popup).toBeVisible();

    await page.getByTestId("unclosable-popup-close-button").click();
    await expect(popup).toBeVisible();
  });

  test("only a page reload dismisses the unclosable popup", async ({ page }) => {
    await page.getByTestId("unclosable-popup-close-button").click();
    await expect(page.getByRole("dialog")).toBeVisible();

    await page.reload();
    await expect(page.getByRole("dialog")).toHaveCount(0);
  });
});
