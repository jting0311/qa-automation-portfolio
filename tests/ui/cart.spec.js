const { test, expect } = require('@playwright/test');
const { LoginPage } = require('../../pages/LoginPage');
const { ProductsPage } = require('../../pages/ProductsPage');
const { CartPage } = require('../../pages/CartPage');
const { SAUCEDEMO_USERS } = require('../../test-data/users');

test.describe('Shopping Cart - SauceDemo', () => {
  test.beforeEach(async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.goto();
    await loginPage.login(SAUCEDEMO_USERS.standard.username, SAUCEDEMO_USERS.standard.password);
    await expect(page).toHaveURL(/inventory\.html/);
  });

  test('UI-CART-01: Add one product and verify cart badge and contents', async ({ page }) => {
    const productsPage = new ProductsPage(page);
    const cartPage = new CartPage(page);
    const product = 'Sauce Labs Backpack';

    await productsPage.addItemToCartByName(product);
    await expect(productsPage.cartBadge).toHaveText('1');

    await productsPage.openCart();
    await expect(page).toHaveURL(/cart\.html/);
    expect(await cartPage.getCartItemNames()).toEqual([product]);
  });

  test('UI-CART-02: Add multiple products and verify cart badge and contents', async ({ page }) => {
    const productsPage = new ProductsPage(page);
    const cartPage = new CartPage(page);
    const items = ['Sauce Labs Backpack', 'Sauce Labs Bike Light'];

    for (const item of items) {
      await productsPage.addItemToCartByName(item);
    }

    await expect(productsPage.cartBadge).toHaveText('2');
    await productsPage.openCart();
    expect(await cartPage.getCartItemNames()).toEqual(items);
    await page.screenshot({ path: 'evidence/cart-multiple-items.png', fullPage: true });
  });

  test('UI-CART-03: Remove product from cart updates badge and list', async ({ page }) => {
    const productsPage = new ProductsPage(page);
    const cartPage = new CartPage(page);

    await productsPage.addItemToCartByName('Sauce Labs Backpack');
    await productsPage.addItemToCartByName('Sauce Labs Bolt T-Shirt');
    await productsPage.openCart();

    await cartPage.removeItemByName('Sauce Labs Backpack');

    await expect(productsPage.cartBadge).toHaveText('1');
    expect(await cartPage.getCartItemNames()).toEqual(['Sauce Labs Bolt T-Shirt']);
  });

  test('UI-CART-04: Continue shopping returns to products catalog', async ({ page }) => {
    const productsPage = new ProductsPage(page);
    const cartPage = new CartPage(page);

    await productsPage.addItemToCartByName('Sauce Labs Fleece Jacket');
    await productsPage.openCart();
    await cartPage.continueShopping();

    await expect(page).toHaveURL(/inventory\.html/);
    await expect(productsPage.cartBadge).toHaveText('1');
  });
});
