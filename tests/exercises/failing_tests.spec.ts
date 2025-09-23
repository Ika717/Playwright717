//failing_tests.spec.ts

import { test, expect } from "@playwright/test";

test("Padající kontrola", async ({ page }) => {
  await page.goto("https://tredgate.com/pmtool");
  await expect(page.locator("#not_existing")).toBeVisible();
});

test("Padající akce", async ({ page }) => {
  await page.goto("https://tredgate.com/pmtool");
  await page.locator("#not_existing").click();
});
