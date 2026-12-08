const { test, expect } = require('@playwright/test');
const { LoginPage } = require('../../pages/LoginPage');
const { ProductsPage } = require('../../pages/ProductsPage');
const { SAUCEDEMO_USERS } = require('../../test-data/users');

test.describe('Authentication - SauceDemo', () => {
  test.beforeEach(async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.goto();
  });

  test('UI-AUTH-01: Successful login with standard_user', async ({ page }) => {
    const loginPage = new LoginPage(page);
    const productsPage = new ProductsPage(page);

    await loginPage.login(SAUCEDEMO_USERS.standard.username, SAUCEDEMO_USERS.standard.password);

    await expect(page).toHaveURL(/inventory\.html/);
    await expect(productsPage.pageTitle).toHaveText('Products');
    await page.screenshot({ path: 'evidence/login-success.png', fullPage: true });
  });

  test('UI-AUTH-02: Rejects invalid username', async ({ page }) => {
    const loginPage = new LoginPage(page);

    await loginPage.login(SAUCEDEMO_USERS.invalidUsername.username, SAUCEDEMO_USERS.invalidUsername.password);

    await expect(loginPage.errorBanner).toBeVisible();
    await expect(loginPage.errorBanner).toContainText('Username and password do not match');
  });

  test('UI-AUTH-03: Rejects invalid password', async ({ page }) => {
    const loginPage = new LoginPage(page);

    await loginPage.login(SAUCEDEMO_USERS.invalidPassword.username, SAUCEDEMO_USERS.invalidPassword.password);

    await expect(loginPage.errorBanner).toBeVisible();
    await expect(loginPage.errorBanner).toContainText('Username and password do not match');
  });

  test('UI-AUTH-04: Validates empty username', async ({ page }) => {
    const loginPage = new LoginPage(page);

    await loginPage.login('', SAUCEDEMO_USERS.standard.password);

    await expect(loginPage.errorBanner).toBeVisible();
    await expect(loginPage.errorBanner).toContainText('Username is required');
  });

  test('UI-AUTH-05: Validates empty password', async ({ page }) => {
    const loginPage = new LoginPage(page);

    await loginPage.login(SAUCEDEMO_USERS.standard.username, '');

    await expect(loginPage.errorBanner).toBeVisible();
    await expect(loginPage.errorBanner).toContainText('Password is required');
  });

  test('UI-AUTH-06: Blocks locked_out_user with clear error message', async ({ page }) => {
    const loginPage = new LoginPage(page);

    await loginPage.login(SAUCEDEMO_USERS.lockedOut.username, SAUCEDEMO_USERS.lockedOut.password);

    await expect(loginPage.errorBanner).toBeVisible();
    await expect(loginPage.errorBanner).toContainText('Sorry, this user has been locked out');
    await page.screenshot({ path: 'evidence/login-locked-user.png', fullPage: true });
  });

  test('UI-AUTH-07: User can log out successfully', async ({ page }) => {
    const loginPage = new LoginPage(page);
    const productsPage = new ProductsPage(page);

    await loginPage.login(SAUCEDEMO_USERS.standard.username, SAUCEDEMO_USERS.standard.password);
    await expect(page).toHaveURL(/inventory\.html/);

    await productsPage.logout();

    await expect(page).toHaveURL('https://www.saucedemo.com/');
    await expect(loginPage.loginButton).toBeVisible();
  });
});
