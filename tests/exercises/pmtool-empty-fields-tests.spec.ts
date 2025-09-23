/*
Cvičení - testy na nevyplněná pole (⌛10:00):
Vytvořte nový testovací soubor ve složce exercises: 
Vytvoř nový test:
Otevře PMTool
Stiskne tlačítko login bez vyplnění údajů
Zkontroluje, že chybové hlášky jsou viditelné u inputů
Username error selector: #username-error
Heslo chyba selector: #password-error
Zkontroluje text chyb: This field is required!
Vytvoř další test:
Po otevření PMToolu nejsou vidět validační hlášky pro pole
Spusťte test

*/
import { test, expect } from "@playwright/test";

test("Cvičení: kontrola validačních zpráv", async ({ page }) => {
  await page.goto("https://tredgate.com/pmtool");
  await page.locator(".btn").click();
  const usernameError = page.locator("#username-error");
  const passwordError = page.locator("#password-error");

  expect(
    usernameError,
    "Validační zpráva už. jména je viditelná"
  ).toBeVisible();
  expect(usernameError, "Validační zpráva už. jména má text").toHaveText(
    "This field is required!"
  );
  expect(passwordError, "Validační zpráva hesla je viditelná").toBeVisible();
  expect(passwordError, "Validační zpráva hesla má text").toHaveText(
    "This field is required!"
  );
});

test("Cvičení: validační zprávy nejsou vidět při otevření loginu", async ({
  page,
}) => {
  await page.goto("https://tredgate.com/pmtool");
  const usernameError = page.locator("#username-error");
  const passwordError = page.locator("#password-error");

  await expect(page.locator("#username")).toBeVisible();

  await expect(
    usernameError,
    "Validační zpráva pro už. jméno není vidět"
  ).not.toBeVisible();
  await expect(
    passwordError,
    "Validační zpráva pro heslo není vidět"
  ).not.toBeVisible();
});
