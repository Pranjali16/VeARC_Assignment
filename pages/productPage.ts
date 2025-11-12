import { Page, Locator } from '@playwright/test';

export class ProductPage {
  readonly page: Page;
  readonly addToCartButtons: Locator;
  readonly cartQty: Locator;

  constructor(page: Page) {
    this.page = page;
    this.addToCartButtons = page.locator('text=Add to cart');
    this.cartQty = page.locator('.cart-qty');
  }

  async openHome() {
    await this.page.goto('/');
  }
  async addFirstNProducts(n = 2) {
    const count = Math.min(n, await this.addToCartButtons.count());
    for (let i = 1; i < count+1; i++) {
      await this.addToCartButtons.nth(i).click();
      await this.page.waitForTimeout(700); // small wait for UI update
    }
  }

  async getCartQty(): Promise<number> {
    const txt = (await this.cartQty.textContent()) || '';
    const m = txt.match(/\d+/);
    return m ? parseInt(m[0], 10) : 0;
  }
}