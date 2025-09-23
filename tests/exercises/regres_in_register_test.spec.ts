/*
Cvičení (⌛10:00):
Vytvořte volání API v Playwright:
Složka: projekt/tests/exercises
Test: regres_in_register_test.spec.ts
Request:
Metoda: POST
URL: https://reqres.in/api/register
Body (data):
{
    "email": "eve.holt@reqres.in",
    "password": "pistol"
}
Hlavičky (nezapomínejte dávat do uvozovek):
Accept-Encoding: gzip, deflate, br
x-api-key: reqres-free-v1
*/
import { test } from "@playwright/test";

test("Cvičení: posílání API", async ({ request }) => {
  await request.post("https://reqres.in/api/register", {
    headers: {
      "Accept-Encoding": "gzip, deflate, br",
      "x-api-key": "reqres-free-v1",
    },
    data: {
      email: "eve.holt@reqres.in",
      password: "pistol",
    },
  });
});

/*import { test } from "@playwright/test";

test("Cvičení: Request s body", async ({ request }) => {
  await request.post("https://reqres.in/api/register", {
    data: {
      email: "eve.holt@reqres.in",
      password: "pistol",
    },
  });
});

test("Cvičení: Request s hlavičkou", async ({ request }) => {
  await request.post("https://reqres.in/api/register", {
    headers: {
      "Accept-Encoding": '["gzip", "deflate", "br"]',
      "x-api-key": "reqres-free-v1",
    },
  });
});*/
