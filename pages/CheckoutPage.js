class CheckoutPage {
  /**
   * @param {import('@playwright/test').Page} page
   */
  constructor(page) {
    this.page = page;
    this.pageTitle = page.locator('[data-test="title"]');
    this.firstNameInput = page.locator('[data-test="firstName"]');
    this.lastNameInput = page.locator('[data-test="lastName"]');
    this.postalCodeInput = page.locator('[data-test="postalCode"]');
    this.continueButton = page.locator('[data-test="continue"]');
    this.cancelButton = page.locator('[data-test="cancel"]');
    this.errorBanner = page.locator('[data-test="error"]');
    this.summaryItemPrices = page.locator('[data-test="inventory-item-price"]');
    this.subtotalLabel = page.locator('[data-test="subtotal-label"]');
    this.taxLabel = page.locator('[data-test="tax-label"]');
    this.totalLabel = page.locator('[data-test="total-label"]');
    this.finishButton = page.locator('[data-test="finish"]');
    this.completeHeader = page.locator('[data-test="complete-header"]');
    this.backHomeButton = page.locator('[data-test="back-to-products"]');
  }

  async fillCustomerInfo({ firstName = '', lastName = '', postalCode = '' }) {
    if (firstName !== '') await this.firstNameInput.fill(firstName);
    if (lastName !== '') await this.lastNameInput.fill(lastName);
    if (postalCode !== '') await this.postalCodeInput.fill(postalCode);
  }

  async continueToOverview() {
    await this.continueButton.click();
  }

  async finishOrder() {
    await this.finishButton.click();
  }

  async getDisplayedSubtotal() {
    const text = (await this.subtotalLabel.textContent()) || '';
    const match = text.match(/\$([0-9.]+)/);
    return match ? parseFloat(match[1]) : NaN;
  }

  async getDisplayedTax() {
    const text = (await this.taxLabel.textContent()) || '';
    const match = text.match(/\$([0-9.]+)/);
    return match ? parseFloat(match[1]) : NaN;
  }

  async getDisplayedTotal() {
    const text = (await this.totalLabel.textContent()) || '';
    const match = text.match(/\$([0-9.]+)/);
    return match ? parseFloat(match[1]) : NaN;
  }

  async getOverviewItemPriceSum() {
    const raw = await this.summaryItemPrices.allTextContents();
    return raw.reduce((sum, item) => sum + parseFloat(item.replace('$', '').trim()), 0);
  }
}

module.exports = { CheckoutPage };
