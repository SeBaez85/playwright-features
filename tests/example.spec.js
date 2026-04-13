// @ts-check
import { test, expect } from "@playwright/test";

// CÓMO USAR TRACE DE MANERA PROGRAMÁTICA Y NO SOLO CUANDO FALLAN TESTS

//variable para guardar el contexto
let context;
// variable para guardar la página
let page;

// luego borramos los fixtures page y context que ya había en este
// archivo de ejemplo ya que usaremos las variables

// Pasamos el fixture browser, porque todavía no tenemos
// los fixtures page ni context
test.beforeAll(async ({ browser }) => {
  context = await browser.newContext();
  await context.tracing.start({ snapshots: true, screenshots: true });
  page = await context.newPage();
});

test.afterAll(async () => {
  await context.tracing.stop({ path: "test2-trace.zip" });
});

test("has title", async () => {
  await page.goto("https://playwright.dev/");

  // Expect a title "to contain" a substring.
  await expect(page).toHaveTitle(/Playwright/);
});

test("get started link", async () => {
  await page.goto("https://playwright.dev/");

  // Click the get started link.
  await page.getByRole("link", { name: "Get started" }).click();

  // Expects page to have a heading with the name of Installation.
  await expect(
    page.getByRole("heading", { name: "Installation" })
  ).toBeVisible();
});
