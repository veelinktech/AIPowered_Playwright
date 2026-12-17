class InventoryPage {
  constructor(page) {
    this.page = page;
    this.inventoryItems = page.locator('[data-test="inventory-item"]');
    this.cartLink = page.locator('[data-test="shopping-cart-link"]');
  }

  async addFirstProductToCart() {
    await this.inventoryItems.first().locator('[data-test^="add-to-cart"]').click();
  }

  async openCart() {
    await this.cartLink.click();
  }
}

module.exports = { InventoryPage };
