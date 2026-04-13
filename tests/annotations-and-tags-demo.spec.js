import { test } from "@playwright/test";

// Podemos usar las annotations test.skip o test.only para saltar o ejecutar solo un test
// Podemos usar test.fixme o test.fail para marcar un test como pendiente o que debe fallar
test.skip("test 1", async () => {});

test.only("focus this test", async ({ page }) => {
  // Run only focused tests in the entire project
});

test("not yet ready", async ({ page }) => {
  test.fail();
});

test.fixme("test to be fixed", async ({ page }) => {});

// Podemos usar test.slow() para marcar un test como lento
// El timeout por defecto de Playwright es 30 segundos
// Podemos aumentar el timeout de un test lento a 90 segundos
// Se triplica el timeout por defecto
// npx playwright test --timeout 90000
test("slow test", async ({ page }) => {
  test.slow();
});

// Podemos usar anotaciones (tags) para categorizar los tests
// Luego podemos ejecutar los tests por categoría
// npx playwright test --grep @smoke
// npx playwright test --grep @regression
test("Test full report @smoke", async ({ page }) => {
  // ...
});
