/*
Cvičení: vyplň a odešli contact us formulář (⌛10:00):
Vytvoř nový test soubor ve složce exercises: webtrain_contact_us_exercise.spec.ts
Vytvoř nový test: Contact Us Cvičení
Otevři Webtrain Contact Us
https://tredgate.com/webtrain/contact.html 
Vyplň všechna pole včetně checkboxů a radio buttonů
Date of Contact vyplňte ve formátu: “YYYY-MM-DD” (metoda fill)
Klikni na odeslání formuláře
Spusť test

Lokátory:
Full name: #full-name
Email address: #email
Date of Contact: #contact-date
Role: #role
Comments: #comments
Subscribe to newsletter: #newsletter
Submit: [data-testid="button-submit"]
*/

import { test } from "@playwright/test";

test("Cvičenie registrácia", async ({ page }) => {
  await page.goto("https://tredgate.com/webtrain/contact.html");
  await page.locator("#full-name").fill("Ivana Anavi");
  await page.locator("#email").fill("anavi@playwright.com");
  await page.locator("#contact-date").fill("2025-09-22");
  await page.locator("#role").selectOption("student");
  await page.locator("#comments").fill("Bez ďalšieho komentára.");
  await page.locator("#newsletter").check();
  await page.locator('[data-testid="button-submit"]').click();
});
