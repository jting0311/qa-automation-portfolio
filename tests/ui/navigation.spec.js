const { test, expect } = require('@playwright/test');
const { LoginPage } = require('../../pages/LoginPage');
const { ProductsPage } = require('../../pages/ProductsPage');
const { SAUCEDEMO_USERS } = require('../../test-data/users');

test.describe('Navigation & Session - SauceDemo', () => {
  test('UI-NAV-01: Open navigation menu, logout, and verify return to login page', async ({ page }) => {
    const loginPage = new LoginPage(page);
    const productsPage = new ProductsPage(page);

    await loginPage.goto();
    await loginPage.login(SAUCEDEMO_USERS.standard.username, SAUCEDEMO_USERS.standard.password);
    await expect(page).toHaveURL(/inventory\.html/);

    await productsPage.openMenu();
    await expect(productsPage.logoutLink).toBeVisible();

    await productsPage.logoutLink.click();

    await expect(page).toHaveURL('https://www.saucedemo.com/');
    await expect(loginPage.loginButton).toBeVisible();
  });

  test('UI-NAV-02: Direct access to protected inventory route is blocked after logout', async ({ page }) => {
    const loginPage = new LoginPage(page);
    const productsPage = new ProductsPage(page);

    await loginPage.goto();
    await loginPage.login(SAUCEDEMO_USERS.standard.username, SAUCEDEMO_USERS.standard.password);
    await productsPage.logout();

    await page.goto('/inventory.html');

    await expect(page).toHaveURL('https://www.saucedemo.com/');
    await expect(loginPage.errorBanner).toContainText("You can only access '/inventory.html' when you are logged in");
  });
});
