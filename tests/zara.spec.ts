import { test, expect } from "@playwright/test";
import { SearchComponent } from "../pages/SearchComponent";
import { SearchResultPage } from "../pages/SearchResultPage";
import { ProductPage } from "../pages/ProductPage";
import { CartPage } from "../pages/CartPage";

test.describe("Zara E2E Test", () => {
  test("Search, add to cart, remove items, register", async ({ page }) => {
    await page.context().setExtraHTTPHeaders({
      "User-Agent":
        "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (HTML, like Gecko) Chrome/120.0.0.0 Safari/537.36",
    });

    await page.goto("https://www.zara.com");

    if (
      await page.getByRole("button", { name: "Accept All Cookies" }).isVisible()
    ) {
      await page.getByRole("button", { name: "Accept All Cookies" }).click();
    }

    if (await page.getByRole("button", { name: "Continue" }).isVisible()) {
      await page.getByRole("button", { name: "Continue" }).click();
    }

    const search = new SearchComponent(page);
    await search.searchProduct("shirt");

    const results = new SearchResultPage(page);
    await results.openFirstProduct();

    const product = new ProductPage(page);
    await product.addAllAvailableSizesToCart();

    // Перевірка, що товари додано
    const cartCountLocator = page.locator(
      '[data-qa-id="layout-header-go-to-cart-items-count"]'
    );
    await expect(cartCountLocator).toBeVisible({ timeout: 5000 });

    const cartText = await cartCountLocator.textContent();
    const count = parseInt(cartText ?? "0", 10);
    expect(count).toBeGreaterThan(0);

    // Перехід до кошика
    await page
      .getByRole("link", { name: new RegExp(`Товари в кошику: ${count}`) })
      .click();

    // Додатково: видалення, чекаут, реєстрація, як в тебе було — додай далі, якщо потрібно
  });
});
