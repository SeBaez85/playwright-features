import { test, expect, chromium } from "@playwright/test";

let context;
let page;

// Para no tener que repetir el login en cada test
// Podemos usar hooks (beforeEach, afterEach, beforeAll, afterAll)
// O grupos de tests (test.describe)

test.beforeEach(async () => {
  const browser = await chromium.launch();
  context = await browser.newContext();
  page = await context.newPage();
  await page.goto("https://saucedemo.com/");
  await page.locator('[data-test="username"]').fill("standard_user");
  await page.locator('[data-test="password"]').fill("secret_sauce");
  await page.locator('[data-test="login-button"]').click();
});

test.afterAll(async () => {
  await context.close();
});

test("homepage test", async () => {
  await page.locator('[data-test="add-to-cart-sauce-labs-backpack"]').click();
  await page.locator('[data-test="add-to-cart-sauce-labs-bike-light"]').click();
  await page.locator('[data-test="item-1-title-link"]').click();
  await page.locator('[data-test="add-to-cart"]').click();
});

test("logout test", async () => {
  await page.getByRole("button", { name: "Open Menu" }).click();
  await page.locator('[data-test="logout-sidebar-link"]').click();
});
