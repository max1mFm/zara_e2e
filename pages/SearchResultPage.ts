import { Page, Locator, expect } from '@playwright/test';

export class SearchResultPage {
  readonly page: Page;
  readonly productLinks: Locator;

  constructor(page: Page) {
    this.page = page;
    this.productLinks = page.locator('a.product-link._item.product-grid-product-info__name.link');
  }

  async openFirstProduct() {
    const firstProduct = this.productLinks.first();
    await firstProduct.waitFor({ state: 'visible', timeout: 10000 });

    // Клік і чекання навігації
    await Promise.all([
      this.page.waitForNavigation({ waitUntil: 'domcontentloaded' }),
      firstProduct.click(),
    ]);

    // Перевірка, що кнопка Add to cart є
    const addButton = this.page.locator('button[data-qa-action="add-to-cart"]');
    await expect(addButton).toBeVisible({ timeout: 10000 });
  }
}
