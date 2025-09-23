/*
Cvičení: Kliknutí na projekt (⌛5:00):
Vytvoř složku: exercices ve složce tests
Vytvoř nový test soubor: pmtool_project_exercise.spec.ts
Vytvoř nový test: Otevři projekty v PMTool
Otevři  stránku: http://tredgate.com/pmtool a přihlas se
Klikni na tlačítko Projects (lokátor: #Projects) v menu po přihlášení:

Výzva - Otevři registrační stránku automationteststore:
Vytvoř novou složku v tests: challenges
Vytvoř nový test soubor: automationteststore_actions_challenge.spec.ts
Vytvoř nový test: E2E registration
Otevři  https://automationteststore.com/ 
Otevři registrační stránku
Registruj nového uživatele
*/

/*import { test } from "@playwright/test";

test("Cvičení: Kliknutí na projekt", async ({ page }) => {
await page.goto("tupridatstranku");
await page.locator("#username").clear();
  await page
    .locator("#username")
    .pressSequentially("Dlouhý text", { delay: 50 });*/

import { test } from "@playwright/test";

test("Cvičení: Otevření projektů v aplikaci", async ({ page }) => {
  await page.goto("https://tredgate.com/pmtool/");
  await page.locator("#username").fill("playwright_jaro24");
  await page.locator("#password").fill("Playwright!2024");
  await page.locator(".btn").click();
  await page.locator("#Projects").click();
});
