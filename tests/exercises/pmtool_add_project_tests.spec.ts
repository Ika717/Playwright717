/*
Cvičení - kontrola pmtool add project (⌛10:00):
Vytvořte nový testovací soubor ve složce exercises: pmtool_add_project_tests.spec.ts
Vytvoř nový test:
Otevře PMTool a přihlásí se
Otevře menu Projects (lokátor: #Projects) 
počkejte na zobrazení tabulky, jinak testy mohou padat - lokátor: .table-scrollable table - (await expect().toBeVisible())
Klikne na tlačítko Add Project (lokátor: [test_id="Add Project"]) 
Zkontroluje v otevřeném boxu:
Viditelnost: input Name, lokátor: div[data-testid="Name"] input
Text: tlačítko Save, lokátor: button[type='submit']
Spusť test
Výzva:
V challenges složce vytvoř nový test soubor: ats_product_tests_challenge
Vytvoř test
Otevři stránku: https://automationteststore.com/
Otevři detail produktu: BeneFit Girl Meets Pearl
Zkontroluj:
Viditelnost ceny
Input na počet má hodnotu 1
Text pole oznamujícího, že je produkt vyprodán
Spusť test
*/

import { expect, test } from "@playwright/test";

test(
  "Cvičení: Kontrola Okna přidávání nového projektu",
  { tag: "@githubactions" },
  async ({ page }) => {
    await page.goto("https://tredgate.com/pmtool/");
    await page.locator("#username").fill("playwright_jaro24");
    await page.locator("#password").fill("Playwright!2024");
    await page.locator(".btn").click();
    await page.locator("#Projects").click();
    await expect(
      page.locator(".table-scrollable table"),
      "Tabulka Projects je viditelná"
    ).toBeVisible();
    await page.locator('[test_id="Add Project"]').click();
    await expect(
      page.locator('div[data-testid="Name"] input'),
      "Pole name je viditelné"
    ).toBeVisible();
    await expect(
      page.locator("button[type='submit']"),
      "Tlačítko uložit má text"
    ).toHaveText("Save");
  }
);