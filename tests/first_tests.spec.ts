// first_tests.spec.ts
// tests/
import { test } from "@playwright/test";

test("Náš první test", async ({ page }) => {
  // * Testovací kroky
  await page.goto("https://tredgate.com/pmtool/");
  await page.locator("#username").fill("playwright_jaro24");
  await page.locator("#password").fill("Playwright!2024");
  await page.locator(".btn").click();
});

/*
Cvičení
V souboru first_tests.spec.ts vyplň heslo "Playwright!2024". Lokátor použij #password
Výzva:
Připravte nový test soubor ve složce: tests: automationteststore_tests.spec.ts:
Otevřete stránku: https://automationteststore.com/index.php?rt=account/create 
Vyplňte všechny povinná textová pole (selecty zatím všechny vynechejte)
Selektory můžete získat v DevTool.

*/
