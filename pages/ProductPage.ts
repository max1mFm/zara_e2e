import { Page } from "@playwright/test";

export class ProductPage {
  readonly page: Page;

  constructor(page: Page) {
    this.page = page;
  }
  async addAllAvailableSizesToCart() {
  const sizes = ['XS', 'S', 'M', 'L', 'XL'];

  const addToCartButton = this.page.locator('button[data-qa-action="add-to-cart"]');
  const addAnywayButton = this.page.locator('button[data-qa-action="bracketing__add-to-cart"]');
  const closeDropdownButton = this.page.locator('button[data-qa-action="add-to-cart"]');

  for (const size of sizes) {
    // Відкрити дропдаун
    await addToCartButton.waitFor({ state: 'visible', timeout: 5000 });
    await addToCartButton.click();

    // Знайти всі кнопки доступних розмірів
    const sizeButtons = this.page.locator(
      'button[data-qa-action="size-in-stock"]'
    );

    const count = await sizeButtons.count();
    let clicked = false;

    for (let i = 0; i < count; i++) {
      const button = sizeButtons.nth(i);
      const label = await button.locator('div.size-selector-sizes-size__label').textContent();

      if (label?.trim() === size) {
        console.log(`✅ Обираємо розмір: ${size}`);
        await button.click();
        clicked = true;
        break;
      }
    }

    if (!clicked) {
      console.warn(`⚠️ Розмір ${size} не знайдено серед доступних`);
      continue;
    }

    // Обробка модалки "УСЕ ОДНО ДОДАТИ"
    if (await addAnywayButton.isVisible({ timeout: 2000 }).catch(() => false)) {
      await addAnywayButton.click();

      const backdrop = this.page.locator('.zds-modal.zds-dialog > .zds-backdrop');
      if (await backdrop.isVisible().catch(() => false)) {
        await backdrop.click();
      }
    } else if (await closeDropdownButton.isVisible({ timeout: 2000 }).catch(() => false)) {
      await closeDropdownButton.click();
    } else {
      await this.page.waitForTimeout(2500);
    }

    // Пауза між ітераціями
    await this.page.waitForTimeout(500);
  }
}

}
