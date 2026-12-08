const { test, expect } = require('@playwright/test');
const { LoginPage } = require('../../pages/LoginPage');
const { ProductsPage } = require('../../pages/ProductsPage');
const { CartPage } = require('../../pages/CartPage');
const { CheckoutPage } = require('../../pages/CheckoutPage');
const { SAUCEDEMO_USERS, CHECKOUT_CUSTOMER } = require('../../test-data/users');

test.describe('Checkout Flow - SauceDemo', () => {
  test.beforeEach(async ({ page }) => {
    const loginPage = new LoginPage(page);
    const productsPage = new ProductsPage(page);
    const cartPage = new CartPage(page);

    await loginPage.goto();
    await loginPage.login(SAUCEDEMO_USERS.standard.username, SAUCEDEMO_USERS.standard.password);
    await productsPage.addItemToCartByName('Sauce Labs Backpack');
    await productsPage.addItemToCartByName('Sauce Labs Bike Light');
    await productsPage.openCart();
    await cartPage.proceedToCheckout();
    await expect(page).toHaveURL(/checkout-step-one\.html/);
  });

  test('UI-CHK-01: Validates required checkout fields', async ({ page }) => {
    const checkoutPage = new CheckoutPage(page);

    await checkoutPage.continueToOverview();
    await expect(checkoutPage.errorBanner).toContainText('First Name is required');

    await checkoutPage.fillCustomerInfo({ firstName: 'Jing Ting' });
    await checkoutPage.continueToOverview();
    await expect(checkoutPage.errorBanner).toContainText('Last Name is required');

    await checkoutPage.fillCustomerInfo({ lastName: 'Eng' });
    await checkoutPage.continueToOverview();
    await expect(checkoutPage.errorBanner).toContainText('Postal Code is required');
  });

  test('UI-CHK-02: Submits valid customer info and verifies order overview and item total', async ({ page }) => {
    const checkoutPage = new CheckoutPage(page);

    await checkoutPage.fillCustomerInfo(CHECKOUT_CUSTOMER.valid);
    await checkoutPage.continueToOverview();

    await expect(page).toHaveURL(/checkout-step-two\.html/);
    await expect(checkoutPage.pageTitle).toHaveText('Checkout: Overview');

    const expectedItemSum = await checkoutPage.getOverviewItemPriceSum();
    const displayedSubtotal = await checkoutPage.getDisplayedSubtotal();
    const displayedTax = await checkoutPage.getDisplayedTax();
    const displayedTotal = await checkoutPage.getDisplayedTotal();

    expect(displayedSubtotal).toBeCloseTo(expectedItemSum, 2);
    expect(displayedTotal).toBeCloseTo(displayedSubtotal + displayedTax, 2);
    await page.screenshot({ path: 'evidence/checkout-overview.png', fullPage: true });
  });

  test('UI-CHK-03: Completes order and displays confirmation page', async ({ page }) => {
    const checkoutPage = new CheckoutPage(page);

    await checkoutPage.fillCustomerInfo(CHECKOUT_CUSTOMER.valid);
    await checkoutPage.continueToOverview();
    await checkoutPage.finishOrder();

    await expect(page).toHaveURL(/checkout-complete\.html/);
    await expect(checkoutPage.completeHeader).toHaveText('Thank you for your order!');
    await page.screenshot({ path: 'evidence/checkout-complete.png', fullPage: true });
  });
});
