import { Page, Locator } from '@playwright/test';

export class CartPage {
  readonly page: Page;
  readonly cartLink: Locator;
  readonly rows: Locator;
  readonly terms: Locator;
  readonly checkoutBtn: Locator;

  constructor(page: Page) {
    this.page = page;
    this.cartLink = page.getByRole('link', { name: 'Shopping cart' }).nth(0);
    this.rows = page.locator('.cart tbody tr');
    this.terms = page.locator('input#termsofservice');
    this.checkoutBtn = page.locator('#checkout');
  }
 async openCart() {
    await this.cartLink.click();
    await this.page.waitForLoadState('networkidle');
  }

  async getLineItemCount(): Promise<number> {
    return this.rows.count();
  }

  async proceedToCheckout() {
    if ((await this.terms.count()) > 0) await this.terms.check();
    await this.checkoutBtn.click();
    await this.page.waitForLoadState('networkidle');
  }
}