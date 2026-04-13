import { test, expect } from "@playwright/test";

test("Assertions demo", async ({ page }) => {
  await page.goto("https://kitchen.applitools.com/");
  await page.pause();
  // ASSERTIONS
  // Comprobar que un elemento esté presente o no en la página
  await expect(page.getByRole("heading", { name: "The Kitchen" })).toHaveCount(
    1
  );
  // Otra manera de hacerlo, aunque se debe evitar
  // La expresión 'page.$' devuelve un booleano
  /*if (await page.$("text=The Kitchen")) {
    await page.locator("text=The Kitchen").click();
  }*/

  // Comprobar que un elemento sea visible o no
  // PARA EVITAR QUE UNA ASSERTION CORTE LA EJECUCIÓN DEL TEST
  // PODEMOS USAR SOFT ASSERTIONS
  await expect(
    page.getByRole("heading", { name: "The Kitchen" })
  ).toBeVisible();

  await expect
    .soft(page.getByRole("heading", { name: "The Kitchen" }))
    .toBeHidden();

  // Comprobar que un elemento esté habilitado o deshabilitado
  await expect(
    page.getByRole("heading", { name: "The Kitchen" })
  ).toBeEnabled();
  await expect
    .soft(page.getByRole("heading", { name: "The Kitchen" }))
    .toBeDisabled();

  // Comprobar textos
  await expect(page.getByRole("heading", { name: "The Kitchen" })).toHaveText(
    "The Kitchen"
  );
  await expect
    .soft(page.getByRole("heading", { name: "The Kitchen" }))
    .not.toHaveText("abcd");

  // Comprobar valores de atributos
  await expect(
    page.getByRole("heading", { name: "The Kitchen" })
  ).toHaveAttribute("class", "chakra-heading css-1cm5m3h");
  await expect
    .soft(page.getByRole("heading", { name: "The Kitchen" }))
    .not.toHaveAttribute("class", "abcd");

  await expect(page.getByRole("heading", { name: "The Kitchen" })).toHaveClass(
    "chakra-heading css-1cm5m3h"
  );
  await expect
    .soft(page.getByRole("heading", { name: "The Kitchen" }))
    .not.toHaveClass("abcd");

  // Comprobar url de la página y título
  await expect(page).toHaveURL("https://kitchen.applitools.com/");
  await expect(page).toHaveTitle("The Kitchen");
  // Se pueden usar expresiones regulares
  await expect(page).toHaveTitle(/.*Kitchen/);

  // Validación visual con screenshot
  // La primera vez que se ejecuta el test, se genera la imagen
  // Las siguientes veces se compara con la imagen generada
  await expect(page).toHaveScreenshot();
});
