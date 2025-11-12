import { Page, Locator } from '@playwright/test';

export class CheckoutPage {
  readonly page: Page;
  readonly continueButtons: Locator;
  readonly confirmButton: Locator;
  readonly successSel: Locator;

  constructor(page: Page) {
    this.page = page;
    this.continueButtons = page.locator('button:has-text("Continue")');
    this.confirmButton = page.locator('button:has-text("Confirm")');
    this.successSel = page.locator('.order-completed, .title');
  }
  async completeCheckoutQuick() {
    const cnt = await this.continueButtons.count();
    for (let i = 0; i < cnt; i++) {
      await this.continueButtons.nth(i).click();
      await this.page.waitForTimeout(700);
    }
    if ((await this.confirmButton.count()) > 0) await this.confirmButton.click();
    await this.page.waitForTimeout(1000);
  }

//   async assertSuccess() {
//     const text = (await this.successSel.allTextContents()).join(' ');
//     if (!/order|completed|thank you|success/i.test(text)) {
//       throw new Error('Checkout success message not found');
//     }
//   }
}