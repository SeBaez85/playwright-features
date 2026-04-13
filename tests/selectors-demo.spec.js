import { test, expect } from "@playwright/test";

test("Selectors demo", async ({ page }) => {
  await page.goto("https://saucedemo.com/");
  await page.pause();
  // Usando cualquier propiedad del objeto
  //await page.click('id=user-name');
  await page.locator("id=user-name").click();
  await page.locator("id=user-name").fill("standard_user");
  await page.locator("id=password").click();
  await page.locator("id=password").fill("secret_sauce");
  // Usando selector CSS
  // #login-button
  await page.locator("#login-button").click();
  // Usando x-path
  //await page.locator('xpath=//input[@id="password"]').click();
  //await page.locator('//input[@id="password"]').fill('secret_sauce');
  // Usando texto
  //await page.locator('text=Login').click();
  // Es importante agregar el tipo de etiqueta a has-text para que sea
  // menos ambiguo
  //await page.locator('input:has-text("Login")').click();
});
