class ProductsPage {
  /**
   * @param {import('@playwright/test').Page} page
   */
  constructor(page) {
    this.page = page;
    this.pageTitle = page.locator('[data-test="title"]');
    this.inventoryItems = page.locator('[data-test="inventory-item"]');
    this.itemNames = page.locator('[data-test="inventory-item-name"]');
    this.itemPrices = page.locator('[data-test="inventory-item-price"]');
    this.sortDropdown = page.locator('[data-test="product-sort-container"]');
    this.cartLink = page.locator('[data-test="shopping-cart-link"]');
    this.cartBadge = page.locator('[data-test="shopping-cart-badge"]');
    this.menuButton = page.locator('#react-burger-menu-btn');
    this.logoutLink = page.locator('[data-test="logout-sidebar-link"]');
    this.closeMenuButton = page.locator('#react-burger-cross-btn');
    this.backToProductsButton = page.locator('[data-test="back-to-products"]');
  }

  async getAllProductNames() {
    return (await this.itemNames.allTextContents()).map((text) => text.trim());
  }

  async getAllProductPrices() {
    const rawPrices = await this.itemPrices.allTextContents();
    return rawPrices.map((price) => parseFloat(price.replace('$', '').trim()));
  }

  /**
   * @param {'az' | 'za' | 'lohi' | 'hilo'} sortOption
   */
  async sortBy(sortOption) {
    await this.sortDropdown.selectOption(sortOption);
  }

  async addItemToCartByName(productName) {
    const card = this.inventoryItems.filter({ hasText: productName });
    await card.locator('button:has-text("Add to cart")').click();
  }

  async removeItemFromCartByName(productName) {
    const card = this.inventoryItems.filter({ hasText: productName });
    await card.locator('button:has-text("Remove")').click();
  }

  async openProductDetails(productName) {
    await this.itemNames.filter({ hasText: productName }).first().click();
  }

  async openCart() {
    await this.cartLink.click();
  }

  async openMenu() {
    await this.menuButton.click();
  }

  async logout() {
    await this.openMenu();
    await this.logoutLink.click();
  }
}

module.exports = { ProductsPage };
