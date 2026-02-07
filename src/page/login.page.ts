import { Page } from 'playwright';

export class LoginPage {
  constructor(private page: Page) { }

  async goto() {
    await this.page.goto('https://qa-practice.razvanvancea.ro/auth_ecommerce.html');
  }

  async login(email: string, password: string) {
    await this.page.locator('#email').fill(email);
    await this.page.locator('#password').fill(password);
    await this.page.locator('#submitLoginBtn').click();
  }
}
