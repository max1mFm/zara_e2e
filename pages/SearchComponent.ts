import { Page, Locator, expect } from '@playwright/test';

export class SearchComponent {
  readonly page: Page;
  readonly searchButton: Locator;
  readonly searchInput: Locator;

  constructor(page: Page) {
    this.page = page;
    this.searchButton = page.locator('a[data-qa-id="header-search-text-link"]');
    this.searchInput = page.locator('#search-home-form-combo-input');
  }

  async searchProduct(productName: string) {
    await this.searchButton.first().click();

    await this.searchInput.waitFor({ state: 'visible', timeout: 10000 });

    await this.searchInput.fill(productName);
    await this.searchInput.press('Enter');

    // Чекаємо появи першого результату
    const firstProductLink = this.page.locator('a.product-link._item.product-grid-product-info__name.link').first();
    await expect(firstProductLink).toBeVisible({ timeout: 10000 });
  }
}
