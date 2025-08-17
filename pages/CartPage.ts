import { Page, Locator } from '@playwright/test';

export class CartPage {
  readonly page: Page;
  readonly cartItems: Locator;
  readonly removeButtons: Locator;

  constructor(page: Page) {
    this.page = page;
    this.cartItems = page.locator('.cart-item');
    this.removeButtons = page.locator('button.remove-item');
  }

  async removeEverySecondItem() {
    const count = await this.cartItems.count();
    for (let i = 1; i < count; i += 2) {
      await this.removeButtons.nth(i).click();
    }
  }
}
