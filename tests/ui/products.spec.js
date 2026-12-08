const { test, expect } = require('@playwright/test');
const { LoginPage } = require('../../pages/LoginPage');
const { ProductsPage } = require('../../pages/ProductsPage');
const { SAUCEDEMO_USERS } = require('../../test-data/users');

test.describe('Products Catalog - SauceDemo', () => {
  test.beforeEach(async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.goto();
    await loginPage.login(SAUCEDEMO_USERS.standard.username, SAUCEDEMO_USERS.standard.password);
    await expect(page).toHaveURL(/inventory\.html/);
  });

  test('UI-PROD-01: Product list is displayed with visible names and prices', async ({ page }) => {
    const productsPage = new ProductsPage(page);

    await expect(productsPage.inventoryItems.first()).toBeVisible();
    const count = await productsPage.inventoryItems.count();
    expect(count).toBeGreaterThan(0);

    const names = await productsPage.getAllProductNames();
    const prices = await productsPage.getAllProductPrices();

    expect(names.length).toBe(count);
    expect(prices.length).toBe(count);
    for (const name of names) {
      expect(name.length).toBeGreaterThan(0);
    }
    for (const price of prices) {
      expect(price).toBeGreaterThan(0);
    }
  });

  test('UI-PROD-02: Sort products by price low to high', async ({ page }) => {
    const productsPage = new ProductsPage(page);

    await productsPage.sortBy('lohi');
    const prices = await productsPage.getAllProductPrices();
    const expectedSorted = [...prices].sort((a, b) => a - b);

    expect(prices).toEqual(expectedSorted);
    await page.screenshot({ path: 'evidence/products-sort-lohi.png', fullPage: true });
  });

  test('UI-PROD-03: Sort products by price high to low', async ({ page }) => {
    const productsPage = new ProductsPage(page);

    await productsPage.sortBy('hilo');
    const prices = await productsPage.getAllProductPrices();
    const expectedSorted = [...prices].sort((a, b) => b - a);

    expect(prices).toEqual(expectedSorted);
  });

  test('UI-PROD-04: Sort products by name (A to Z and Z to A)', async ({ page }) => {
    const productsPage = new ProductsPage(page);

    await productsPage.sortBy('za');
    const namesZA = await productsPage.getAllProductNames();
    const expectedZA = [...namesZA].sort((a, b) => b.localeCompare(a));
    expect(namesZA).toEqual(expectedZA);

    await productsPage.sortBy('az');
    const namesAZ = await productsPage.getAllProductNames();
    const expectedAZ = [...namesAZ].sort((a, b) => a.localeCompare(b));
    expect(namesAZ).toEqual(expectedAZ);
  });

  test('UI-PROD-05: Navigate to product details page and back', async ({ page }) => {
    const productsPage = new ProductsPage(page);
    const targetProduct = 'Sauce Labs Backpack';

    await productsPage.openProductDetails(targetProduct);

    await expect(page).toHaveURL(/inventory-item\.html/);
    await expect(page.locator('[data-test="inventory-item-name"]')).toHaveText(targetProduct);

    await productsPage.backToProductsButton.click();
    await expect(page).toHaveURL(/inventory\.html/);
  });
});
