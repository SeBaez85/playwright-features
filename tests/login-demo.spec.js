import { test, expect } from "@playwright/test";

test("Login demo test 1", async ({ page }) => {
  await page.goto("https://demo.applitools.com/");
  await page.pause();
  await page.getByRole("textbox", { name: "Enter your username" }).fill("Seba");
  await page
    .getByRole("textbox", { name: "Enter your password" })
    .fill("Seba123");
  await page.getByRole("link", { name: "Sign in" }).click();
});

test("Login demo test 2", async ({ page }) => {
  await page.goto(
    "https://opensource-demo.orangehrmlive.com/web/index.php/auth/login"
  );
  await page.pause();
  await page.getByRole("textbox", { name: "Username" }).click();
  await page.getByRole("textbox", { name: "Username" }).fill("Admin");
  await page.getByRole("textbox", { name: "Password" }).click();
  await page.getByRole("textbox", { name: "Password" }).fill("admin123");
  await page.getByRole("button", { name: "Login" }).click();
  await page
    .getByRole("listitem")
    .filter({ hasText: "Alex Sandro Silva" })
    .locator("i")
    .click();
  await page.getByRole("menuitem", { name: "Logout" }).click();
});

test.only("Login demo test 3", async ({ page }) => {
  await page.goto("https://admin-demo.nopcommerce.com/login");
  await page.pause();
  await page.getByRole("button", { name: "Log in" }).click();
  await page.getByRole("link", { name: "Logout" }).click();
});
