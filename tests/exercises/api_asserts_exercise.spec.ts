/*
Cvičení (⌛8:00):
Ve složce exercises vytvořte nový test soubor:  api_asserts_exercise.spec.ts
Vytvořte volání API v playwright na https://tegb-backend-877a0b063d29.herokuapp.com/train
Metoda: PATCH (request.patch)
Otestujte, že timestamp je text, id = 1
*/

import { test, expect } from "@playwright/test";

test("Cvičení: API asserty", async ({ request }) => {
  const response = await request.patch(
    "https://tegb-backend-877a0b063d29.herokuapp.com/train"
  );

  const responseBody = await response.json();
  console.log(responseBody);

  // timestamp = text
  expect(typeof responseBody.timestamp, "body.timestamp je string").toBe(
    "string"
  );

  // id = 1
  expect(responseBody.id, "body.id má správnu hodnotu").toBe(1);
});
