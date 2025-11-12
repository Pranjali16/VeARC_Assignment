import { Page, Locator } from '@playwright/test';

export class LoginPage {
  readonly page: Page;
  readonly loginLink: Locator;
  readonly email: Locator;
  readonly password: Locator;
  readonly loginBtn: Locator;

  constructor(page: Page) {
    this.page = page;
    this.loginLink = page.getByRole('link', { name: 'Log in' });
    this.email = page.locator('#Email');
    this.password = page.locator('#Password');
    this.loginBtn = page.locator('input:has-text("Log in")');
  }
  async gotoLogin() {
    await this.page.goto('/');
    await this.loginLink.click();
    await this.email.waitFor();
  }

  async login(emailStr: string, pwd: string) {
    await this.email.fill(emailStr);
    await this.password.fill(pwd);
    await this.loginBtn.click();
  }
}
